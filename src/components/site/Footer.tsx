import Link from "next/link";
import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function Footer({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const m = t(locale);
  const social = [
    { href: settings.youtube, label: "YouTube" },
    { href: settings.facebook, label: "Facebook" },
    { href: settings.instagram, label: "Instagram" },
  ].filter((s) => s.href);

  return (
    <footer className="mt-16 border-t-4 border-maroon bg-[#3d0e16] text-[#f8ead6]">
      <div className="container-ja grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-3xl text-[#f0c14b]">{settings.siteName}</p>
          {settings.organizationName ? (
            <p className="mt-2 text-sm font-semibold">{settings.organizationName}</p>
          ) : null}
          <p className="mt-2 text-sm opacity-80">{m.footerTag}</p>
        </div>
        <div>
          <p className="font-bold mb-2 text-[#f0c14b]">{m.explore}</p>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/about">{m.navAbout}</Link></li>
            <li><Link href="/services">{m.navServices}</Link></li>
            <li><Link href="/kundli">{m.navKundli}</Link></li>
            <li><Link href="/consultation">{m.book}</Link></li>
            <li><Link href="/puja">{m.navPuja}</Link></li>
            <li><Link href="/articles">{m.navArticles}</Link></li>
            <li><Link href="/gallery">{m.navGallery}</Link></li>
            <li><Link href="/faq">{m.faqNav}</Link></li>
            <li><Link href="/contact">{m.navContact}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-2 text-[#f0c14b]">{m.legal}</p>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/privacy">{m.privacy}</Link></li>
            <li><Link href="/terms">{m.terms}</Link></li>
            <li><Link href="/refund">{m.refund}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-2 text-[#f0c14b]">{m.connect}</p>
          {settings.email ? <p className="text-sm">{settings.email}</p> : null}
          {settings.phone ? <p className="text-sm">{m.office}: {settings.phone}</p> : null}
          {settings.phoneResidence ? <p className="text-sm">{m.residence}: {settings.phoneResidence}</p> : null}
          {settings.address ? <p className="mt-2 text-sm opacity-80">{settings.address}</p> : null}
          {settings.address2 ? <p className="text-sm opacity-80">{settings.address2}</p> : null}
          {social.length ? (
            <ul className="mt-3 flex flex-wrap gap-3 text-sm">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-[#f0c14b]">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <p className="container-ja pb-8 text-xs opacity-70">{m.footerLine}</p>
    </footer>
  );
}
