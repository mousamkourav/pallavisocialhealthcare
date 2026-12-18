import { useSite } from "../lib/site.jsx";

/** React 19 hoists <title>/<meta> into <head>. */
export function Seo({ title, description, image, noindex }) {
  const { settings } = useSite();
  const b = settings.brand;
  const fullTitle = title ? `${title} | ${b.siteName}` : b.seoTitle;
  const desc = description || b.seoDescription;
  const img = image || b.ogImage;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {img ? <meta property="og:image" content={img} /> : null}
      {noindex ? <meta name="robots" content="noindex" /> : null}
    </>
  );
}
