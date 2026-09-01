import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileBottomCta } from "./MobileBottomCta";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function SiteShell({
  settings,
  locale,
  children,
}: {
  settings: SiteSettings;
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header settings={settings} locale={locale} />
      <main className="pb-24 sm:pb-0">{children}</main>
      <Footer settings={settings} locale={locale} />
      <WhatsAppFloat settings={settings} locale={locale} />
      <MobileBottomCta settings={settings} locale={locale} />
    </>
  );
}
