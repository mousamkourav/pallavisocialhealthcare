/** Renders rich text saved from the CMS. The API sanitises it on save. */
export function RichText({ html, className = "" }) {
  if (!html) return null;
  return <div className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Plain text with line breaks kept (textarea fields). */
export function Paragraphs({ text, className = "", pClassName = "" }) {
  const parts = String(text || "").split(/\n{2,}/).filter((p) => p.trim());
  return (
    <div className={className}>
      {parts.map((p, i) => (
        <p key={i} className={pClassName}>
          {p.split("\n").map((line, j, arr) => (
            <span key={j}>
              {line}
              {j < arr.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
