# All Seasons Masonry

Next.js site for All Seasons Masonry & Concrete, powered by **Payload CMS** (Neon Postgres + optional Vercel Blob).

This repo previously relied on a Sanity-backed deployment (`Deehands24/web` → Vercel). Sanity has been removed; the content model is remapped to Payload collections/globals. See the agent handoff for the schema map and migration steps.

## Stack

- Next.js 16 (App Router)
- Payload CMS 3 (`/admin`)
- Postgres via `@payloadcms/db-postgres` (Neon)
- Media via Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set

## Local setup

```bash
cp .env.local.example .env.local
# set DATABASE_URL, PAYLOAD_SECRET
npm install
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (create the first user on first visit)

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local Next + Payload |
| `npm run build` / `npm run ci` | Production build (runs migrations when `DATABASE_URL` is set) |
| `npm run generate:types` | Regenerate `src/payload-types.ts` |
| `npm run generate:importmap` | Regenerate Payload admin import map |

## Content model (high level)

| Payload | Role |
| --- | --- |
| `site-settings` (global) | Business name, SEO, service areas, logo |
| `services` | Service pages |
| `projects` | Project gallery |
| `posts` | Blog |
| `testimonials` / `faqs` | Homepage social proof |
| `leads` | Contact form submissions |
| `contracts` / `contract-inquiries` | Contractor overflow marketplace |
| `media` / `users` | Uploads and admin auth |
