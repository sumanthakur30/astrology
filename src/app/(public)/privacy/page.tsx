import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How JhaAstro handles birth details and contact information.",
  alternates: { canonical: "/privacy" },
};

export const dynamic = "force-dynamic";

export default async function PrivacyPage() {
  const m = t(await getLocale());
  return (
    <article className="container-ja max-w-3xl py-10 prose-ja">
      <h1 className="font-serif text-4xl">{m.privacyTitle}</h1>
      <p className="mt-4 text-muted">{m.privacyBody}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
        <li>{m.privacyL1}</li>
        <li>{m.privacyL2}</li>
        <li>{m.privacyL3}</li>
        <li>{m.privacyL4}</li>
      </ul>
    </article>
  );
}
