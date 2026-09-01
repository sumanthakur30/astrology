import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Cancellation and refund approach for JhaAstro bookings.",
  alternates: { canonical: "/refund" },
};

export const dynamic = "force-dynamic";

export default async function RefundPage() {
  const m = t(await getLocale());
  return (
    <article className="container-ja max-w-3xl py-10">
      <h1 className="font-serif text-4xl">{m.refundTitle}</h1>
      <p className="mt-4 text-muted">{m.refundBody}</p>
    </article>
  );
}
