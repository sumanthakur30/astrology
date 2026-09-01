import type { Metadata } from "next";
import { getServices } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Jyotish",
  description: "Vedic Jyotish consultation in simple language — Kundli, career, family, muhurat.",
  alternates: { canonical: "/jyotish" },
};

export const dynamic = "force-dynamic";

export default async function JyotishPage() {
  const [items, locale] = await Promise.all([getServices(), getLocale()]);
  const m = t(locale);
  const list = items.filter((s) => s.published && s.category === "jyotish");
  return (
    <>
      <PageHero title={m.navJyotish} intro={m.jyotishIntro} />
      <section className="container-ja grid gap-4 py-8 md:grid-cols-2">
        {list.map((s) => (
          <ServiceCard key={s.id} service={s} locale={locale} />
        ))}
      </section>
    </>
  );
}
