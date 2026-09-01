import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { getServices, getSettings } from "@/lib/store";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Book Consultation",
  description: "Book a JhaAstro consultation — service, date, time, birth details.",
  alternates: { canonical: "/consultation" },
};

export const dynamic = "force-dynamic";

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const [settings, services, locale] = await Promise.all([getSettings(), getServices(), getLocale()]);
  const m = t(locale);
  const published = services.filter((s) => s.published);
  return (
    <>
      <PageHero title={m.bookTitle} intro={m.bookIntro} />
      <section className="container-ja py-8">
        <BookingWizard services={published} settings={settings} presetServiceId={service} locale={locale} />
      </section>
    </>
  );
}
