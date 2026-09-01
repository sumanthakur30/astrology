import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "JhaAstro consultation terms and disclaimer.",
  alternates: { canonical: "/terms" },
};

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  const m = t(await getLocale());
  return (
    <article className="container-ja max-w-3xl py-10">
      <h1 className="font-serif text-4xl">{m.termsTitle}</h1>
      <p className="mt-4 text-muted">{m.termsP1}</p>
      <p className="mt-3 text-muted">{m.termsP2}</p>
    </article>
  );
}
