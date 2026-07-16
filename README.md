# The Inner Citadel

A private daily practice for clearer judgment, stronger character, and more
deliberate action. Morning preparation · in-the-moment reset · evening review,
built on classical Stoic sources.

**Local-first by design.** No accounts, no server, no analytics. The journal
lives in the browser's storage on the device and never leaves it.

## Run it

```bash
npm install
npm run dev        # develop at http://localhost:3000
npm run build      # static export to ./out
```

## Put it on your phone

The build is a fully static site (`out/`). Host it on any static host
(Netlify drop, Cloudflare Pages, a $0 static bucket — or `npx serve out` on
your Mac and open it over your local network). Then on the phone:

- **iPhone (Safari):** open the URL → Share → **Add to Home Screen**.
- **Android (Chrome):** open the URL → Install app.

Once installed it works fully offline (the service worker precaches the app),
and each device keeps its own private journal.

## Sources

Passages are taken from public-domain translations — George Long (Marcus
Aurelius, Epictetus), Elizabeth Carter (Epictetus), Richard M. Gummere
(Seneca's Letters), Aubrey Stewart (Seneca's essays), R. D. Hicks (Diogenes
Laertius) — lightly modernized. Where no public-domain translation exists
(Musonius Rufus), passages are clearly labeled original paraphrases with real
citations. Nothing is invented.

## Stack

Next.js (App Router, static export) · TypeScript · Tailwind v4 · Zustand
(localStorage persistence) · Recharts · hand-rolled service worker & PWA
manifest. Content and design tokens live in `src/lib/content` and
`src/app/globals.css`; the build contract for contributors is in
`DESIGN-CONTRACT.md`.
