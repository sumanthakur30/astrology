import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";
import { faqs } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Janam Kundli, birth time, online consultation, milan, puja booking and privacy.",
  alternates: { canonical: "/faq" },
};

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const locale = await getLocale();
  const m = t(locale);
  return (
    <>
      <PageHero title={m.faqTitle} intro={m.faqIntro} />
      <section className="container-ja space-y-3 py-8">
        {faqs[locale].map((f) => (
          <details key={f.q} className="card-ja p-5">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-3 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
