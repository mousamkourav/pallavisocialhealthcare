import { useState } from "react";
import { useApi } from "../lib/api.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";
import { PhotoGrid } from "./EventDetail.jsx";

export default function Gallery() {
  const page = useApi("/pages/gallery");
  const gallery = useApi("/gallery");
  const [album, setAlbum] = useState("");
  const c = page.data;
  if (page.error && !c) return <LoadError error={page.error} />;
  if (!c) return <PageSkeleton />;
  const items = (gallery.data?.items || []).filter((i) => !album || i.album === album);
  const albums = gallery.data?.albums || [];

  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image || c.hero.image} />
      <PageHero title={c.hero.title} subtitle={c.hero.subtitle} image={c.hero.image} />
      <section className="mx-auto max-w-wide px-4 py-14 sm:px-6">
        {c.intro.heading ? <h2 className="text-center text-3xl font-bold uppercase">{c.intro.heading}</h2> : null}
        {c.intro.body ? <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted">{c.intro.body}</p> : null}
        {albums.length > 1 ? (
          <div role="group" aria-label="Filter by album" className="mt-8 flex flex-wrap justify-center gap-2">
            {["", ...albums].map((a) => (
              <button key={a || "all"} type="button" aria-pressed={album === a} onClick={() => setAlbum(a)} className={`border-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${album === a ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>
                {a || c.intro.allLabel || "All"}
              </button>
            ))}
          </div>
        ) : null}
        <div className="mt-8">
          {gallery.loading ? (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton aspect-square" />)}</div>
          ) : (
            <PhotoGrid key={album} items={items} />
          )}
        </div>
      </section>
    </>
  );
}
