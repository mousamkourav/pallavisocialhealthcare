import { useApi } from "../lib/api.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { Paragraphs, RichText } from "../components/RichText.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";

export default function About() {
  const { data: c, error } = useApi("/pages/about");
  if (error && !c) return <LoadError error={error} />;
  if (!c) return <PageSkeleton />;
  const strip = c.photoStrip.items;
  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image || c.hero.image} />
      <PageHero title={c.hero.title} subtitle={c.hero.subtitle} image={c.hero.image} position="center 30%" />

      <section className="mx-auto grid max-w-site gap-6 px-4 py-14 sm:px-6 md:grid-cols-[14rem_1fr] md:gap-10">
        <h2 className="dot-heading text-3xl font-bold uppercase leading-tight">{c.missionHistory.heading}</h2>
        <RichText html={c.missionHistory.body} className="text-sm text-ink" />
      </section>

      {strip.length ? (
        <section aria-label="Photos from our programmes">
          <ul className={`grid grid-cols-2 sm:grid-cols-3 ${strip.length >= 5 ? "lg:grid-cols-5" : strip.length === 4 ? "lg:grid-cols-4" : ""}`}>
            {strip.map((g, i) => (
              <li key={g.image + i} className={`relative aspect-square ${i === 4 ? "hidden sm:block" : ""}`}>
                <img src={g.image} alt={g.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto grid max-w-site items-start gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="dot-heading text-3xl font-bold uppercase">{c.whatWeDo.heading}</h2>
          <ul className="mt-6 list-disc space-y-4 pl-5 text-sm leading-relaxed">
            {c.whatWeDo.items.map((item) => (
              <li key={item.title}>
                {item.emoji ? <span aria-hidden="true">{item.emoji} </span> : null}
                <strong className="font-semibold">{item.title}</strong> – {item.body}
              </li>
            ))}
          </ul>
        </div>
        {c.whatWeDo.image ? (
          <div className="relative aspect-[4/3] md:mt-12">
            <img src={c.whatWeDo.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : null}
      </section>

      <section className="mx-auto grid max-w-site items-start gap-10 px-4 pb-16 sm:px-6 md:grid-cols-[1fr_1.5fr]">
        {c.coreValues.image ? (
          <div className="relative order-2 aspect-[4/3] md:order-1">
            <img src={c.coreValues.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : <div />}
        <div className="order-1 md:order-2">
          <h2 className="dot-heading text-3xl font-bold uppercase">{c.coreValues.heading}</h2>
          <ul className="mt-6 list-disc space-y-4 pl-5 text-sm leading-relaxed">
            {c.coreValues.items.map((v) => (
              <li key={v.title}><strong className="font-semibold">{v.title}:</strong> {v.body}</li>
            ))}
          </ul>
        </div>
      </section>

      {c.team.members.length ? (
        <section className="mx-auto max-w-site px-4 pb-16 sm:px-6">
          <h2 className="dot-heading text-3xl font-bold uppercase">{c.team.heading}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {c.team.members.map((m) => (
              <li key={m.name} className="text-center">
                {m.photo ? <img src={m.photo} alt="" loading="lazy" className="mx-auto aspect-square w-full max-w-[12rem] rounded-full object-cover" /> : null}
                <p className="mt-3 text-sm font-semibold">{m.name}</p>
                <p className="text-xs text-muted">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-site px-4 pb-16 sm:px-6">
        <div className="grid items-center gap-6 md:grid-cols-[1fr_1.3fr]">
          <h2 className="dot-heading text-3xl font-bold uppercase">{c.partners.heading}</h2>
          <Paragraphs text={c.partners.body.replace(/\n/g, "\n\n")} className="space-y-1 text-sm leading-relaxed" />
        </div>
        {c.partners.logos.length ? (
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {c.partners.logos.map((l) => {
              const img = <img src={l.image} alt={l.name} loading="lazy" className="h-14 w-auto max-w-[10rem] object-contain grayscale transition hover:grayscale-0" />;
              return <li key={l.image}>{l.href ? <a href={l.href} target="_blank" rel="noopener noreferrer">{img}</a> : img}</li>;
            })}
          </ul>
        ) : null}
      </section>
    </>
  );
}
