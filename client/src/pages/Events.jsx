import { Link } from "react-router";
import { useApi } from "../lib/api.js";
import { formatRange } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";
import { CalendarIcon, PinIcon } from "../components/Icons.jsx";

export function EventCard({ event, upcoming }) {
  return (
    <Link to={`/latest-events/${event.slug}`} className="group flex h-full flex-col overflow-hidden bg-white shadow-[0_2px_14px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.15)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-lavender">
        {event.coverImage || event.images?.[0]?.url ? (
          <img src={event.coverImage || event.images[0].url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        ) : null}
        {upcoming ? <span className="absolute left-3 top-3 bg-green-ink px-2 py-1 text-[11px] font-semibold uppercase text-white">Upcoming</span> : null}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-blue-ink"><CalendarIcon className="h-3.5 w-3.5" />{formatRange(event.startDate, event.endDate)}</p>
        <h3 className="mt-2 text-base font-semibold leading-snug text-ink group-hover:text-green-ink">{event.title}</h3>
        {event.location ? <p className="mt-1 flex items-start gap-1.5 text-xs text-muted"><PinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />{event.location}</p> : null}
        {event.summary ? <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/80">{event.summary}</p> : null}
        <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wide text-green-ink">View details & photos →</span>
      </div>
    </Link>
  );
}

function EventGrid({ list, upcoming }) {
  return (
    <ul className="mt-8 flex flex-wrap justify-center gap-6">
      {list.map((e) => <li key={e._id} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"><EventCard event={e} upcoming={upcoming} /></li>)}
    </ul>
  );
}

export default function Events() {
  const page = useApi("/pages/events");
  const events = useApi("/events");
  const c = page.data;
  if (page.error && !c) return <LoadError error={page.error} />;
  if (!c) return <PageSkeleton />;
  const { upcoming = [], past = [] } = events.data || {};

  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image || c.hero.image} />
      <PageHero title={c.hero.title} subtitle={c.hero.subtitle} image={c.hero.image} />

      <section aria-labelledby="upcoming-heading" className="mx-auto max-w-site px-4 py-14 sm:px-6">
        <h2 id="upcoming-heading" className="text-center text-3xl font-bold uppercase">{c.listing.upcomingHeading}</h2>
        {events.loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-80" />)}</div>
        ) : upcoming.length ? (
          <EventGrid list={upcoming} upcoming />
        ) : (
          <p className="mx-auto mt-6 max-w-xl text-center text-sm text-muted">{c.listing.emptyText}</p>
        )}
      </section>

      {past.length ? (
        <section aria-labelledby="past-heading" className="bg-lavender px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-site">
            <h2 id="past-heading" className="text-center text-3xl font-bold uppercase">{c.listing.pastHeading}</h2>
            <EventGrid list={past} />
          </div>
        </section>
      ) : null}

      {c.programs.items.map((p, i) => (
        <section key={p.heading} className={`mx-auto grid max-w-site gap-10 px-4 py-14 sm:px-6 ${p.images.length ? "md:grid-cols-2 md:items-center" : ""}`}>
          <div className={p.images.length && i % 2 ? "md:order-2" : ""}>
            <h2 className="dot-heading text-2xl font-bold uppercase sm:text-3xl">{p.heading}</h2>
            {p.intro ? <p className="mt-4 text-sm leading-relaxed">{p.intro}</p> : null}
            {p.bullets.length ? (
              <>
                {p.listHeading ? <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-green-ink">{p.listHeading}</h3> : null}
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </>
            ) : null}
          </div>
          {p.images.length ? (
            <div className={`grid gap-3 ${p.images.length > 1 ? "grid-cols-2" : ""}`}>
              {p.images.map((img, j) => (
                <img key={img.image + j} src={img.image} alt={img.alt || ""} loading="lazy" className={`w-full object-cover ${p.images.length === 3 && j === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`} />
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </>
  );
}
