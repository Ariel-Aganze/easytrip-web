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