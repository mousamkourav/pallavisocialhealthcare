import express from "express";
import cookieParser from "cookie-parser";
import { connectDB } from "./lib/db.js";
import { ensureSeeded } from "./lib/seed.js";
import { UPLOAD_DIR } from "./lib/storage.js";
import publicRoutes from "./routes/public.js";
import adminRoutes from "./routes/admin.js";
import { Event, Page, Post } from "./models/index.js";
import { asyncH } from "./lib/util.js";

const app = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Local uploads (development only; on Vercel files go to Blob storage).
app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "7d" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use(
  ["/api", "/sitemap.xml"],
  asyncH(async (_req, _res, next) => {
    await connectDB();
    await ensureSeeded();
    next();
  })
);

app.use("/api", publicRoutes);
app.use("/api", adminRoutes);

/* sitemap.xml + robots.txt (rewritten from the site root in vercel.json) */
const siteUrl = () => (process.env.SITE_URL || "https://www.pallavisocialhealthcare.in").replace(/\/$/, "");

app.get(
  ["/api/sitemap.xml", "/sitemap.xml"],
  asyncH(async (_req, res) => {
    const [events, posts, pages] = await Promise.all([
      Event.find({ published: true }).select("slug updatedAt").lean(),
      Post.find({ published: true, publishedAt: { $lte: new Date() } }).select("slug updatedAt").lean(),
      Page.find({ published: true }).select("slug updatedAt").lean(),
    ]);
    const urls = [
      ...["/", "/about-us", "/latest-events", "/gallery", "/blogs", "/contact-us"].map((p) => ({ loc: p })),
      ...events.map((e) => ({ loc: `/latest-events/${e.slug}`, lastmod: e.updatedAt })),
      ...posts.map((p) => ({ loc: `/post/${p.slug}`, lastmod: p.updatedAt })),
      ...pages.map((p) => ({ loc: `/${p.slug}`, lastmod: p.updatedAt })),
    ];
    const body = urls
      .map((u) => `<url><loc>${siteUrl()}${u.loc}</loc>${u.lastmod ? `<lastmod>${new Date(u.lastmod).toISOString()}</lastmod>` : ""}</url>`)
      .join("");
    res.set("Cache-Control", "public, s-maxage=3600").type("application/xml");
    res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`);
  })
);

app.get(["/api/robots.txt", "/robots.txt"], (_req, res) => {
  const indexable = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.SITE_INDEXING === "true";
  res.type("text/plain").send(
    indexable ? `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl()}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n"
  );
});

app.use("/api", (_req, _res, next) => next(Object.assign(new Error("Not found"), { status: 404 })));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status = err.status || (err.name === "CastError" ? 404 : err.code === 11000 ? 409 : 500);
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 && !err.status ? "Something went wrong on the server." : err.message });
});

export default app;
