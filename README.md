# Nomadusy Moderna — Next.js

Brand guidelines site for **Nomadusy** (modern Italian luxury carry goods), built with Next.js App Router.

## Structure
- `app/layout.jsx` — root layout, fonts, metadata
- `app/page.jsx` — the guidelines page (client component with scrollspy, reveal animations, copy-hex swatches)
- `app/globals.css` — the full design system CSS

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Deploy on Vercel
1. Push this repo to GitHub
2. Go to vercel.com/new and import the repository
3. Framework preset: **Next.js** (auto-detected) — no configuration needed
4. Click **Deploy**
