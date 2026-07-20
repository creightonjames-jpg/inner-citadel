# The Inner Citadel

A private daily practice for clearer judgment, stronger character, and more
deliberate action. Morning preparation · in-the-moment reset · evening review,
built on classical Stoic sources.

**Local-first and read-and-tap.** No accounts, no server, no analytics — and
nothing to write. The app asks for a short reading and a few taps a day; the
only data it keeps (which days you practiced, the virtues you tapped) lives in
the browser's storage on the device and never leaves it.

**Content:** 45 annotated passages, 39 aphorisms with practical notes, 10
"On anger / On anxiety / On loss…" guides, 45 daily reflections, 20 reset
exercises, and 12 weekly themes.

## Run it

```bash
npm install
npm run dev        # develop at http://localhost:3000
npm run build      # static export to ./out
```

## Publish on GitHub Pages (easiest path to your phone)

The repo ships with a prebuilt site in **`docs/`**, built for a repo named
`inner-citadel`:

1. Create a new GitHub repository named **`inner-citadel`** (public).
2. Push this project to it:
   ```bash
   git remote add origin https://github.com/<your-username>/inner-citadel.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment** → Source: *Deploy
   from a branch* → Branch: `main`, folder: **`/docs`** → Save.
4. After a minute the site is live at
   `https://<your-username>.github.io/inner-citadel/`.

Then on the phone:

- **iPhone (Safari):** open the URL → Share → **Add to Home Screen**.
- **Android (Chrome):** open the URL → Install app.

Once installed it works fully offline (the service worker precaches the app),
and each device keeps its own private record of practice.

To rebuild `docs/` after code changes:

```bash
NEXT_PUBLIC_BASE_PATH=/inner-citadel npm run build && rm -rf docs && cp -R out docs && touch docs/.nojekyll
```

If you use a different repo name, use `NEXT_PUBLIC_BASE_PATH=/<repo-name>`.
For hosting at a domain root (Netlify, Cloudflare Pages, custom domain), build
with no base path: `npm run build` and deploy `out/`.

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
