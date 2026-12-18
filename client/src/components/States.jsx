import { Link } from "react-router";
import { Seo } from "./Seo.jsx";

export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="skeleton h-[260px] w-full sm:h-[330px]" />
      <div className="mx-auto max-w-site space-y-4 px-4 py-14">
        <div className="skeleton h-8 w-1/3 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
        <div className="skeleton h-4 w-2/3 rounded" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function NotFound() {
  return (
    <section className="mx-auto max-w-site px-4 py-24 text-center">
      <Seo title="Page not found" noindex />
      <span className="mx-auto mb-4 block h-3 w-14 bg-brand-green" aria-hidden="true" />
      <h1 className="text-3xl font-bold uppercase sm:text-4xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-sm text-muted">The page you’re looking for may have moved. Try one of these instead:</p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
        {[["/", "Home"], ["/about-us", "About Us"], ["/latest-events", "Events"], ["/gallery", "Gallery"], ["/blogs", "News"], ["/contact-us", "Contact Us"]].map(([href, label]) => (
          <li key={href}>
            <Link to={href} className="inline-block border-2 border-ink px-4 py-2 hover:bg-ink hover:text-white">{label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function LoadError({ error }) {
  if (error?.status === 404) return <NotFound />;
  return (
    <section className="mx-auto max-w-site px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">We couldn’t load this page</h1>
      <p className="mt-3 text-sm text-muted">Please check your connection and try again.</p>
      <button type="button" onClick={() => window.location.reload()} className="mt-6 border-2 border-ink px-4 py-2 text-sm font-semibold hover:bg-ink hover:text-white">Reload</button>
    </section>
  );
}
