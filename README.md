# Donor List Management

A simple donor management web app — sign up, log in, and keep a searchable list of donors and what they've donated. Built with plain HTML, CSS, and JavaScript (no framework, no build step).

## Features

- Sign up / log in (session-based, client-side only)
- Add, edit, and delete donor records
- Search donors by organ/item donated
- Protected home page — redirects to login if there's no active session

## Tech Stack

- HTML, CSS, vanilla JavaScript
- No build tools, frameworks, or dependencies

## Getting Started

No installation needed — just open the pages in a browser. Since some browsers restrict `localStorage` on `file://` URLs, serving the folder is more reliable:

```
python -m http.server 8934
```

Then visit http://localhost:8934/login.html.

## How Data Is Stored

Everything is client-side only, persisted to your browser's `localStorage`:

- `dms_users` — registered accounts (plaintext passwords — demo only, not secure)
- `dms_current_user` — the active session
- `dms_donors` — the shared donor list

## Project Structure

```
login.html    sign in
signup.html   create an account
home.html     donor management app (protected)
auth.js       shared signup/login/logout/session helpers
app.js        donor add/edit/delete/search logic
style.css     shared styles for every page
```
