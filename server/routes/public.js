import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { defaultPages, defaultSettings, mergeContent, pageKeys } from "../../shared/content.js";
import { Content, Enquiry, Event, GalleryItem, Page, Post, Subscriber } from "../models/index.js";
import { asyncH, httpError, isEmail } from "../lib/util.js";
import { forwardToWebhook } from "../lib/forms.js";

const r = Router();

/** Lets Vercel's CDN serve public content for a few seconds; edits show up within ~10 s. */
function cachePublic(_req, res, next) {
  res.set("Cache-Control", "public, max-age=0, s-maxage=10, stale-while-revalidate=60");
  next();
}

export async function loadSettings() {
  const doc = await Content.findOne({ key: "settings" }).lean();
  return mergeContent(defaultSettings, doc?.data);
}

export async function loadPage(key) {
  const doc = await Content.findOne({ key: `page:${key}` }).lean();
  return mergeContent(defaultPages[key], doc?.data);
}

const todayStart = () => {
  // Events are compared by calendar day in India time.
  const ist = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  return new Date(`${ist}T00:00:00.000Z`);
};

r.get(
  "/site",
  cachePublic,
  asyncH(async (_req, res) => {
    const [settings, pages] = await Promise.all([
      loadSettings(),
      Page.find({ published: true }).select("slug title -_id").lean(),
    ]);
    res.json({ settings, pages });
  })
);

r.get(
  "/pages/:key",
  cachePublic,
  asyncH(async (req, res) => {
    if (!pageKeys.includes(req.params.key)) throw httpError(404, "Page not found");
    res.json(await loadPage(req.params.key));
  })
);

r.get(
  "/events",
  cachePublic,
  asyncH(async (req, res) => {
    const limit = Math.min(Number(req.query.limit) || 500, 500);
    const today = todayStart();
    const all = await Event.find({ published: true }).sort({ startDate: -1 }).select("-body").lean();
    const isUpcoming = (e) => new Date(e.endDate || e.startDate) >= today;
    res.json({
      upcoming: all.filter(isUpcoming).reverse().slice(0, limit),
      past: all.filter((e) => !isUpcoming(e)).slice(0, limit),
    });
  })
);

r.get(
  "/events/:slug",
  cachePublic,
  asyncH(async (req, res) => {
    const ev = await Event.findOne({ slug: req.params.slug, published: true }).lean();
    if (!ev) throw httpError(404, "Event not found");
    res.json(ev);
  })
);

r.get(
  "/posts",
  cachePublic,
  asyncH(async (req, res) => {
    const limit = Math.min(Number(req.query.limit) || 12, 50);
    const page = Math.max(Number(req.query.page) || 1, 1);
    const filter = { published: true, publishedAt: { $lte: new Date() } };
    const [items, total] = await Promise.all([
      Post.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).select("-body").lean(),
      Post.countDocuments(filter),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  })
);

r.get(
  "/posts/:slug",
  cachePublic,
  asyncH(async (req, res) => {
    const post = await Post.findOne({ slug: req.params.slug, published: true, publishedAt: { $lte: new Date() } }).lean();
    if (!post) throw httpError(404, "Post not found");
    const related = await Post.find({ published: true, publishedAt: { $lte: new Date() }, _id: { $ne: post._id } })
      .sort({ publishedAt: -1 })
      .limit(3)
      .select("title slug coverImage publishedAt")
      .lean();
    res.json({ ...post, related });
  })
);

r.get(
  "/gallery",
  cachePublic,
  asyncH(async (_req, res) => {
    const items = await GalleryItem.find().sort({ order: 1, createdAt: -1 }).lean();
    const albums = [...new Set(items.map((i) => i.album).filter(Boolean))];
    res.json({ items, albums });
  })
);

r.get(
  "/custom-pages/:slug",
  cachePublic,
  asyncH(async (req, res) => {
    const page = await Page.findOne({ slug: req.params.slug, published: true }).lean();
    if (!page) throw httpError(404, "Page not found");
    res.json(page);
  })
);

const formLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });

r.post(
  "/enquiries",
  formLimiter,
  asyncH(async (req, res) => {
    const b = req.body || {};
    if (b.company) return res.json({ ok: true }); // honeypot
    const name = String(b.name || "").trim().slice(0, 200);
    const email = String(b.email || "").trim().slice(0, 200);
    const phone = String(b.phone || "").trim().slice(0, 40);
    const message = String(b.message || "").trim().slice(0, 5000);
    const errors = {};
    if (!name) errors.name = "Please enter your name.";
    if (!isEmail(email)) errors.email = "Please enter a valid email address.";
    if (phone && !/^[+\d][\d\s()-]{6,}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
    if (Object.keys(errors).length) return res.status(400).json({ error: "Please check the highlighted fields.", errors });
    await Enquiry.create({ name, email, phone, message });
    await forwardToWebhook("enquiry", { name, email, phone, message });
    res.json({ ok: true });
  })
);

r.post(
  "/subscribe",
  formLimiter,
  asyncH(async (req, res) => {
    const b = req.body || {};
    if (b.company) return res.json({ ok: true });
    const email = String(b.email || "").trim().toLowerCase().slice(0, 200);
    const errors = {};
    if (!isEmail(email)) errors.email = "Please enter a valid email address.";
    if (!b.consent) errors.consent = "Please tick the box to subscribe.";
    if (Object.keys(errors).length) return res.status(400).json({ error: "Please check the highlighted fields.", errors });
    await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    await forwardToWebhook("newsletter", { email });
    res.json({ ok: true });
  })
);

export default r;
