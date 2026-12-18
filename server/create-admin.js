// `npm run create-admin -- you@example.com "a strong password"` – creates or resets an admin login.
import "./env.js";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./lib/db.js";
import { User } from "./models/index.js";

const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 8) {
  console.error('Usage: npm run create-admin -- email@example.com "password (8+ chars)"');
  process.exit(1);
}
await connectDB();
await User.updateOne(
  { email: email.toLowerCase() },
  { $set: { passwordHash: await bcrypt.hash(password, 12) }, $setOnInsert: { email: email.toLowerCase(), name: "Admin" } },
  { upsert: true }
);
console.log(`Admin ${email} is ready.`);
await mongoose.disconnect();
