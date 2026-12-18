// `npm run seed`            – inserts the starting content into an empty database.
// `npm run seed -- --force` – REPLACES events, posts, gallery and custom pages with the starting content.
import "./env.js";
import mongoose from "mongoose";
import { connectDB } from "./lib/db.js";
import { seedCollections } from "./lib/seed.js";
import { Content } from "./models/index.js";

await connectDB();
const force = process.argv.includes("--force");
await seedCollections({ force });
await Content.updateOne({ key: "__seeded" }, { $setOnInsert: { key: "__seeded", data: { at: new Date() } } }, { upsert: true });
console.log(force ? "Starting content restored." : "Seed complete (existing collections were left as they are).");
await mongoose.disconnect();
