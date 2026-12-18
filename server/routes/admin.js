import { Router } from "express";
import bcrypt from "bcryptjs";
import multer from "multer";
import { rateLimit } from "express-rate-limit";
import { handleUpload } from "@vercel/blob/client";
import { pageSchemas, settingsSchema } from "../../shared/content.js";
import { Content, Enquiry, Event, GalleryItem, Media, Page, Post, Subscriber, User } from "../models/index.js";
import { asyncH, cleanBySchema, cleanHtml, httpError, isEmail, safeUrl, uniqueSlug } from "../lib/util.js";
import { clearSession, requireAuth, setSession } from "../lib/auth.js";
import { removeStored, saveLocal, storageMode } from "../lib/storage.js";
import { loadPage, loadSettings } from "./public.js";

const r = Router();

/* --------------------------------------------------------------------------- auth */

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });

r.post(
  "/auth/login",
  loginLimiter,
  asyncH(async (req, res) => {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!email || !password) throw httpError(400, "Enter your email and password.");

    // First run: create the admin from ADMIN_EMAIL / ADMIN_PASSWORD when no admin exists yet.
    if ((await User.estimatedDocumentCount()) === 0) {
      const envEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
      const envPass = process.env.ADMIN_PASSWORD || "";
      if (!envEmail || envPass.length < 8) {
        throw httpError(503, "No admin account exists yet. Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in the environment variables, then log in with them.");
      }
      await User.updateOne(
        { email: envEmail },
        { $setOnInsert: { email: envEmail, name: "Admin", passwordHash: await bcrypt.hash(envPass, 12) } },
        { upsert: true }
      );
    }

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw httpError(401, "Wrong email or password.");
    setSession(res, user);
    res.json({ email: user.email, name: user.name });
  })
);

r.post("/auth/logout", (_req, res) => {
  clearSession(res);
  res.json({ ok: true });
});

r.get("/auth/me", requireAuth, (req, res) => res.json({ email: req.user.email }));

/* Everything below requires a logged-in admin. */
const a = Router();
a.use(requireAuth);
a.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
r.use("/admin", a);

a.post(
  "/account/password",
  asyncH(async (req, res) => {
    const { current, next: nextPw } = req.body || {};
    const user = await User.findById(req.user.sub);
    if (!user || !(await bcrypt.compare(String(current || ""), user.passwordHash))) throw httpError(400, "Your current password is wrong.");
    if (String(nextPw || "").length < 8) throw httpError(400, "The new password must have at least 8 characters.");
    user.passwordHash = await bcrypt.hash(String(nextPw), 12);
    await user.save();
    res.json({ ok: true });
  })
);

a.get("/users", asyncH(async (_req, res) => res.json(await User.find().select("email name createdAt").sort({ createdAt: 1 }).lean())));

a.post(
  "/users",
  asyncH(async (req, res) => {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!isEmail(email)) throw httpError(400, "Enter a valid email.");
    if (password.length < 8) throw httpError(400, "The password must have at least 8 characters.");
    if (await User.exists({ email })) throw httpError(400, "That email already has an account.");
    const u = await User.create({ email, name: String(req.body?.name || "").slice(0, 100), passwordHash: await bcrypt.hash(password, 12) });
    res.json({ _id: u._id, email: u.email, name: u.name });
  })
);

a.delete(
  "/users/:id",
  asyncH(async (req, res) => {
    if (req.params.id === req.user.sub) throw httpError(400, "You can’t delete your own account.");
    await User.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  })
);

/* --------------------------------------------------------------------------- dashboard */

a.get(
  "/stats",
  asyncH(async (_req, res) => {
    const [events, posts, gallery, media, enquiries, unread, subscribers, pages] = await Promise.all([
      Event.countDocuments(),
      Post.countDocuments(),
      GalleryItem.countDocuments(),
      Media.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ read: false }),
      Subscriber.countDocuments(),
      Page.countDocuments(),
    ]);
    res.json({ events, posts, gallery, media, enquiries, unread, subscribers, pages, storage: storageMode() });
  })
);

/* --------------------------------------------------------------------------- settings + fixed pages */

a.get("/settings", asyncH(async (_req, res) => res.json(await loadSettings())));

a.put(
  "/settings",
  asyncH(async (req, res) => {
    const data = {};
    for (const s of settingsSchema) data[s.key] = cleanBySchema(s.fields, req.body?.[s.key]);
    await Content.updateOne({ key: "settings" }, { $set: { data } }, { upsert: true });
    res.json(await loadSettings());
  })
);

a.get(
  "/pages/:key",
  asyncH(async (req, res) => {
    if (!pageSchemas[req.params.key]) throw httpError(404, "Unknown page");
    res.json(await loadPage(req.params.key));
  })
);

