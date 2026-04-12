# Decipher — Vue 3 SPA

Competitive word puzzle game rebuilt as a Vue 3 SPA. The Flask backend was left untouched — this is a pure frontend migration from server-rendered Jinja2 templates to a fully client-side application, deployed independently on Vercel.

**Live demo**: [decipher-vue.vercel.app](https://decipher-vue.vercel.app)  
**Backend** (Flask, Neon Postgres): [decipher-a7fk.onrender.com](https://decipher-a7fk.onrender.com)

**Stack**: Vue 3 Composition API · Pinia · vue-router · Vite

---

## Features

- Timed puzzle gameplay with lives system
- Session-based auth with route guards
- Real-time countdown timer and live state updates
- Ranked leaderboard, player duels, and shareable results
- Full migration from Flask/Jinja2 — backend API unchanged throughout

## Setup

```bash
npm install
npm run dev   # starts on :5173, proxies /api to Flask on :5000
```

Flask backend must be running separately: `cd ~/decipher && python app.py`

## Architecture

- **`src/stores/auth.js`** — session-based auth, `fetchMe()` on mount
- **`src/stores/game.js`** — puzzle state, timer, lives, submit logic
- **`src/router/index.js`** — 10 routes with `requiresAuth` nav guard
- **`src/api/client.js`** — fetch wrapper with credentials

See [REFACTOR_LOG.md](REFACTOR_LOG.md) for the full migration strategy.

---

[iswain.dev](https://iswain.dev)
