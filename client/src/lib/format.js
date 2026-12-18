const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const shortFmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export const formatDate = (d) => (d ? dayFmt.format(new Date(d)) : "");
export const formatShort = (d) => (d ? shortFmt.format(new Date(d)) : "");

export function formatRange(start, end) {
  if (!end || new Date(end).getTime() === new Date(start).getTime()) return formatDate(start);
  return `${formatDate(start)} – ${formatDate(end)}`;
}

export const isExternal = (href) => /^(https?:)?\/\//i.test(href || "") || /^(mailto|tel):/i.test(href || "");

export const telHref = (phone) => `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;

export const stripHtml = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
