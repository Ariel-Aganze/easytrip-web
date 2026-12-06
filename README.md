# EASYTRIP Web

Next.js site for EASYTRIP: the public pages, sign-up / login, and the
**operator**, **agent** and **admin** portals. It is a static export (no
server) that talks to the Django API (`../easytrip-backend`). English and
French (EN/FR toggle); API messages follow the same language.

## Run
```bash
cp .env.example .env.local      # NEXT_PUBLIC_API_URL points at the API
npm ci
npm run dev                     # http://localhost:3000
```
For demo data, run `python manage.py seed_demo --reset` in the backend
(password `Demo-Passw0rd!`; admin `+243 900000001`, operator `…002`,
agent `…003`, customer `…004`).

## Times
Trips are stored in UTC. Pages show them in the **departure city's** local time
(`departure_local` from the API, e.g. `07:00 (UTC+2)`), and operators type trip
times in that city's time — whatever time zone the browser is in.
See `src/lib/time.ts`.

## Quality
- `npx tsc --noEmit` · `npm run lint` · `npm run build`
- **End-to-end** (Playwright, real backend): start the backend with demo data and
  `npm run dev`, then `npm run e2e`. Set `E2E_API_LOG` to the backend's console
  log to also run the SMS-code tests.

## CI
`.github/workflows/ci.yml`:
- **build** — type-check, lint, static build (every push / PR).
- **e2e** — starts Postgres, Redis, the backend (checked out from the public
  `easytrip-backend` repo, main) with demo data and this site, then runs Playwright.
