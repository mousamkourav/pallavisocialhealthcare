import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useSite } from "../lib/site.jsx";
import { SmartLink } from "./SmartLink.jsx";
import { ChevronDown } from "./Icons.jsx";

function isActive(pathname, item) {
  const hrefs = [item.href, ...(item.children || []).map((c) => c.href)].filter((h) => h && h.startsWith("/"));
  return hrefs.some((h) => (h === "/" ? pathname === "/" : pathname.startsWith(h.split("#")[0])));
}

function Dropdown({ item, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = useId();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 text-[13px] font-semibold uppercase tracking-wide transition-colors hover:text-green-ink ${active ? "text-green-ink" : "text-ink"}`}
      >
        {item.label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <ul id={id} hidden={!open} className="absolute left-1/2 top-full z-50 min-w-48 -translate-x-1/2 border border-black/5 bg-white py-2 shadow-lg">
        {item.children.map((c) => (
          <li key={c.href + c.label}>
            <SmartLink href={c.href} className="block px-5 py-2 text-[13px] font-medium uppercase tracking-wide text-ink hover:bg-lavender hover:text-green-ink">
              {c.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function Header() {
  const { settings } = useSite();
  const { nav, brand } = settings;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-16 max-w-wide items-stretch justify-between pl-4 sm:pl-8 lg:h-[72px] lg:pl-20">
        <Link to="/" className="flex items-center" aria-label={`${brand.siteName} — Home`}>
          <img src={brand.logo} alt={brand.siteName} className="h-12 w-auto lg:h-14" />
        </Link>

        <nav aria-label="Main" className="hidden items-stretch lg:flex">
          <ul className="flex items-center gap-12 pr-14">
            {nav.items.map((item) =>
              item.children?.length ? (
                <Dropdown key={item.label} item={item} active={isActive(pathname, item)} />
              ) : (
                <li key={item.label}>
                  {/^\//.test(item.href) ? (
                    <NavLink
                      to={item.href}
                      end={item.href === "/"}
                      className={({ isActive: a }) => `text-[13px] font-semibold uppercase tracking-wide transition-colors hover:text-green-ink ${a ? "text-green-ink" : "text-ink"}`}
                    >
                      {item.label}
                    </NavLink>
                  ) : (
                    <SmartLink href={item.href} className="text-[13px] font-semibold uppercase tracking-wide text-ink hover:text-green-ink">{item.label}</SmartLink>
                  )}
                </li>
              )
            )}
          </ul>
          {nav.donateLabel ? (
            <SmartLink href={nav.donateHref} className="flex items-center bg-green-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-navy xl:mr-20">
              {nav.donateLabel}
            </SmartLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-2 pr-2 lg:hidden">
          {nav.donateLabel ? (
            <SmartLink href={nav.donateHref} className="rounded-sm bg-green-ink px-3 py-2 text-xs font-semibold text-white">{nav.donateLabel}</SmartLink>
          ) : null}
          <button type="button" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((v) => !v)} className="inline-flex h-11 w-11 items-center justify-center rounded text-ink">
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id={menuId} aria-label="Mobile" hidden={!open} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-black/5 bg-white lg:hidden">
        <ul className="flex flex-col py-2">
          {nav.items.map((item) => (
            <li key={item.label}>
              <SmartLink href={item.href} className={`block px-6 py-3 text-sm font-semibold uppercase tracking-wide ${isActive(pathname, item) ? "text-green-ink" : "text-ink"}`}>
                {item.label}
              </SmartLink>
              {item.children?.length ? (
                <ul className="pb-2">
                  {item.children.map((c) => (
                    <li key={c.href + c.label}>
                      <SmartLink href={c.href} className="block py-2 pl-10 pr-6 text-sm font-medium uppercase tracking-wide text-muted hover:text-green-ink">{c.label}</SmartLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
