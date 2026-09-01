import type { Metadata } from "next";
import { getServices } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Services",
  description: "Jyotish consultation, Kundli, Muhurat and Puja — JhaAstro.",
  alternates: { canonical: "/services" },
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const [services, locale] = await Promise.all([getServices(), getLocale()]);
  const m = t(locale);
  const published = services.filter((s) => s.published);
  const groups = [
    { id: "jyotish", title: m.jyotishServices, items: published.filter((s) => s.category === "jyotish") },
    { id: "puja", title: m.pujaServices, items: published.filter((s) => s.category === "puja") },
  ];
  return (
    <>
      <PageHero title={m.navServices} intro={m.servicesIntro} />
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="container-ja py-6">
          <h2 className="font-serif text-2xl">{g.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {g.items.map((s) => (
              <ServiceCard key={s.id} service={s} locale={locale} detail />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
