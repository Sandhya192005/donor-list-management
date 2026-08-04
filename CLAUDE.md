# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A static, client-side-only donor management site. There is no build system, package manager, server, or test suite — it's plain HTML/CSS/JS opened directly in a browser (or served by any static file server):

- `login.html` / `signup.html` — auth pages. Each is self-contained with an inline `<script>` for form handling and pulls in shared logic from `auth.js`.
- `home.html` — the donor management app (protected: redirects to `login.html` if no session exists). Markup only; logic lives in `app.js`.
- `auth.js` — shared signup/login/logout/session helpers, loaded by all three HTML pages.
- `app.js` — donor add/edit/delete/search logic for `home.html`, guarded by `auth.js`'s `requireAuth()`.
- `style.css` — shared design system (CSS variables, navbar, cards, forms, buttons, table, auth-card layout) linked by all pages.

## Running the app

Open `login.html` (or `home.html`, which will bounce you to login) directly in a browser — nothing to install or compile. If testing via the Claude-in-Chrome browser tool, `file://` URLs are blocked; serve the directory instead, e.g. `python -m http.server 8934` from this folder, then navigate to `http://localhost:8934/home.html`.

## Architecture notes

- **Auth is simulated entirely client-side via `localStorage`** — there is no backend. `auth.js` stores registered users under the `dms_users` key (plaintext passwords, fine for this demo, not for anything real) and the active session under `dms_current_user`.
- `requireAuth()` (called at the top of `app.js`) redirects to `login.html` when there's no session; `redirectIfAuthed()` (called on `login.html`/`signup.html`) redirects to `home.html` when a session already exists. Any new protected page needs to call `requireAuth()` itself the same way.
- Donor data (`donors` array in `app.js`) is persisted to `localStorage` under `dms_donors` — `saveDonors()` is called after every add/edit/delete, and the array is seeded from `localStorage` on load. It's a single shared list, not scoped per user.
- The UI is direct DOM manipulation (`getElementById`, `createElement`, `innerHTML`) — no framework, no modules, no bundler. Keep new pages consistent with that style.
- Search filters the in-memory `donors` array by exact, case-insensitive match on `organDonated` against the `searchOrgan` input; edit/delete respect whatever filter is currently applied via `renderVisibleDonors()`.
- `style.css` is the single shared stylesheet for every page; it defines the `.navbar`, `.card`/`.form-section`/`.search-section`/`.list-section`, `.auth-wrapper`/`.auth-card`, `.btn*`, `.alert*`, and table styles that the HTML pages rely on by class name.
