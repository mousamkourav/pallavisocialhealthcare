import { useCallback, useEffect } from "react";
import { ArrowLeft, ArrowRight, CloseIcon } from "./Icons.jsx";

/** Full-screen photo viewer with keyboard and swipe-free button navigation. */
export function Lightbox({ items, index, onClose, onIndex }) {
  const n = items.length;
  const go = useCallback((d) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const item = items[index];
  if (!item) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img src={item.url} alt={item.caption || ""} className="max-h-[80vh] w-auto max-w-full object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white/90">
          {item.caption ? <span>{item.caption} · </span> : null}
          {index + 1} / {n}
        </figcaption>
      </figure>
      <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close">
        <CloseIcon className="h-6 w-6" />
      </button>
      {n > 1 ? (
        <>
          <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6" aria-label="Previous photo">
            <ArrowLeft className="h-7 w-7" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6" aria-label="Next photo">
            <ArrowRight className="h-7 w-7" />
          </button>
        </>
      ) : null}
    </div>
  );
}
