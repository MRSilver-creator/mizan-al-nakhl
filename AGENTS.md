# Mizan Al-Nakhl (ميزان النخل)

Tatweer Hackathon Edition 2 — Track 1: Environment (Al Dhafra / Liwa date-palm groundwater & salinity irrigation scheduler).

## Stack & Conventions

- Zero-build static web app (`index.html`, `styles.css`, `src/*.js` ES Modules, offline-first PWA `sw.js`).
- Zero external npm dependencies; run tests with `node --test` and local preview with `node scripts/dev.mjs`.
- Keep hydrology math pure and DOM-free in `src/hydrology.js`; validate and clamp all inputs at boundaries.
- Keep UI bilingual (Arabic RTL + English LTR) using CSS logical properties.

## Agent skills

### Issue tracker

Issues and specs live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context repo (`GLOSSARY.md` and `docs/adr/` at the repo root, created lazily). See `docs/agents/domain.md`.
