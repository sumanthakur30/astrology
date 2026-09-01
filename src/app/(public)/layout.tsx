import { SiteShell } from "@/components/site/SiteShell";
import { getSettings } from "@/lib/store";
import { getLocale } from "@/lib/i18n/locale-server";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  return (
    <SiteShell settings={settings} locale={locale}>
      {children}
    </SiteShell>
  );
}
