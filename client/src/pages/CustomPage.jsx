import { useParams } from "react-router";
import { useApi } from "../lib/api.js";
import { stripHtml } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { RichText } from "../components/RichText.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";

export default function CustomPage() {
  const { slug } = useParams();
  const { data: p, error } = useApi(`/custom-pages/${encodeURIComponent(slug)}`);
  if (error) return <LoadError error={error} />;
  if (!p) return <PageSkeleton />;
  return (
    <>
      <Seo title={p.title} description={p.seoDescription || stripHtml(p.body).slice(0, 160)} image={p.heroImage} />
      {p.heroImage ? (
        <PageHero title={p.title} image={p.heroImage} />
      ) : (
        <header className="mx-auto max-w-3xl px-4 pt-14 sm:px-6">
          <span className="mb-3 block h-3 w-14 bg-brand-green" aria-hidden="true" />
          <h1 className="text-3xl font-bold uppercase sm:text-4xl">{p.title}</h1>
        </header>
      )}
      <RichText html={p.body} className="mx-auto max-w-3xl px-4 py-10 sm:px-6" />
    </>
  );
}
