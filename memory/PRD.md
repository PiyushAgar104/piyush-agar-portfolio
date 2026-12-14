# PRD — Piyush Agar Portfolio (Ownitt-inspired editorial folio)

## Original Problem Statement
Build a complete, original, production-ready personal portfolio for Piyush Agar inspired by the visual quality of ownitt.fr — an editorial, immersive, premium creative portfolio (NOT a conventional developer template). Oversized typography, deliberate spacing, strong imagery, large-scale compositions, sophisticated scroll-driven animation. Sections: Hero (WELCOME TO MY PORTFOLIO / PIYUSH AGAR / roles), About, Freelance Services (4 numbered rows in fixed order), Selected Projects (3 large showcases with real live-demo URLs), Skills (typographic groups), Experience/Education/Achievements (no invented dates), Resume (view + download PDF), Contact (HAVE A PROJECT IN MIND? + working form + verified links). Responsive 360–430px+. Real backend for the contact form.

## User Personas
- **Recruiter / client**: scans hero, projects, resume in under a minute; needs live demos and downloadable resume.
- **Piyush (owner)**: swaps placeholder portrait/resume/links later without code surgery (all in `src/config.js` + `/public`).

## Core Requirements (static)
- Editorial art direction: ink `#0E0D0B` / bone `#E9E4D8` / signal `#FF4D00`; Anton display + Fraunces italic + Archivo body + IBM Plex Mono meta.
- Signature on-load moment: preloader (counter + masked name reveal) gating hero line reveals.
- Lenis momentum scrolling wired to GSAP ScrollTrigger; reduced-motion fallbacks everywhere.
- One slow editorial marquee; film-grain overlay; mix-blend-difference nav; mobile overlay menu.

## Architecture / Tasks Done (2025-10-09)
- Frontend: React 19 (CRA/craco template kept, no Vite migration), Tailwind tokens in `tailwind.config.js`, content centralized in `src/config.js`, components in `src/components/` (Preloader, Nav, Hero, Marquee, About, Services, Projects, Skills, Timeline, ResumeSection, Contact, Footer, anim helpers).
- Backend: FastAPI `server.py` — added `POST /api/contact` + `GET /api/contact` storing messages in MongoDB (`contact_messages`).
- Assets: 3 REAL screenshots captured from the live demos (social-media-analysis-ai / data-lens-ai / godseye-system) in `public/projects/`; owner-uploaded real photos as `public/portrait.jpg` (hero) + `public/portrait-about.jpg` (About), PIL-optimized; auto-generated placeholder resume `public/Piyush_Agar_Resume.pdf` (fpdf2, draft watermark); original SVG favicon `public/favicon.svg` (PA mark, orange dot).
- gsap@3.15 + lenis@1.3 added via yarn; framer-motion 11 + lucide-react already present.
- Polish round (2025-10-09): real photos integrated with monochrome editorial treatment; services now carry starting prices (₹) + per-row quote links + indicative-pricing disclaimer, all in `config.js`; word-by-word About statement reveal (variant-propagation pattern to avoid IO/clip deadlock); hero meta fade-out scrub; project hover tint; README.md, `.env.example` files, `.env` git-ignore rules, source ZIP export `piyush-agar-portfolio-source.zip`.

## Verified
- curl POST/GET `/api/contact` (store + retrieve) ✓ (re-tested after polish)
- Production `yarn build` compiles clean with final code ✓
- Desktop 1440: hero with real photo, About statement word reveal + second photo, priced service rows, project showcases with real screenshots, skills, contact + footer ✓
- Mobile 390: no horizontal overflow, layouts correct ✓
- Fixed during polish: EASE import crash in About (error boundary caught), whileInView/overflow-clip deadlock on WordReveal, photo swap so Image 1 = hero.

## Placeholders (must be replaced with real assets)
- `public/portrait.jpg` — **REAL PHOTO 1** (owner-uploaded, hero) ✓
- `public/portrait-about.jpg` — **REAL PHOTO 2** (owner-uploaded, About) ✓
- `public/Piyush_Agar_Resume.pdf` — auto-generated draft from user-supplied facts; replace with original resume.
- `PROFILE.email` and `PROFILE.linkedin` in `src/config.js` are empty — links render only when set. GitHub is real: https://github.com/PiyushAgar104
- God's Eye GitHub link omitted (repo not found publicly); LIVE DEMO shown.

## Prioritized Backlog
- P0: Real portrait + original resume + email/LinkedIn wiring (owner-supplied). — photos DONE (2025-10-09)
- P1: Dedicated project case-study pages (routes per project); view message submissions in a tiny admin page.
- P2: Custom cursor, scroll-progress indicator, per-project gallery images, OG image.

## UI Redesign Round (2025-10-09)
- New palette: deep charcoal `#16131B` + warm off-white `#F2EBDD` + accents signal `#FF5A1F` (orange), grape `#7B5CFF` (purple), magenta `#FF4D8D` (pink), bolt `#2E5BFF` (electric blue). All content, links, logic, sections unchanged.
- Three infinite tickers (Ticker.jsx, reused): A orange 30s after hero, B grape 46s reverse between Projects/Skills, C bolt 24s before Contact. Seamless 2-copy loop, pause on hover, reduced-motion static fallback.
- Multi-accent touches: About accent words (grape/bolt/magenta), per-row service number+price accents, per-group skill hover accents, timeline number accents, contact italic magenta.
- Verified: build clean, no overflow desktop/mobile, all tickers loop, all testids intact.

## Next Tasks
1. Swap placeholder portrait/resume when owner supplies them; update config links.
2. Add case-study subpages with more screenshots per project.
3. Production build + Deploy (preview DB → live DB copy happens on first Deploy).
