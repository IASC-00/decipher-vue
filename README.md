# Decipher — Vue 3 SPA

Vue 3 front end for Decipher (timed code-reading challenge game). Migrated from server-rendered Flask + Jinja2 to a fully client-side SPA — backend unchanged.

**Stack**: Vue 3 Composition API · Pinia · vue-router · Vite · TypeScript-free

## Setup

```bash
npm install
npm run dev  # starts on :5173, proxies /api to Flask on :5000
```

Flask backend must be running separately: `cd ~/decipher && python app.py`

## Architecture

- **`src/stores/auth.js`** — session-based auth, `fetchMe()` on mount
- **`src/stores/game.js`** — puzzle state, timer, lives, submit
- **`src/router/index.js`** — 10 routes, `requiresAuth` nav guard
- **`src/api/client.js`** — fetch wrapper with credentials

See [REFACTOR_LOG.md](REFACTOR_LOG.md) for the migration strategy and [decipher/REFACTOR_CASE_STUDY.md](https://github.com/IASC-00/decipher) for the full case study.

**Live demo**: [Vercel URL]
