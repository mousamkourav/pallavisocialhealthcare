/** Turns a YouTube/Vimeo link into an embed URL, or returns null for a direct video file. */
export function embedUrl(url) {
  const u = String(url || "");
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = u.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

export function Video({ src, poster, className = "", title = "Video" }) {
  if (!src) return poster ? <img src={poster} alt="" className={className} loading="lazy" /> : null;
  const embed = embedUrl(src);
  if (embed) {
    return <iframe src={embed} title={title} className={`aspect-video w-full ${className}`} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />;
  }
  return (
    <video className={`aspect-video w-full bg-black object-cover ${className}`} src={src} poster={poster || undefined} controls preload="none" playsInline>
      Your browser does not support embedded video.
    </video>
  );
}
