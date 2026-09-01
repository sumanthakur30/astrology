import Link from "next/link";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export async function PageHero({
  title,
  intro,
  h1 = true,
}: {
  title: string;
  intro: string;
  h1?: boolean;
}) {
  const locale = await getLocale();
  const m = t(locale);
  const Tag = h1 ? "h1" : "h2";
  return (
    <header className="container-ja pt-10 pb-4 hero-panel">
      <Tag className="mt-4 font-serif text-4xl sm:text-5xl text-maroon">{title}</Tag>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/consultation" className="btn-primary">
          {m.book}
        </Link>
        <Link href="/contact" className="btn-secondary">
          {m.talkWhatsapp}
        </Link>
      </div>
    </header>
  );
}
