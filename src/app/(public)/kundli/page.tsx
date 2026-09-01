import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { KundliForm } from "@/components/kundli/KundliForm";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Janam Kundli",
  description: "Request your Janam Kundli — JhaAstro. Pandit Ji will analyse it.",
  alternates: { canonical: "/kundli" },
};

export const dynamic = "force-dynamic";

export default async function KundliPage() {
  const locale = await getLocale();
  const m = t(locale);
  return (
    <>
      <PageHero title={m.kundliTitle} intro={m.kundliIntro} />
      <section className="container-ja py-8">
        <KundliForm locale={locale} />
      </section>
    </>
  );
}
