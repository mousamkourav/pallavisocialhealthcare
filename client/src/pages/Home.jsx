import { Link } from "react-router";
import { useApi } from "../lib/api.js";
import { Seo } from "../components/Seo.jsx";
import { SmartLink } from "../components/SmartLink.jsx";
import { Video } from "../components/Media.jsx";
import { programIcons } from "../components/Icons.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";
import { PostCard } from "./Blogs.jsx";
import { EventCard } from "./Events.jsx";

const accents = {
  green: { bar: "bg-brand-green", tile: "bg-green-ink" },
  blue: { bar: "bg-brand-blue", tile: "bg-blue-ink" },
  navy: { bar: "bg-navy", tile: "bg-navy" },
};

function OutlineButton({ href, children }) {
  if (!children) return null;
  return (
    <SmartLink href={href} className="mt-5 inline-block border border-white px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-ink">
      {children}
    </SmartLink>
  );
}

const BlockHeading = ({ children }) => <h2 className="max-w-[9rem] text-sm font-bold uppercase leading-tight">{children}</h2>;

function Photo({ src, alt, className = "" }) {
  return <div className={`relative ${className}`}>{src ? <img src={src} alt={alt || ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /> : null}</div>;
}

function HomeHero({ hero }) {
  return (
    <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-ink sm:min-h-[520px]">
      {hero.image ? <img src={hero.image} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" /> : null}
      {hero.video ? (
        <video className="absolute inset-0 -z-10 hidden h-full w-full object-cover motion-safe:block" src={hero.video} poster={hero.image || undefined} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
      ) : null}
      <div className="absolute inset-0 -z-10 bg-[#1b1240]/60" aria-hidden="true" />
      <div className="w-full px-6 py-16 text-center sm:w-[56%] sm:px-10 lg:w-[46%]">
        <span className="mx-auto mb-4 block h-3 w-16 bg-brand-green" aria-hidden="true" />
        <h1 className="text-3xl font-bold uppercase leading-tight text-brand-green sm:text-[44px]">
          {hero.titleLine1}
          <br />
          {hero.titleLine2}
        </h1>
        {hero.tagline ? <p className="mt-4 text-sm font-semibold text-white">{hero.tagline}</p> : null}
        {hero.body ? <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-white/95 sm:text-[13px]">{hero.body}</p> : null}
      </div>
    </section>
  );
}

function Mosaic({ c }) {
  const { whoWeAre, partner, mission, help, vision, photos } = c;
  return (
    <section aria-label="About our work" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[40fr_23fr_37fr] lg:[grid-template-areas:'who_p1_partner'_'p2_help_help'_'p2_vision_p3']">
      <div className="flex items-center bg-black px-8 py-12 text-white lg:[grid-area:who] lg:justify-end lg:pr-[16%]">
        <div className="max-w-xs">
          <BlockHeading>{whoWeAre.heading}</BlockHeading>
          <p className="mt-3 text-[13px] leading-relaxed">{whoWeAre.body}</p>
          <OutlineButton href={whoWeAre.buttonHref}>{whoWeAre.buttonLabel}</OutlineButton>
        </div>
      </div>

      <Photo src={photos.photo1} alt={photos.photo1Alt} className="min-h-[260px] lg:[grid-area:p1]" />

      <div className="flex items-center bg-navy px-8 py-12 text-white md:col-span-2 lg:col-span-1 lg:[grid-area:partner] lg:pl-[14%]">
        <div className="max-w-sm">
          <BlockHeading>{partner.heading}</BlockHeading>
          {partner.intro ? <p className="mt-3 text-[13px] font-semibold leading-relaxed">{partner.intro}</p> : null}
          <p className="mt-2 text-[13px] leading-relaxed">{partner.body}</p>
          <OutlineButton href={partner.buttonHref}>{partner.buttonLabel}</OutlineButton>
        </div>
      </div>

      <div className="relative md:col-span-2 lg:col-span-1 lg:[grid-area:p2]">
        <Photo src={photos.photo2} alt={photos.photo2Alt} className="min-h-[300px] lg:absolute lg:inset-0" />
        <div className="relative flex items-center bg-blue-ink px-8 py-12 text-white lg:absolute lg:bottom-0 lg:right-0 lg:h-1/2 lg:w-[55%] lg:py-6 lg:pl-[12%]">
          <div className="max-w-xs">
            <BlockHeading>{mission.heading}</BlockHeading>
            <p className="mt-3 text-[13px] leading-relaxed">{mission.body}</p>
            <OutlineButton href={mission.buttonHref}>{mission.buttonLabel}</OutlineButton>
          </div>
        </div>
      </div>

      <div className="flex items-center bg-green-ink px-8 py-12 text-white md:col-span-2 lg:[grid-area:help] lg:min-h-[260px] lg:pl-[22%]">
        <div>
          <h2 className="max-w-xs text-3xl font-extrabold uppercase leading-none sm:text-[40px]">{help.heading}</h2>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-[13px] leading-relaxed">
            {help.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </div>

      <div className="flex items-center bg-black px-8 py-12 text-white lg:[grid-area:vision] lg:min-h-[260px] lg:pl-[18%]">
        <div className="max-w-[14rem]">
          <BlockHeading>{vision.heading}</BlockHeading>
          <p className="mt-3 text-[13px] leading-relaxed">{vision.body}</p>
          <OutlineButton href={vision.buttonHref}>{vision.buttonLabel}</OutlineButton>
        </div>
      </div>

      <Photo src={photos.photo3} alt={photos.photo3Alt} className="min-h-[260px] lg:[grid-area:p3]" />
    </section>
  );
}

function LatestPosts({ cfg }) {
  const { data } = useApi(`/posts?limit=${cfg.count || 3}`);
  if (!data?.items?.length) return null;
  return (
    <section aria-labelledby="blogs-heading" className="px-4 py-14">
      <h2 id="blogs-heading" className="text-center text-2xl font-bold uppercase sm:text-[28px]">{cfg.heading}</h2>
      <ul className="mx-auto mt-8 grid max-w-[52rem] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((p) => <li key={p._id}><PostCard post={p} compact /></li>)}
      </ul>
      {cfg.buttonLabel ? (
        <p className="mt-8 text-center">
          <Link to="/blogs" className="inline-block border-2 border-ink px-5 py-2 text-sm font-semibold hover:bg-ink hover:text-white">{cfg.buttonLabel}</Link>
        </p>
      ) : null}
    </section>
  );
}

function LatestEvents({ cfg }) {
  const { data } = useApi("/events?limit=3");
  if (cfg.show !== "yes" || !data) return null;
  const list = [...data.upcoming, ...data.past].slice(0, 3);
  if (!list.length) return null;
  return (
    <section aria-labelledby="home-events-heading" className="bg-lavender px-4 py-14">
      <h2 id="home-events-heading" className="text-center text-2xl font-bold uppercase sm:text-[28px]">{cfg.heading}</h2>
      <ul className="mx-auto mt-8 grid max-w-site gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => <li key={e._id}><EventCard event={e} /></li>)}
      </ul>
    </section>
  );
}

export default function Home() {
  const { data: c, error } = useApi("/pages/home");
  if (error && !c) return <LoadError error={error} />;
  if (!c) return <PageSkeleton />;
  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image} />
      <HomeHero hero={c.hero} />

      <section aria-label="Our impact" className="bg-white px-4 py-10 sm:py-14">
        <dl className="mx-auto grid max-w-wide grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:px-16">
          {c.stats.items.map((s) => (
            <div key={s.label + s.value} className="flex flex-col items-start justify-self-center">
              <dt className="order-2 mt-1 max-w-[11rem] text-xs font-semibold leading-snug text-ink">{s.label}</dt>
              <dd className="order-1 text-4xl font-bold text-green-ink sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Mosaic c={c} />

      {c.feature.video || c.feature.poster ? (
        <section aria-labelledby="feature-heading" className="px-4 pt-14 text-center">
          <h2 id="feature-heading" className="text-3xl font-bold uppercase leading-tight sm:text-4xl">
            {c.feature.titleLine1}
            <br />
            <span className="text-green-ink">{c.feature.titleLine2}</span>
          </h2>
          <figure className="mx-auto mt-5 max-w-md">
            <Video src={c.feature.video} poster={c.feature.poster} title={c.feature.caption} />
            {c.feature.caption ? <figcaption className="mt-2 text-xs text-muted">{c.feature.caption}</figcaption> : null}
          </figure>
        </section>
      ) : null}

      {c.programs.items.length ? (
        <section aria-labelledby="programs-heading" className="px-4 pt-14">
          <h2 id="programs-heading" className="text-center text-2xl font-semibold sm:text-[28px]">{c.programs.heading}</h2>
          <ul className="mx-auto mt-8 flex max-w-[52rem] flex-wrap justify-center gap-5">
            {c.programs.items.map((p) => {
              const Icon = programIcons[p.icon] || programIcons.heart;
              const a = accents[p.accent] || accents.green;
              const inner = (
                <>
                  <span className={`flex h-9 w-9 items-center justify-center text-white ${a.tile}`} aria-hidden="true"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-[11px] font-bold uppercase tracking-wide text-ink">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{p.body}</p>
                  <span className={`absolute inset-x-0 bottom-0 h-1 ${a.bar}`} aria-hidden="true" />
                </>
              );
              const cls = "relative flex h-full w-full flex-col bg-white px-5 pb-8 pt-6 shadow-[0_2px_14px_rgba(0,0,0,0.08)]";
              return (
                <li key={p.title} className="w-full max-w-[16rem]">
                  {p.href ? <SmartLink href={p.href} className={`${cls} transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)]`}>{inner}</SmartLink> : <div className={cls}>{inner}</div>}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <LatestEvents cfg={c.events} />
      <LatestPosts cfg={c.blogs} />
    </>
  );
}
