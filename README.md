# Piyush Agar — Portfolio

A premium editorial portfolio for Piyush Agar — AI/ML Developer, Data Analyst & Full-Stack Developer. Dark ink/bone/signal-orange art direction, oversized Anton typography, Lenis momentum scrolling, GSAP ScrollTrigger parallax, and Framer Motion reveals.

## Tech Stack

- React 19 (Create React App + CRACO), JavaScript
- Tailwind CSS 3
- GSAP 3 + ScrollTrigger (scroll-linked motion)
- Lenis (smooth momentum scrolling)
- Framer Motion (entrance reveals, micro-interactions)
- Lucide React (icons)
- FastAPI + MongoDB (contact form backend)

## Sections

Hero → Marquee → About → Freelance Services (with starting prices) → Selected Projects (3 live showcases with real screenshots) → Skills → Experience & Achievements → Resume (view + download) → Contact (working form) → Footer.

## Project Structure

```
/app
├── backend/
│   ├── server.py            # FastAPI app — /api/contact stores messages in MongoDB
│   ├── requirements.txt
│   └── .env                 # MONGO_URL, DB_NAME (not committed)
├── frontend/
│   ├── public/
│   │   ├── portrait.jpg     # hero photograph
│   │   ├── portrait-about.jpg
│   │   ├── projects/        # real screenshots of the three live demos
│   │   ├── Piyush_Agar_Resume.pdf
│   │   └── favicon.svg
│   ├── src/
│   │   ├── config.js        # ALL content: profile, services + prices, projects, skills, timeline
│   │   ├── App.js           # Lenis + ScrollTrigger wiring, layout
│   │   └── components/      # Preloader, Nav, Hero, Marquee, About, Services, Projects,
│   │                        # Skills, Timeline, ResumeSection, Contact, Footer, anim helpers
│   ├── package.json
│   └── tailwind.config.js
└── .gitignore
```

## Getting Started

### Frontend

```bash
cd frontend
yarn install
cp .env.example .env   # set REACT_APP_BACKEND_URL to your backend URL
yarn start             # http://localhost:3000
```

### Backend

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env   # set MONGO_URL and DB_NAME
uvicorn server:app --host 0.0.0.0 --port 8001
```

### Production build

```bash
cd frontend
yarn build             # outputs to frontend/build
```

## Editing Content

All copy, project links, service prices and skills live in `frontend/src/config.js`. Prices are plain strings (`"₹5,000"`) — edit them there. Photos live in `frontend/public/` (keep the same filenames to avoid code changes).

## Contact Form

`POST /api/contact` with `{ name, email, subject, message }`:

1. Validates and sanitizes all fields (email format, length limits, control-char stripping).
2. Rate-limits per IP (5 messages / 10 min) and rejects accidental duplicate submissions.
3. Sends a real notification email to `CONTACT_RECEIVER_EMAIL` (agarpiyush22@gmail.com) through Emergent's managed Resend integration — subject `New Portfolio Inquiry - <Name>`, Reply-To set to the visitor's email.
4. Stores the message in MongoDB (`contact_messages`) and returns `{ ok: true, emailed: true }` only after the email is accepted.

Email environment variables (see `backend/.env.example`): `EMERGENT_EMAIL_KEY` (provisioned by the platform), `EMAIL_FROM_NAME`, `EMAIL_REPLY_TO`, `CONTACT_RECEIVER_EMAIL`. Billing states (credits/disabled/limit) return HTTP 503; send failures return 502 — the frontend only shows success after the backend confirms delivery.

## Notes

- Animations respect `prefers-reduced-motion`; the site is fully usable without them.
- `.env` files are git-ignored — never commit real secrets. `.env.example` files document the required variables.
