import Link from "next/link";
import { whatsappHref } from "@/lib/whatsapp";
import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function MobileBottomCta({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const m = t(locale);
  const wa = whatsappHref(settings.whatsapp, settings.whatsappPrefill);
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-maroon bg-cream p-2 sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <Link href="/consultation" className="btn-primary py-3">
          {m.book}
        </Link>
        {wa ? (
          <a href={wa} target="_blank" rel="noreferrer" className="btn-secondary py-3">
            {m.whatsapp}
          </a>
        ) : (
          <Link href="/contact" className="btn-secondary py-3">
            {m.navContact}
          </Link>
        )}
      </div>
    </div>
  );
}
