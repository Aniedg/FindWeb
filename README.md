# SG FIND — Web (Vite + React)

This repository contains a **proper React app** (with `node_modules`) for the SG FIND mobile app, plus polished **Privacy Policy** and **Terms** pages.

## Files

- `src/`: React app source
- `index.html`: Vite entry HTML
- `server.js`: Node production server (serves `dist/` with SPA fallback)
- `vite.config.js`: Vite config (includes dev middleware for root screenshots)
- `privacypolicy.html` / `termsandconditions.html`: optional legacy standalone legal pages (copied into `dist/` on build)
- `Photos1.jpg` … `Photos5.jpg`: app screenshots used on the landing page

## Preview locally

### 1) Install

```bash
cd /Users/anirudhdaga/Documents/FindWeb
npm install
```

### 2) Run dev server

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`).

### 3) Build + run production server

```bash
npm run build
npm start
```

Open `http://127.0.0.1:3000/`

## Customize

- **App store links**: update the “Get the app” button in `src/components/Topbar.jsx` (search for `Get the app`) to point to your App Store / Play Store URLs.
- **Contact email**: update `sgfindapp@gmail.com` across pages if needed.
- **Brand name / tagline**: update the hero section in `src/pages/Landing.jsx`.
