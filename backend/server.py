import re
import os
import uuid
import time
import hashlib
import logging
from pathlib import Path
from datetime import datetime, timezone

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Request
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict
from html import escape
from html.parser import HTMLParser
from ipaddress import ip_address
from urllib.parse import urlparse
from typing import List

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Emergent managed email (Resend proxy) ---
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
CONTACT_RECEIVER_EMAIL = os.environ["CONTACT_RECEIVER_EMAIL"]

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- Models ---
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactMessage(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=200)
    subject: str = Field(min_length=1, max_length=200)
    message: str = Field(min_length=1, max_length=5000)

# --- Guardrail gate (G2/G3 structural checks) ---
_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)

def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)

def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)

class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []
    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []
    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)
    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []

def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan(); scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")

# --- Email sender (async, non-blocking) ---
async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to:
        payload["contact_email"] = reply_to
    try:
        async with httpx.AsyncClient(timeout=30) as client_:
            resp = await client_.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        try:
            code = e.response.json().get("code", "")
        except ValueError:
            code = ""
        if code in ("insufficient_credits", "integration_disabled", "daily_limit_reached"):
            logger.warning(f"Email paused: {code} ({e.response.status_code}): {e.response.json().get('message', '')}")
            raise HTTPException(status_code=503, detail="Email is temporarily unavailable")
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Failed to send email")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send email")

# --- Contact form protection (in-memory) ---
_RATE: dict[str, list[float]] = {}
_RATE_WINDOW = 600.0   # 10 minutes
_RATE_MAX = 5
_RECENT_HASHES: dict[str, float] = {}

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")

def _clean(value: str) -> str:
    return " ".join(CTRL_RE.sub(" ", value).split())

# --- Routes ---
@api_router.get("/")
async def root():
    return {"message": "Portfolio backend running"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

@api_router.post("/contact")
async def create_contact(input: ContactMessage, request: Request):
    # sanitize
    name = _clean(input.name)[:120]
    subject = _clean(input.subject)[:200]
    message = _clean(input.message)[:5000]
    email = _clean(input.email)[:200].lower()

    if not name or not subject or not message:
        raise HTTPException(status_code=400, detail="Name, subject and message are required")
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Please provide a valid email address")

    client_host = request.client.host if request.client else "unknown"
    now = time.time()

    # basic rate limiting per IP
    stamps = [t for t in _RATE.get(client_host, []) if now - t < _RATE_WINDOW]
    if len(stamps) >= _RATE_MAX:
        raise HTTPException(status_code=429, detail="Too many messages. Please try again later.")
    stamps.append(now)
    _RATE[client_host] = stamps

    # accidental duplicate submissions
    digest = hashlib.sha256(f"{name}|{email}|{subject}|{message}".encode()).hexdigest()
    last = _RECENT_HASHES.get(digest)
    if last and now - last < 120:
        raise HTTPException(status_code=429, detail="This message was just submitted.")
    _RECENT_HASHES[digest] = now

    # server-side composed email (G4): recipient from config, subject from template, body escaped
    mail_subject = f"New Portfolio Inquiry - {name}"
    html = (
        '<table role="presentation" width="100%" style="background:#16131B;padding:32px 0;">'
        '<tr><td align="center">'
        '<table role="presentation" width="100%" style="max-width:560px;background:#1D1926;'
        'border-radius:12px;padding:32px;font-family:Arial,sans-serif;">'
        f'<tr><td style="color:#FF5A1F;font-size:12px;letter-spacing:2px;padding-bottom:12px;">'
        f'NEW PORTFOLIO INQUIRY</td></tr>'
        f'<tr><td style="color:#F2EBDD;font-size:20px;font-weight:bold;padding-bottom:16px;">'
        f'{escape(name)}</td></tr>'
        f'<tr><td style="color:#F2EBDD;font-size:14px;padding:6px 0;">'
        f'<span style="color:#8A857B;">From:</span> {escape(email)}</td></tr>'
        f'<tr><td style="color:#F2EBDD;font-size:14px;padding:6px 0;">'
        f'<span style="color:#8A857B;">Subject:</span> {escape(subject)}</td></tr>'
        f'<tr><td style="color:#F2EBDD;font-size:14px;line-height:22px;padding:18px 0;'
        f'border-top:1px solid #3A3346;">{escape(message).replace(chr(10), "<br>")}</td></tr>'
        f'<tr><td style="color:#8A857B;font-size:11px;padding-top:16px;">'
        f'Sent by the {escape(EMAIL_FROM_NAME)} contact form. Reply directly to answer '
        f'{escape(name)}. We never ask for your password or card details by email.</td></tr>'
        '</table></td></tr></table>'
    )

    email_id = await send_email(
        to=CONTACT_RECEIVER_EMAIL,
        subject=mail_subject,
        html=html,
        reply_to=email,
    )

    doc = {"name": name, "email": email, "subject": subject, "message": message,
           "created_at": datetime.now(timezone.utc).isoformat(), "email_id": email_id}
    result = await db.contact_messages.insert_one(doc)
    if not result.inserted_id:
        logger.error("Contact stored=False after successful email send")
    return {"ok": True, "message": "Message received", "emailed": True}

@api_router.get("/contact")
async def get_contacts():
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return {"count": len(messages), "messages": messages}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
