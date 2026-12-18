import { Link, useParams } from "react-router";
import { useApi } from "../lib/api.js";
import { formatDate, stripHtml } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { RichText } from "../components/RichText.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";
import { PostCard } from "./Blogs.jsx";

export default function Post() {
  const { slug } = useParams();
  const { data: p, error } = useApi(`/posts/${encodeURIComponent(slug)}`);
  if (error) return <LoadError error={error} />;
  if (!p) return <PageSkeleton />;
  return (
    <article>
      <Seo title={p.seoTitle || p.title} description={p.seoDescription || p.excerpt || stripHtml(p.body).slice(0, 160)} image={p.coverImage} />
      <header className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <Link to="/blogs" className="text-xs font-semibold uppercase tracking-wide text-green-ink hover:underline">← All posts</Link>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{p.title}</h1>
        <p className="mt-3 text-sm text-muted">{p.author} · {formatDate(p.publishedAt)}</p>
      </header>
      {p.coverImage ? <img src={p.coverImage} alt="" className="mx-auto mt-8 aspect-[16/9] w-full max-w-4xl object-cover" /> : null}
      <RichText html={p.body} className="mx-auto max-w-3xl px-4 py-10 sm:px-6" />
      {p.related?.length ? (
        <section aria-labelledby="related-heading" className="bg-lavender px-4 py-12">
          <h2 id="related-heading" className="text-center text-2xl font-bold uppercase">More stories</h2>
          <ul className="mx-auto mt-8 grid max-w-[52rem] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.related.map((r) => <li key={r._id}><PostCard post={r} compact /></li>)}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
