import { useState } from "react";
import { Link, useParams } from "react-router";
import { useApi } from "../lib/api.js";
import { formatRange, stripHtml } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { RichText } from "../components/RichText.jsx";
import { Lightbox } from "../components/Lightbox.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";
import { CalendarIcon, ClockIcon, PinIcon } from "../components/Icons.jsx";

export function PhotoGrid({ items }) {
  const [open, setOpen] = useState(-1);
  if (!items.length) return null;
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((img, i) => (
          <li key={img.url + i}>
            <button type="button" onClick={() => setOpen(i)} className="group block aspect-square w-full overflow-hidden bg-lavender" aria-label={`Open photo ${i + 1}${img.caption ? `: ${img.caption}` : ""}`}>
              <img src={img.url} alt={img.caption || ""} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]" />
            </button>
          </li>
        ))}
      </ul>
      {open >= 0 ? <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(-1)} /> : null}
    </>
  );
}

export default function EventDetail() {
  const { slug } = useParams();
  const { data: e, error } = useApi(`/events/${encodeURIComponent(slug)}`);
  if (error) return <LoadError error={error} />;
  if (!e) return <PageSkeleton />;
  const cover = e.coverImage || e.images[0]?.url;
  return (
    <article>
      <Seo title={e.title} description={e.summary || stripHtml(e.body).slice(0, 160)} image={cover} />
      <header className="relative isolate overflow-hidden bg-ink">
        {cover ? <img src={cover} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40 blur-[2px]" /> : null}
        <div className="mx-auto max-w-site px-4 py-14 text-white sm:px-6 sm:py-20">
          <Link to="/latest-events" className="text-xs font-semibold uppercase tracking-wide text-[#b8f5a0] hover:text-white">← All events</Link>
          <span className="mt-4 mb-3 block h-3 w-14 bg-brand-green" aria-hidden="true" />
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{e.title}</h1>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li className="flex items-center gap-2"><CalendarIcon className="h-4 w-4" />{formatRange(e.startDate, e.endDate)}</li>
            {e.time ? <li className="flex items-center gap-2"><ClockIcon className="h-4 w-4" />{e.time}</li> : null}
            {e.location ? <li className="flex items-center gap-2"><PinIcon className="h-4 w-4" />{e.location}</li> : null}
          </ul>
        </div>
      </header>

      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          {e.summary ? <p className="text-base leading-relaxed">{e.summary}</p> : null}
          {e.highlights.length ? (
            <>
              <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-green-ink">Key initiatives</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </>
          ) : null}
          <RichText html={e.body} className="mt-8" />
        </div>
        {cover ? <img src={cover} alt="" className="w-full self-start object-cover shadow-[0_2px_14px_rgba(0,0,0,0.1)]" /> : null}
      </div>

      {e.images.length ? (
        <section aria-labelledby="event-photos" className="mx-auto max-w-site px-4 pb-16 sm:px-6">
          <h2 id="event-photos" className="dot-heading mb-6 text-2xl font-bold uppercase">Photos</h2>
          <PhotoGrid items={e.images} />
        </section>
      ) : null}
    </article>
  );
}
