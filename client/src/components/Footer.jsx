import { Link } from "react-router";
import { useSite } from "../lib/site.jsx";
import { telHref } from "../lib/format.js";
import { SmartLink } from "./SmartLink.jsx";
import { NewsletterForm } from "./Forms.jsx";
import { MailIcon, PhoneIcon, PinIcon, socialIcons } from "./Icons.jsx";

const BUILT_IN = ["/", "/about-us", "/latest-events", "/gallery", "/blogs", "/contact-us"];

/** "Want to Attend or Volunteer at an Event?" band + newsletter form, shown above the footer on every page. */
export function VolunteerCta() {
  const { volunteer } = useSite().settings;
  return (
    <section aria-labelledby="volunteer-cta-heading">
      <div className="bg-blue-ink px-4 py-14 text-center text-white sm:py-16">
        <h2 id="volunteer-cta-heading" className="mx-auto max-w-2xl text-3xl font-bold leading-tight sm:text-[42px]">{volunteer.heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] font-bold leading-snug sm:text-lg">{volunteer.body}</p>
      </div>
      <div className="bg-white px-4 pt-8">
        <NewsletterForm cfg={volunteer} />
      </div>
    </section>
  );
}

export function Footer() {
  const { settings, pages } = useSite();
  const { footer, contact, nav, brand, social } = settings;
  const published = new Set(pages.map((p) => `/${p.slug}`));
  // Internal policy links only become clickable once their page is published in the CMS.
  const linkable = (href) => !href?.startsWith("/") || BUILT_IN.includes(href.split("#")[0]) || published.has(href.split("#")[0]);
  const quickLinks = nav.items.flatMap((i) => (i.children?.length ? i.children : [i]));

  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-10 px-4 pb-12 pt-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.1fr_1.2fr] lg:gap-8">
        <div>
          <Link to="/" aria-label={`${brand.siteName} — Home`} className="inline-block">
            <img src={brand.logo} alt="" className="h-16 w-auto" loading="lazy" />
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-ink">{footer.about}</p>
          {social.links?.length ? (
            <ul className="mt-4 flex gap-3">
              {social.links.map((s) => {
                const Icon = socialIcons[s.platform] || socialIcons.Facebook;
                return (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform} className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-ink text-white hover:bg-green-ink">
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="text-xs font-semibold uppercase tracking-wide">{footer.quickLinksHeading}</h2>
          <ul className="mt-4 space-y-2 text-xs uppercase">
            {quickLinks.map((item) => (
              <li key={item.label + item.href}>
                <SmartLink href={item.href} className="hover:text-green-ink hover:underline">{item.label}</SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide">{footer.policiesHeading}</h2>
          <ul className="mt-4 space-y-2 text-xs text-muted">
            {footer.policyLinks.map((l) => (
              <li key={l.label}>
                {linkable(l.href) ? <SmartLink href={l.href} className="hover:text-green-ink hover:underline">{l.label}</SmartLink> : l.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide">{footer.contactHeading}</h2>
          <ul className="mt-4 space-y-3 text-xs">
            {contact.email ? (
              <li className="flex items-start gap-2">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" />
                <a href={`mailto:${contact.email}`} className="break-all hover:underline">{contact.email}</a>
              </li>
            ) : null}
            {contact.phone ? (
              <li className="flex items-start gap-2">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" />
                <a href={telHref(contact.phone)} className="hover:underline">{contact.phone}</a>
              </li>
            ) : null}
            {contact.address ? (
              <li className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" />
                <address className="whitespace-pre-line not-italic">{contact.address}</address>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="bg-blue-ink px-4 py-2 text-center text-[11px] text-white">
        {footer.copyright}
        {footer.credit ? (
          <>
            {" "}
            {footer.creditHref ? <a href={footer.creditHref} target="_blank" rel="noopener noreferrer" className="underline">{footer.credit}</a> : footer.credit}
          </>
        ) : null}
      </div>
    </footer>
  );
}
