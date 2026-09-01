import { whatsappHref } from "@/lib/whatsapp";
import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function WhatsAppFloat({ settings, locale }: { settings: SiteSettings; locale: Locale }) {
  const m = t(locale);
  const href = whatsappHref(settings.whatsapp, settings.whatsappPrefill);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 z-40 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-lg sm:bottom-6"
    >
      {m.whatsapp}
    </a>
  );
}
