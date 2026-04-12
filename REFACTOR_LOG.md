# Refactor Log — Decipher: Server-Rendered → Vue 3 SPA

**Original**: `/home/iswai/decipher/` — Flask + Jinja2 + vanilla JS  
**New**: `/home/iswai/decipher-vue/` — Vue 3 Composition API + Pinia + vue-router  
**Date**: 2026-04-11

This document records the before state and the specific patterns that drove the
migration decision. See `CASE_STUDY.md` in `/home/iswai/decipher/` for the full
strategy and outcome narrative.

---

## Before state: what was coupled

### Template: `decipher/templates/base.html`

**Pattern A — Server controls auth-driven layout**

```html
{% if nav_username %}
  <span class="user-badge">&#x25CF; {{ nav_username }}</span>
  <a href="/logout" class="nav-link">logout</a>
{% else %}
  <a href="/login" class="nav-link">login</a>
  <a href="/register" class="nav-link nav-link-enlist">enlist</a>
{% endif %}
```

`nav_username` is a template variable injected by every Flask route via `@app.context_processor`.
Changing the nav — adding a link, checking a permission, showing a badge count — required
touching `app.py` and redeploying the backend. The UI and the server were one deployable unit.

**Pattern B — Jinja template inheritance for layout**

Every page does `{% extends "base.html" %}` with `{% block content %}`. Layout is a
server-side concern: the navigation, footer, scripts, and stylesheet links are assembled
by Jinja before the page is sent. There is no component boundary between "layout" and
"page content" — it's string interpolation all the way down.

---

### Template: `decipher/templates/puzzle.html`

**Pattern C — Inline SQL-driven content via template variables**

```html
<span class="pill pill-lang pill-{{ puzzle.language }}">{{ puzzle.language }}</span>
<span class="pill pill-diff diff-{{ puzzle.difficulty }}">
  {% if puzzle.difficulty == 1 %}easy{% elif puzzle.difficulty == 2 %}medium{% else %}hard{% endif %}
</span>
<h2 class="puzzle-title">{{ puzzle.title }}</h2>
<pre class="code-block"><code class="language-{{ puzzle.language }}">{{ puzzle.snippet }}</code></pre>
```

The puzzle object is fetched from the database by the Flask route, then serialised into
HTML by Jinja. The client never receives the raw data — it receives pre-rendered markup.
Adding a new puzzle field (e.g., `tags`) requires: a DB migration, a route change in
`app.py`, and a template change in `puzzle.html`. Three files, one change.

**Pattern D — Server seeds JavaScript with game state**

```js
const PUZZLE_ID   = {{ puzzle.id }};
const TIME_LIMIT  = {{ time_limit }};
const LANG        = {{ lang | tojson }};
const PRACTICE    = {{ 'true' if practice else 'false' }};
```

The JavaScript timer, submit handler, and hint logic all read from these server-injected
constants. They cannot be unit tested in isolation — a test harness would need a running
Flask server to produce the HTML. There is no separation between "data" and "behavior".

**Pattern E — Navigation as hardcoded path strings in JS**

Game-over state was injected into the DOM via `innerHTML` with Flask route paths embedded
as string literals:

```js
document.getElementById('fb-actions').innerHTML = `
  <a class="continue-btn" href="/play?lang=${LANG}">Play again</a>
  <a class="scores-link" href="/scores">Scoreboard</a>
  <button class="btn-share" onclick="shareChallenge({{ puzzle.id }})">⇧ Challenge a friend</button>
`;
```

Route paths are scattered across multiple template files as raw strings. Renaming `/scores`
to `/leaderboard` requires a grep across all templates and JS blocks — there is no router.

---

## After state: how the Vue SPA handles each pattern

| Pattern | Before | After |
|---------|--------|-------|
| A — Auth nav | `{% if nav_username %}` in Jinja | `v-if="auth.isAuthenticated"` in `NavBar.vue`, driven by Pinia `auth` store |
| B — Layout coupling | `{% extends "base.html" %}` template inheritance | `App.vue` renders `<NavBar>` + `<RouterView>` — components, not string templates |
| C — Inline DB content | Puzzle fields rendered as Jinja HTML | `GameView.vue` calls `GET /play`, stores result in `game` store, renders with `{{ game.puzzle.title }}` |
| D — Server-seeded JS | `const TIME_LIMIT = {{ time_limit }}` | `game.timeLeft = data.time_limit` after fetch — state owned by client, testable in isolation |
| E — Scattered route strings | `href="/scores"` in JS strings across templates | `router.push('/scores')` — one route defined in `router/index.js`, used everywhere |

---

## What the Flask backend did not change

- Session management (`flask.session`, `SESSION_SECRET`)
- All route handlers and their JSON response shapes
- Database schema and queries
- Rate limiting (`Flask-Limiter`)
- Authentication logic (bcrypt compare, session userId)

The Vue SPA proxies all API calls to the Flask backend via Vite's `server.proxy` in development.
In production, both deploy independently — the Vue frontend calls the Flask backend by absolute URL.
The migration was invisible to end users and required zero changes to the deployed backend.

---

## Lessons for ColdFusion refactors

ColdFusion `.cfm` pages follow the exact same coupling pattern: database queries, business
logic, and HTML rendering are interleaved in a single file. The refactor path is identical:

1. Identify which data the CFML page fetches and builds
2. Extract it to a CFML API endpoint that returns JSON (`<cfoutput>#SerializeJSON(data)#</cfoutput>`)
3. Replace the HTML-rendering CFML with a Vue component that fetches from that endpoint
4. Keep the legacy CFML endpoint running until all consumers have migrated

The difference in tooling (Jinja vs CFML) is superficial. The architectural problem —
coupled data, logic, and view in a single server-rendered unit — is identical.
