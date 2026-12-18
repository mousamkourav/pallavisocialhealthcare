import fs from "node:fs/promises";
import path from "node:path";
import { del } from "@vercel/blob";

export const UPLOAD_DIR = path.resolve(process.cwd(), "uploads");

export function storageMode() {
  return process.env.BLOB_READ_WRITE_TOKEN ? "blob" : "local";
}

export async function saveLocal(file) {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const safe = file.originalname.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+/, "");
  const name = `${Date.now().toString(36)}-${safe}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), file.buffer);
  return { url: `/uploads/${name}`, pathname: name };
}

export async function removeStored(media) {
  try {
    if (media.storage === "blob" && process.env.BLOB_READ_WRITE_TOKEN) await del(media.url);
    else if (media.storage === "local" && media.pathname) await fs.unlink(path.join(UPLOAD_DIR, path.basename(media.pathname)));
  } catch (err) {
    console.warn("Could not delete stored file", media.url, err.message);
  }
}
