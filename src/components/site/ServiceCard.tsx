import Link from "next/link";
import type { ServiceItem } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";
import { serviceDescription, serviceMeta, serviceName, serviceShort } from "@/lib/i18n/copy";

export function ServiceCard({
  service,
  locale,
  detail = false,
}: {
  service: ServiceItem;
  locale: Locale;
  detail?: boolean;
}) {
  const m = t(locale);
  return (
    <article id={service.slug} className="card-ja p-5">
      <h2 className="font-serif text-xl">{serviceName(service, locale)}</h2>
      <p className="mt-2 text-sm text-muted">
        {detail ? serviceDescription(service, locale) : serviceShort(service, locale)}
      </p>
      <p className="mt-2 text-xs text-muted">{serviceMeta(service, locale)}</p>
      <Link href={`/consultation?service=${service.id}`} className="btn-primary mt-4">
        {m.bookService}
      </Link>
    </article>
  );
}
