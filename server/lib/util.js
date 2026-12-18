import sanitizeHtml from "sanitize-html";

export function slugify(input) {
  return String(input || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "item";
}

/** Makes `base` unique within `Model` (ignoring the document being edited). */
export async function uniqueSlug(Model, base, excludeId) {
  const root = slugify(base);
  let slug = root;
  for (let i = 2; ; i++) {
    const clash = await Model.findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) }).select("_id").lean();
    if (!clash) return slug;
    slug = `${root}-${i}`;
  }
}

/** Rich text from the CMS editor: keep formatting, links, images and YouTube embeds; drop scripts. */
export function cleanHtml(html) {
  return sanitizeHtml(String(html || ""), {
    allowedTags: [
      "p", "br", "hr", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li",
      "blockquote", "img", "figure", "figcaption", "iframe", "span", "code", "pre",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen", "frameborder", "title"],
      "*": ["style"],
    },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com", "www.google.com"],
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (tag, attribs) => ({
        tagName: "a",
        attribs: attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs,
      }),
    },
  });
}

export function safeUrl(u) {
  const s = String(u ?? "").trim().slice(0, 2000);
  if (!s) return "";
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(s)) return s;
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return ""; // javascript:, data:, etc.
  return s;
}

/**
 * Validates CMS JSON against a section schema from shared/content.js: unknown keys are dropped,
 * rich text is sanitised, URLs are checked and select values must be one of the options.
 */
export function cleanBySchema(fields, value) {
  const out = {};
  const v = value && typeof value === "object" ? value : {};
  for (const f of fields) {
    const x = v[f.name];
    switch (f.type) {
      case "richtext":
        out[f.name] = cleanHtml(x);
        break;
      case "url":
      case "image":
      case "video":
        out[f.name] = safeUrl(x);
        break;
      case "select":
        out[f.name] = f.options.includes(String(x)) ? String(x) : f.options[0];
        break;
      case "strings":
        out[f.name] = (Array.isArray(x) ? x : []).map((s) => String(s ?? "").slice(0, 2000)).filter((s) => s.trim());
        break;
      case "list":
        out[f.name] = (Array.isArray(x) ? x : []).slice(0, 500).map((item) => cleanBySchema(f.fields, item));
        break;
      default:
        out[f.name] = String(x ?? "").slice(0, 10000);
    }
  }
  return out;
}

export const asyncH = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

export function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || ""));
}
