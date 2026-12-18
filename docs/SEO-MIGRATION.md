# SEO migration (Wix → MERN on Vercel)

The new site keeps the live Wix URLs, so links and search results keep working.

| Wix URL | New URL | Notes |
|---|---|---|
| `/` | `/` | |
| `/about-us` | `/about-us` | |
| `/latest-events` | `/latest-events` | Each event now also has its own page `/latest-events/<slug>` |
| `/gallery` | `/gallery` | |
| `/blogs` | `/blogs` | |
| `/post/<slug>` | `/post/<slug>` | The 3 Wix posts keep their original slugs |
| `/contact-us` | `/contact-us` | |
| `/home`, `/about`, `/contact`, `/events`, `/news`, `/blog` | 308 → the pages above | `vercel.json` → `redirects` |

- Per-page `<title>`, description and Open Graph image are editable in the CMS (each page's *Search & sharing* section; per post/event).
- `/sitemap.xml` is generated from the database (pages, events, posts, published custom pages).
- `/robots.txt`: indexable only when `VERCEL_ENV=production`; `/admin` is disallowed.
- The site is a single-page app. Google renders JavaScript, so pages are indexed normally; link previews in
  WhatsApp/Facebook use the default share image from `index.html` for inner pages.
