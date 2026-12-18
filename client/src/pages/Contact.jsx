import { useApi } from "../lib/api.js";
import { useSite } from "../lib/site.jsx";
import { telHref } from "../lib/format.js";
import { Seo } from "../components/Seo.jsx";
import { PageHero } from "../components/PageHero.jsx";
import { Paragraphs } from "../components/RichText.jsx";
import { EnquiryForm } from "../components/Forms.jsx";
import { MailIcon, PhoneIcon, PinIcon } from "../components/Icons.jsx";
import { PageSkeleton, LoadError } from "../components/States.jsx";

export default function Contact() {
  const { data: c, error } = useApi("/pages/contact");
  const { contact } = useSite().settings;
  if (error && !c) return <LoadError error={error} />;
  if (!c) return <PageSkeleton />;
  const email = contact.supportEmail || contact.email;
  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} image={c.seo.image || c.hero.image} />
      <PageHero title={c.hero.title} accent={c.hero.titleAccent} subtitle={c.hero.subtitle} image={c.hero.image} />
      <section id="enquiry" aria-labelledby="enquiry-heading" className="bg-lavender px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-site gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <h2 id="enquiry-heading" className="text-3xl font-semibold uppercase">{c.enquiry.heading}</h2>
            <Paragraphs text={c.enquiry.body} className="mt-3 space-y-3 text-sm leading-relaxed" />
            <ul className="mt-6 space-y-3 text-sm">
              {email ? <li className="flex items-start gap-2"><MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" /><a href={`mailto:${email}`} className="break-all hover:underline">{email}</a></li> : null}
              {contact.phone ? <li className="flex items-start gap-2"><PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" /><a href={telHref(contact.phone)} className="hover:underline">{contact.phone}</a></li> : null}
              {contact.address ? <li className="flex items-start gap-2"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-ink" /><address className="whitespace-pre-line not-italic">{contact.address}</address></li> : null}
            </ul>
          </div>
          <div className="bg-[#f7f6ff] p-6 shadow-[0_2px_16px_rgba(40,30,120,0.08)] sm:p-8">
            <EnquiryForm buttonLabel={c.enquiry.buttonLabel} successMessage={c.enquiry.successMessage} />
          </div>
        </div>
      </section>
      {contact.mapEmbedUrl ? (
        <iframe src={contact.mapEmbedUrl} title="Map" className="block h-80 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : null}
    </>
  );
}
