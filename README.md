# Sticker Ninja

A fully static multi-page website for the Sticker Ninja sticker platform.

## Pages

- `/` — Landing page with hero, features, trending packs, categories
- `/pages/explore.html` — Browse and search sticker packs with filter/sidebar
- `/pages/create.html` — Upload and publish sticker packs with AI tagging
- `/pages/collections.html` — Curate and manage personal collections
- `/pages/creators.html` — Creator programme, leaderboard, and apply form

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm i -g vercel
cd sticker-ninja
vercel
```

### Option 2 — Vercel Dashboard (drag & drop)
1. Go to https://vercel.com/new
2. Drag and drop the `sticker-ninja` folder
3. Click Deploy — done in seconds

### Option 3 — GitHub
1. Push this folder to a GitHub repo
2. Import repo at https://vercel.com/new
3. No build settings needed — it's a static site

## Project Structure
```
sticker-ninja/
├── index.html          # Landing page
├── vercel.json         # Vercel config
├── css/
│   └── main.css        # All styles
├── js/
│   └── main.js         # Shared data + utilities
└── pages/
    ├── explore.html    # Explore page
    ├── create.html     # Creator tools
    ├── collections.html
    └── creators.html
```

## Tech stack
- Pure HTML5, CSS3, Vanilla JS
- Google Fonts (Syne + DM Sans)
- Zero dependencies — no build step needed
