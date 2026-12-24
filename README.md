# KoreaPal — Korea life, in your pocket

A free, sign-up-free pocket app (PWA) for living, studying, working and visiting Korea.
Five tabs — Home, Tools, Guides, My Pocket, SOS — in English, 中文, Tiếng Việt and 한국어.

Live: https://koreapal.pages.dev/

## What's inside

- **Home** — My Pocket wallet card (D-day), quick actions, Korean show & notice cards
- **Tools** — everyday tools (exchange rate, subway, holidays, and more)
- **Guides** — 30 guides and 11 show cards, official links, medical & embassy links
- **My Pocket** — D-day items, saved cards, Living / Visit mode
- **SOS** — 112 · 119 · 1330 · 1345 and emergency contacts

## Run locally

```bash
python3 -m http.server 8099
# http://localhost:8099/
```

## Files

- `index.html`, `styles.css`, `app.js`
- `data/i18n.js`, `data/cards.js`, `data/cards.json`
- `manifest.webmanifest`, `sw.js` (network-first service worker, offline fallback)
- `icons/`, `fonts/` (Inter / Inter Tight, self-hosted)
- `og-koreapal-1200x630.png` — Open Graph share thumbnail

Static site, no build step. Hosted on Cloudflare Pages.
