# Project memory

## Product intent & audience

- **just-vinyl-mini-app**: Telegram Mini App prototype for **JUST VINYL** (vinyl records shop; Russian-language UI, e.g. "Уточнить наличие").
- Current state: starting prototype; **do not publish** yet.
- Imported from GitHub; GitHub repository integration must be preserved.

## Brand personality & voice

- Russian-language copy; existing placeholder texts and product entries are to remain untouched.

## Visual design & UX direction

- Plain static frontend: `index.html`, `styles.css`, `app.js` (no framework).
- Features: 7 collections, filterable/searchable product grid, product detail dialog, favorites counter.
- Telegram Web App integration: `ready()`/`expand()`, Telegram alert on "Уточнить наличие" button.
- Keep existing design, layout, and functionality — no redesigns, no new templates.

## Decisions, constraints & rationale

- Repo was missing `package.json`; added a minimal one (Vite-based, matching existing lockfile and .gitignore) — this fixed the "Could not read package.json" npm error without touching app files.
- Added `type="module"` to the app script tag in `index.html` so Vite bundles it; build now succeeds cleanly.
- Constraints: no fake product data, no stock photos, preserve existing demo entries and Telegram SDK wiring.

## Open questions & assumptions

- Sandbox blocked live dev-server verification; correctness confirmed via build output + code review only — runtime behavior should be sanity-checked once preview runs.
- Assumed Vite is the intended toolchain (inferred from lockfile/.gitignore), not confirmed by the repo owner.
- Publishing flow and backend/data source for real products remain undefined.