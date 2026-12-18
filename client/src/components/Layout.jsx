import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { useSite } from "../lib/site.jsx";
import { Header } from "./Header.jsx";
import { Footer, VolunteerCta } from "./Footer.jsx";
import { SmartLink } from "./SmartLink.jsx";
import { socialIcons } from "./Icons.jsx";

function AnnouncementBar() {
  const { announcement } = useSite().settings;
  if (announcement.enabled === "no" || !announcement.text) return null;
  return (
    <div className="bg-blue-ink px-4 py-2 text-center text-xs font-semibold text-white sm:text-[13px]">
      {announcement.text}{" "}
      {announcement.linkLabel ? (
        <SmartLink href={announcement.linkHref} className="text-[#b8f5a0] underline underline-offset-2 hover:text-white">{announcement.linkLabel}</SmartLink>
      ) : null}
    </div>
  );
}

function WhatsAppButton() {
  const { whatsapp } = useSite().settings.contact;
  const digits = String(whatsapp || "").replace(/\D/g, "");
  if (!digits) return null;
  const Icon = socialIcons.WhatsApp;
  return (
    <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg hover:scale-105">
      <Icon className="h-7 w-7" />
    </a>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!hash) return;
    // The target section may appear only after the page content has loaded.
    let tries = 0;
    const t = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++tries > 20) {
        clearInterval(t);
        el?.scrollIntoView();
      }
    }, 100);
    return () => clearInterval(t);
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <VolunteerCta />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
