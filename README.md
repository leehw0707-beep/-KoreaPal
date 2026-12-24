# KoreaPal — Korea life, in your pocket

A free, sign-up-free pocket app (PWA) for living, studying, working and visiting Korea.
Five tabs — Home, Tools, Guides, My Pocket, SOS — in English, 中文, Tiếng Việt and 한국어.

**v5 — Generative UI live situation assembler.** Tap your status (visa · arrival stage · Korean number / ARC / bank),
type one word in any of the 4 languages (synonyms, partial words and typos accepted) and the screen reassembles:
what works right now, what is still blocked (why + when it opens), the workaround, and a 72-hour plan for that exact state.
Share button puts the state in the URL (`?v=d4&d=1&p=0&a=0&b=0&q=delivery&lang=en`) — nothing is stored on a server.
Powered by `document.startViewTransition` (CSS fade fallback), a 44-item verified matrix (`data/genui.js`) and custom SVG icons.
Home top flagship + full-screen sheet from Tools or the expand button.

Live: https://koreapal.pages.dev/

## What's inside

- **Home** — v5 Generative UI assembler at the top, My Pocket wallet card (D-day), quick actions, Korean show & notice cards, Q&A entry
- **Tools** — v5 Situation assembler entry + everyday tools (exchange rate, subway, holidays, and more)
- **Tools** — everyday tools (exchange rate, subway, holidays, and more)
- **Guides** — guides and show cards, official links, medical & embassy links, Q&A board banner
- **My Pocket** — D-day items, saved cards, Living / Visit mode
- **SOS** — 112 · 119 · 1330 · 1345 and emergency contacts
- **Q&A board (v4)** — public, no-sign-up questions & answers in 4 languages, served from
  Cloudflare D1 through Pages Functions. New questions are stored as `pending` and appear only
  after an admin approves them. Offline or when the API is unreachable, the built-in seed
  Q&A (6 questions × 4 languages, verified 2026-12-24) is shown from `data/qa-seed.js`.

## API

- `GET /api/qa?category=&q=&limit=50` — approved items only (seeds included), newest first
- `POST /api/qa` — `{ category, nickname?, question, lang, website?(honeypot) }` → stored as `pending`;
  validates length 8–500, rejects phone / e-mail / passport / ARC-number patterns, IP-hash rate limit
- `GET | PATCH | DELETE /api/admin/qa` — requires `Authorization: Bearer <ADMIN_TOKEN>`
  (Cloudflare Pages production secret `ADMIN_TOKEN`); never linked from the public UI

## Database

- D1 database `koreapal-qa`, bound to the Pages project as `DB`
- `migrations/0001_qa.sql` — tables `qa_items` (+ `qa_rate_limit`) and the 24 seed rows

## Run locally

```bash
python3 -m http.server 8099
# http://localhost:8099/   (no /api/qa locally → Q&A falls back to the built-in seeds)
```

## Files

- `index.html`, `styles.css`, `app.js`
- `data/i18n.js`, `data/cards.js`, `data/cards.json`, `data/qa-seed.js`, `data/genui.js` (v5 matrix: 44 items × 4 languages, UI strings, 72h plan templates)
- `functions/api/qa.js`, `functions/api/admin/qa.js` (Pages Functions)
- `migrations/0001_qa.sql`
- `manifest.webmanifest`, `sw.js` (network-first service worker, offline fallback)
- `icons/`, `fonts/` (Inter / Inter Tight, self-hosted)
- `og-koreapal-1200x630.png` — Open Graph share thumbnail

Static site + Pages Functions, no build step. Hosted on Cloudflare Pages (auto-deploy on `main`).
