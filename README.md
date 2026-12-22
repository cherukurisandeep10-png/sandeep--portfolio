# Sandeep Chowdary — Portfolio

Senior Data Engineer portfolio for **Sandeep Chowdary** (Snowflake · AWS · Cortex AI),
built with **Next.js** and ready to deploy on **Vercel**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel login
vercel --prod
```
Vercel auto-detects Next.js from `vercel.json` / `package.json`. No environment
variables are required.

### Option B — GitHub → Vercel import
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) → Import the repo.
3. Framework Preset: **Next.js** (auto-detected) → Deploy.

Every `git push` will then trigger a production deployment automatically.

## Structure
- `app/page.js` — all sections (hero, expertise, featured work, experience tabs, skills filter, certifications, contact)
- `app/layout.js` — SEO / Open Graph metadata
- `app/globals.css` — design system
- `public/images/sandeep-portrait.jpg` — hero portrait
- `vercel.json` — Vercel project config

## Customize
Edit contact links, experience, and skills in `app/page.js` (`CONTACT`, `EXPERIENCE`, `SKILL_GROUPS` arrays at the top).
