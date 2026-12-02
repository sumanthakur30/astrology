"use client";

import Link from "next/link";
import { useState } from "react";
import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";
import { telHref, whatsappHref } from "@/lib/whatsapp";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { StaffLogin } from "@/components/site/StaffLogin";

export function Header({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const m = t(locale);
  const wa = whatsappHref(settings.whatsapp, settings.whatsappPrefill);
  const call = telHref(settings.phone);
  const nav = [
    { href: "/", label: m.navHome },
    { href: "/about", label: m.navAbout },
    { href: "/jyotish", label: m.navJyotish },
    { href: "/puja", label: m.navPuja },
    { href: "/kundli", label: m.navKundli },
    { href: "/services", label: m.navServices },
    { href: "/articles", label: m.navArticles },
    { href: "/gallery", label: m.navGallery },
    { href: "/contact", label: m.navContact },
  ];

  return (
    <header className="sticky top-0 z-40 shadow-md">
      <div className="band py-1.5 text-center text-[0.72rem] font-bold tracking-[0.14em] uppercase">
        {settings.organizationName || "JhaAstro"}
      </div>
      <div className="border-b border-line bg-cream/95 backdrop-blur">
        <div className="container-ja flex items-center justify-between gap-3 py-3">
          <Link href="/" className="font-serif text-[1.7rem] leading-none text-maroon">
            {settings.logoText || "JhaAstro"}
          </Link>
          <nav className="hidden xl:flex items-center gap-3.5 text-[0.9rem] font-semibold">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-ink hover:text-maroon">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageToggle locale={locale} />
            <StaffLogin locale={locale} />
            {call ? (
              <a href={call} className="hidden sm:inline-flex btn-secondary px-3 py-2 text-sm" aria-label={m.call}>
                {m.call}
              </a>
            ) : null}
            {wa ? (
              <a href={wa} className="hidden sm:inline-flex btn-secondary px-3 py-2 text-sm" target="_blank" rel="noreferrer">
                {m.whatsapp}
              </a>
            ) : null}
            <Link href="/consultation" className="hidden md:inline-flex btn-primary">
              {m.book}
            </Link>
            <button
              type="button"
              className="xl:hidden rounded-full border-2 border-maroon px-3 py-1.5 text-sm font-bold"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={m.menu}
            >
              {m.menu}
            </button>
          </div>
        </div>
        {open ? (
          <div className="xl:hidden border-t border-line bg-cream">
            <nav className="container-ja flex flex-col py-3">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="py-2.5 text-base font-semibold" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/consultation" className="btn-primary mt-2" onClick={() => setOpen(false)}>
                {m.book}
              </Link>
              <div className="mt-3 border-t border-line pt-3">
                <StaffLogin locale={locale} />
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
