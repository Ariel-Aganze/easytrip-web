# EASYTRIP Web

Next.js (App Router) marketing site + dashboards. Static-exported; deployed as a Render Static Site.

## Run locally
1. `npm install`
2. `cp .env.example .env.local` and set `NEXT_PUBLIC_API_URL`
3. `npm run dev` → http://localhost:3000

## Build
- `npm run build` → static site in `out/`

## Deploy on Render (Static Site)
| Setting | Value |
|---|---|
| Type | Static Site |
| Build command | `npm install && npm run build` |
| Publish directory | `out` |
| Env | `NEXT_PUBLIC_API_URL=https://<your-api>.onrender.com/api/v1` |

Auto-deploys on every push to `main`. Free tier, no cold starts.

## Structure
- `src/app/(marketing)/` — pages (share `SiteHeader`/`SiteFooter` via the group layout)
- `src/features/marketing/components/` — section components
- `src/components/layout/` — header & footer
- `src/config/site.ts` — nav config
- `tailwind.config.ts` — design tokens
## End-to-end tests (Playwright)
They drive the real UI against a running backend with demo data.

1. Backend: `python manage.py seed_demo --reset` then `python manage.py runserver 2>&1 | tee /tmp/api.log`
2. Web: `npm run dev`
3. Once: `npx playwright install chromium`
4. `npm run e2e` — add `E2E_API_LOG=/tmp/api.log` to also run the SMS-code tests
   (in dev the backend prints SMS codes to its console).

Demo accounts (password `Demo-Passw0rd!`): admin `+243900000001`, operator
`+243900000002`, agent `+243900000003`, customer `+243900000004`.

## Error reporting
Set `NEXT_PUBLIC_SENTRY_DSN` (and `NEXT_PUBLIC_ENVIRONMENT`) to send browser errors to
Sentry. Empty = disabled.