a.put(
  "/pages/:key",
  asyncH(async (req, res) => {
    const schema = pageSchemas[req.params.key];
    if (!schema) throw httpError(404, "Unknown page");
    const data = {};
    for (const s of schema.sections) data[s.key] = cleanBySchema(s.fields, req.body?.[s.key]);
    await Content.updateOne({ key: `page:${req.params.key}` }, { $set: { data } }, { upsert: true });
    res.json(await loadPage(req.params.key));
  })
);

/* --------------------------------------------------------------------------- CRUD collections */

const str = (v, max = 500) => String(v ?? "").trim().slice(0, max);
const bool = (v) => v === true || v === "true";
const date = (v) => (v ? new Date(v) : undefined);

const collections = {
  events: {
    Model: Event,
    sort: { startDate: -1 },
    clean: (b) => ({
      title: str(b.title, 300),
      startDate: date(b.startDate),
      endDate: b.endDate ? date(b.endDate) : null,
      time: str(b.time, 100),
      location: str(b.location, 300),
      summary: str(b.summary, 2000),
      highlights: (Array.isArray(b.highlights) ? b.highlights : []).map((h) => str(h, 1000)).filter(Boolean),
      body: cleanHtml(b.body),
      coverImage: safeUrl(b.coverImage),
      images: (Array.isArray(b.images) ? b.images : []).map((i) => ({ url: safeUrl(i?.url), caption: str(i?.caption, 300) })).filter((i) => i.url),
      published: bool(b.published),
    }),
    validate: (d) => {
      if (!d.title) throw httpError(400, "The event needs a title.");
      if (!d.startDate || isNaN(d.startDate)) throw httpError(400, "The event needs a start date.");
    },
  },
  posts: {
    Model: Post,
    sort: { publishedAt: -1 },
    clean: (b) => ({
      title: str(b.title, 300),
      excerpt: str(b.excerpt, 1000),
      body: cleanHtml(b.body),
      coverImage: safeUrl(b.coverImage),
      author: str(b.author, 200) || "Pallavi Social Health Care Society",
      publishedAt: date(b.publishedAt) || new Date(),
      published: bool(b.published),
      seoTitle: str(b.seoTitle, 300),
      seoDescription: str(b.seoDescription, 500),
    }),
    validate: (d) => {
      if (!d.title) throw httpError(400, "The post needs a title.");
    },
  },
  "custom-pages": {
    Model: Page,
    sort: { title: 1 },
    reserved: ["admin", "api", "about-us", "latest-events", "gallery", "blogs", "post", "contact-us", "uploads", "images", "media"],
    clean: (b) => ({
      title: str(b.title, 300),
      heroImage: safeUrl(b.heroImage),
      body: cleanHtml(b.body),
      published: bool(b.published),
      seoDescription: str(b.seoDescription, 500),
    }),
    validate: (d) => {
      if (!d.title) throw httpError(400, "The page needs a title.");
    },
  },
};

for (const [name, c] of Object.entries(collections)) {
  const { Model } = c;

  async function slugFor(body, fallbackTitle, id) {
    let wanted = str(body.slug, 100) || fallbackTitle;
    if (c.reserved?.includes(wanted)) wanted = `${wanted}-page`;
    return uniqueSlug(Model, wanted, id);
  }

  a.get(`/${name}`, asyncH(async (_req, res) => res.json(await Model.find().sort(c.sort).select("-body").lean())));

  a.get(
    `/${name}/:id`,
    asyncH(async (req, res) => {
      const doc = await Model.findById(req.params.id).lean();
      if (!doc) throw httpError(404, "Not found");
      res.json(doc);
    })
  );

  a.post(
    `/${name}`,
    asyncH(async (req, res) => {
      const data = c.clean(req.body || {});
      c.validate(data);
      data.slug = await slugFor(req.body || {}, data.title);
      res.json(await Model.create(data));
    })
  );

  a.put(
    `/${name}/:id`,
    asyncH(async (req, res) => {
      const data = c.clean(req.body || {});
      c.validate(data);
      data.slug = await slugFor(req.body || {}, data.title, req.params.id);
      const doc = await Model.findByIdAndUpdate(req.params.id, data, { returnDocument: "after", runValidators: true });
      if (!doc) throw httpError(404, "Not found");
      res.json(doc);
    })
  );

  a.delete(
    `/${name}/:id`,
    asyncH(async (req, res) => {
      await Model.deleteOne({ _id: req.params.id });
      res.json({ ok: true });
    })
  );
}

/* --------------------------------------------------------------------------- gallery */

a.get("/gallery", asyncH(async (_req, res) => res.json(await GalleryItem.find().sort({ order: 1, createdAt: -1 }).lean())));

/** Adds one or many photos: body = { items: [{ url, caption, album }] }. New photos go first. */
a.post(
  "/gallery",
  asyncH(async (req, res) => {
    const items = (Array.isArray(req.body?.items) ? req.body.items : [])
      .map((i) => ({ url: safeUrl(i?.url), caption: str(i?.caption, 300), album: str(i?.album, 120) }))
      .filter((i) => i.url);
    if (!items.length) throw httpError(400, "No photos to add.");
    const first = await GalleryItem.findOne().sort({ order: 1 }).select("order").lean();
    const start = (first?.order ?? 0) - items.length;
    const docs = await GalleryItem.insertMany(items.map((i, n) => ({ ...i, order: start + n })));
    res.json(docs);
  })
);

