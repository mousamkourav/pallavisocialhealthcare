/** Full-bleed photo banner with a dark overlay, used at the top of inner pages. */
export function PageHero({ title, accent, subtitle, image, position = "center" }) {
  return (
    <section className="relative isolate flex min-h-[260px] items-center overflow-hidden bg-ink sm:min-h-[330px]">
      {image ? (
        <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" style={{ objectPosition: position }} fetchPriority="high" />
      ) : null}
      <div className="absolute inset-0 -z-10 bg-black/55" aria-hidden="true" />
      <div className="w-full px-6 py-14 sm:pl-[10%] lg:pl-[12%]">
        <span className="mb-3 block h-3 w-14 bg-brand-green" aria-hidden="true" />
        <h1 className="text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
          {title}
          {accent ? <> <span className="text-brand-green">{accent}</span></> : null}
        </h1>
        {subtitle ? <p className="mt-3 max-w-md text-xs font-semibold text-white sm:text-sm">{subtitle}</p> : null}
      </div>
    </section>
  );
}
