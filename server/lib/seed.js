import { connectDB } from "./db.js";
import { Content, Event, GalleryItem, Page, Post } from "../models/index.js";
import { seedEvents, seedGallery, seedPages, seedPosts } from "../seedData.js";

let done = false;

/**
 * Inserts the migrated starting content the first time the API sees an empty database.
 * The `__seeded` marker is created atomically, so concurrent cold starts seed only once.
 */
export async function ensureSeeded() {
  if (done) return;
  await connectDB();
  const r = await Content.updateOne({ key: "__seeded" }, { $setOnInsert: { key: "__seeded", data: { at: new Date() } } }, { upsert: true });
  if (r.upsertedCount === 1) await seedCollections();
  done = true;
}

export async function seedCollections({ force = false } = {}) {
  const tasks = [
    [Event, seedEvents.map((e) => ({ ...e, images: e.images.map((i) => (typeof i === "string" ? { url: i, caption: "" } : i)) }))],
    [Post, seedPosts.map((p) => ({ ...p, body: p.body.trim() }))],
    [GalleryItem, seedGallery],
    [Page, seedPages],
  ];
  for (const [Model, docs] of tasks) {
    if (force || (await Model.estimatedDocumentCount()) === 0) {
      if (force) await Model.deleteMany({});
      await Model.insertMany(docs);
    }
  }
}