a.put(
  "/gallery/reorder",
  asyncH(async (req, res) => {
    const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
    await GalleryItem.bulkWrite(ids.map((id, order) => ({ updateOne: { filter: { _id: id }, update: { order } } })));
    res.json({ ok: true });
  })
);

a.put(
  "/gallery/:id",
  asyncH(async (req, res) => {
    const doc = await GalleryItem.findByIdAndUpdate(
      req.params.id,
      { caption: str(req.body?.caption, 300), album: str(req.body?.album, 120) },
      { returnDocument: "after" }
    );
    if (!doc) throw httpError(404, "Not found");
    res.json(doc);
  })
);

a.delete(
  "/gallery/:id",
  asyncH(async (req, res) => {
    await GalleryItem.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  })
);

/* --------------------------------------------------------------------------- media + uploads */

a.get("/upload/config", (_req, res) => res.json({ mode: storageMode() }));

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "image/avif"];
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];
const DOC_TYPES = ["application/pdf"];
const ALLOWED = [...IMAGE_TYPES, ...VIDEO_TYPES, ...DOC_TYPES];

/** Vercel Blob client uploads: the browser uploads straight to Blob storage (no 4.5 MB function limit). */
a.post(
  "/upload/blob",
  asyncH(async (req, res) => {
    if (storageMode() !== "blob") throw httpError(400, "Blob storage is not configured.");
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ALLOWED,
        maximumSizeInBytes: 200 * 1024 * 1024,
        addRandomSuffix: true,
      }),
    });
    res.json(json);
  })
);

const localUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(ALLOWED.includes(file.mimetype) ? null : httpError(400, `Unsupported file type: ${file.mimetype}`), true),
});

/** Local development fallback: saves to ./uploads and records it in the media library. */
a.post(
  "/upload/local",
  localUpload.single("file"),
  asyncH(async (req, res) => {
    if (storageMode() !== "local") throw httpError(400, "Use Blob uploads in this environment.");
    if (!req.file) throw httpError(400, "No file received.");
    const saved = await saveLocal(req.file);
    const media = await Media.create({
      ...saved,
      filename: req.file.originalname,
      contentType: req.file.mimetype,
      size: req.file.size,
      storage: "local",
    });
    res.json(media);
  })
);

a.get(
  "/media",
  asyncH(async (req, res) => {
    const filter = req.query.type === "image" ? { contentType: /^image\// } : req.query.type === "video" ? { contentType: /^video\// } : {};
    res.json(await Media.find(filter).sort({ createdAt: -1 }).limit(1000).lean());
  })
);

/** Records a file that the browser uploaded directly to Blob storage. */
a.post(
  "/media",
  asyncH(async (req, res) => {
    const b = req.body || {};
    const url = safeUrl(b.url);
    if (!/^https:\/\/[a-z0-9.-]+\.blob\.vercel-storage\.com\//i.test(url)) throw httpError(400, "Only Blob storage URLs can be recorded.");
    const media = await Media.create({
      url,
      pathname: str(b.pathname, 500),
      filename: str(b.filename, 300),
      contentType: str(b.contentType, 100),
      size: Number(b.size) || 0,
      storage: "blob",
    });
    res.json(media);
  })
);

a.delete(
  "/media/:id",
  asyncH(async (req, res) => {
    const media = await Media.findById(req.params.id);
    if (!media) throw httpError(404, "Not found");
    await removeStored(media);
    await media.deleteOne();
    res.json({ ok: true });
  })
);

/* --------------------------------------------------------------------------- inbox */

a.get("/enquiries", asyncH(async (_req, res) => res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(1000).lean())));

a.put(
  "/enquiries/:id",
  asyncH(async (req, res) => {
    res.json(await Enquiry.findByIdAndUpdate(req.params.id, { read: bool(req.body?.read) }, { returnDocument: "after" }));
  })
);

a.delete(
  "/enquiries/:id",
  asyncH(async (req, res) => {
    await Enquiry.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  })
);

a.get("/subscribers", asyncH(async (_req, res) => res.json(await Subscriber.find().sort({ createdAt: -1 }).lean())));

a.get(
  "/subscribers.csv",
  asyncH(async (_req, res) => {
    const subs = await Subscriber.find().sort({ createdAt: -1 }).lean();
    res.type("text/csv").attachment("subscribers.csv");
    res.send(["email,subscribed_at", ...subs.map((s) => `${s.email},${s.createdAt.toISOString()}`)].join("\n"));
  })
);

a.delete(
  "/subscribers/:id",
  asyncH(async (req, res) => {
    await Subscriber.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  })
);

export default r;
