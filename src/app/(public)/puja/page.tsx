import type { Metadata } from "next";
import { getServices } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Puja & Anushthan",
  description: "Grah Shanti, Navgraha, Rudrabhishek, Katha, Havan, Vastu, Griha Pravesh — JhaAstro.",
  alternates: { canonical: "/puja" },
};

export const dynamic = "force-dynamic";

export default async function PujaPage() {
  const [items, locale] = await Promise.all([getServices(), getLocale()]);
  const m = t(locale);
  const list = items.filter((s) => s.published && s.category === "puja");
  return (
    <>
      <PageHero title={m.pujaTitle} intro={m.pujaIntro} />
      <section className="container-ja grid gap-4 py-8 md:grid-cols-2">
        {list.map((s) => (
          <ServiceCard key={s.id} service={s} locale={locale} detail />
        ))}
      </section>
    </>
  );
}
