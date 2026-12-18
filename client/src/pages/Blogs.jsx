import { Link, useSearchParams } from "react-router";
import { useApi } from "../lib/api.js";
import { formatDate } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";

export function PostCard({ post, compact }) {
  return (
    <Link to={`/post/${post.slug}`} className="group flex h-full flex-col overflow-hidden border border-black/10 bg-white transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-lavender">
        {post.coverImage ? <img src={post.coverImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" /> : null}
      </div>
      <div className="flex flex-1 flex-col px-4 py-4">
        {!compact ? <p className="text-xs text-muted">{formatDate(post.publishedAt)}</p> : null}
        <h3 className={`text-sm font-semibold leading-snug text-ink group-hover:text-green-ink ${compact ? "" : "mt-1 text-base"}`}>{post.title}</h3>
        {!compact && post.excerpt ? <p className="mt-2 line-clamp-3 text-sm text-ink/80">{post.excerpt}</p> : null}
      </div>
    </Link>
  );
}

export default function Blogs() {
  const [params, setParams] = useSearchParams();
  const pageNo = Number(params.get("page")) || 1;
  const page = useApi("/pages/blogs");
  const posts = useApi(`/posts?limit=9&page=${pageNo}`);
  const c = page.data;
  if (page.error && !c) return <LoadError error={page.error} />;
  if (!c) return <PageSkeleton />;
  const list = posts.data?.items || [];
  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image || c.hero.image} />
      <PageHero title={c.hero.title} subtitle={c.hero.subtitle} image={c.hero.image} />
      <section className="mx-auto max-w-site px-4 py-14 sm:px-6">
        <h2 className="text-center text-3xl font-bold uppercase">{c.intro.heading}</h2>
        {c.intro.body ? <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted">{c.intro.body}</p> : null}
        {posts.loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-72" />)}</div>
        ) : list.length ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <li key={p._id}><PostCard post={p} /></li>)}</ul>
        ) : (
          <p className="mt-8 text-center text-sm text-muted">No posts yet.</p>
        )}
        {posts.data?.pages > 1 ? (
          <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">
            {Array.from({ length: posts.data.pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" aria-current={n === pageNo ? "page" : undefined} onClick={() => setParams(n === 1 ? {} : { page: String(n) })} className={`h-9 w-9 border-2 text-sm font-semibold ${n === pageNo ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>
                {n}
              </button>
            ))}
          </nav>
        ) : null}
      </section>
    </>
  );
}
