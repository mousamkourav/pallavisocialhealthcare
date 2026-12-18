import { upload as blobUpload } from "@vercel/blob/client";
import { api } from "../lib/api.js";

let modePromise;
const getMode = () => (modePromise ||= api("/admin/upload/config").then((r) => r.mode));

/** Phone photos are often 4–10 MB; shrink big JPEG/WebP photos to max 2400 px before uploading. */
async function shrinkImage(file) {
  if (!/^image\/(jpeg|webp)$/.test(file.type) || file.size < 900 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((res) => canvas.toBlob(res, file.type, 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, file.type === "image/webp" ? ".webp" : ".jpg"), { type: file.type });
  } catch {
    return file;
  }
}

/** Uploads one file and returns its media-library record ({ url, ... }). */
export async function uploadFile(file, onProgress) {
  const f = await shrinkImage(file);
  const mode = await getMode();
  if (mode === "blob") {
    const safe = f.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
    const blob = await blobUpload(`uploads/${safe}`, f, {
      access: "public",
      handleUploadUrl: "/api/admin/upload/blob",
      contentType: f.type,
      multipart: f.size > 20 * 1024 * 1024,
      onUploadProgress: onProgress ? (e) => onProgress(e.percentage) : undefined,
    });
    return api("/admin/media", { method: "POST", body: { url: blob.url, pathname: blob.pathname, filename: file.name, contentType: f.type, size: f.size } });
  }
  const fd = new FormData();
  fd.append("file", f);
  return api("/admin/upload/local", { method: "POST", body: fd });
}

/** Uploads several files one after another, reporting progress as (done, total). */
export async function uploadMany(files, onStep) {
  const out = [];
  let i = 0;
  for (const file of files) {
    onStep?.(i, files.length, file.name);
    out.push(await uploadFile(file));
    i++;
  }
  onStep?.(files.length, files.length);
  return out;
}
