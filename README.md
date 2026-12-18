# Pallavi Social Health Care Society — website + CMS

MERN rebuild of https://www.pallavisocialhealthcare.in (previously on Wix), with an admin CMS so every
text, image, event, blog post and gallery photo can be updated without touching code.

- **M**ongoDB (Atlas) — all content
- **E**xpress — API in `server/`, deployed as one Vercel serverless function (`api/index.js`)
- **R**eact 19 + React Router + Tailwind CSS v4 (Vite) — public site and admin in `client/`
- **N**ode 20+
- Uploads: **Vercel Blob** (photos go straight from the browser to storage; big phone photos are resized first)

## What the client can edit (at `/admin`)

| Area | What |
|---|---|
| **Events** | Add/edit events (date, place, summary, key initiatives, write-up), bulk-upload photos with captions, pick a cover, and send the photos to the Gallery in one click. Events move from *Upcoming* to *Past* automatically. |
| **Blog / News** | Posts with a word-processor editor (headings, lists, links, images), cover image, draft/publish, date, SEO fields. Old Wix URLs (`/post/<slug>`) are kept. |
| **Gallery** | Bulk upload, albums (filter buttons on the site), captions, ordering. |
| **Pages** | Every block of Home, About, Events, Gallery, News and Contact: headings, paragraphs, buttons, stats, program cards, photos, hero images/videos, SEO. Plus unlimited custom pages (policies, programme pages…). |
| **Site settings** | Logo, top bar, menu + dropdowns, Donate button, contact details, WhatsApp button, social links, volunteer band, footer, default SEO. |
| **Media library** | All uploads; reuse anywhere. |
| **Inbox** | Contact-form enquiries and newsletter subscribers (CSV export). |
| **Account** | Change password, add/remove admins. |

The CMS forms are generated from `shared/content.js`; add a field there and it appears in the admin
and in the API automatically.

## Local development

```bash
cp .env.example .env.local      # set MONGODB_URI (local Mongo or Atlas), ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run dev                     # site: http://localhost:5173   admin: http://localhost:5173/admin
```

On first run the database is filled with the content migrated from the Wix site. Uploads go to
`./uploads` locally when `BLOB_READ_WRITE_TOKEN` is not set.

Other scripts: `npm run build` (frontend to `dist/`), `npm start` (serve API + built site on :5050),
`npm run seed -- --force` (reset events/posts/gallery/custom pages to the starting content),
`npm run create-admin -- email "password"` (create or reset an admin).

## Deploying to Vercel

1. **MongoDB Atlas** (free M0 cluster is enough): create a cluster → *Database Access*: add a user →
   *Network Access*: allow `0.0.0.0/0` (Vercel has no fixed IPs) → *Connect → Drivers*: copy the URI and
   add a database name, e.g. `…mongodb.net/pallavi?retryWrites=true&w=majority`.
2. **Vercel → Add New → Project**, import this repo. Framework preset *Vite* is picked up from `vercel.json`.
3. **Storage → Create → Blob**, connect it to the project (adds `BLOB_READ_WRITE_TOKEN`).
4. **Settings → Environment Variables** (Production + Preview):
   `MONGODB_URI`, `JWT_SECRET` (random 48+ chars), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SITE_URL`
   (`https://www.pallavisocialhealthcare.in`). Optional: `FORM_WEBHOOK_URL`.
5. Deploy, open `https://<project>.vercel.app/admin`, log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`
   (the account is created on that first login), then change the password under *Account*.
6. **Domain**: Vercel → *Domains* → add `www.pallavisocialhealthcare.in` and `pallavisocialhealthcare.in`.
   At the domain registrar (or in Wix → Domains if the domain is registered with Wix), point DNS to the
   records Vercel shows. Keep any MX/TXT records used for email. Then submit `/sitemap.xml` in Google
   Search Console.

`robots.txt` allows indexing only on the production deployment; previews are `Disallow: /`.

## Project layout

```
api/index.js          Vercel function entry (exports the Express app)
server/               Express app, Mongo models, routes, seeding, auth
shared/content.js     CMS schema + starting content for settings and the fixed pages
client/               Vite root: index.html, public/ (images, videos), src/
  src/pages/          public pages        src/admin/   the CMS (separate bundle)
docs/                 migration notes (pages, assets, SEO)
vercel.json           rewrites (/api → function, SPA fallback), redirects from old URLs, caching
```
