import Link from "next/link";
import { PageHero } from "./PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export async function TopicPage({
  title,
  intro,
  simple,
  technical,
  questions,
}: {
  title: string;
  intro: string;
  simple: string;
  technical: string;
  questions: string[];
}) {
  const locale = await getLocale();
  const m = t(locale);
  return (
    <>
      <PageHero title={title} intro={intro} />
      <section className="container-ja grid gap-4 py-8 md:grid-cols-2">
        <article className="card-ja p-6">
          <h2 className="font-serif text-2xl">{m.simpleExplain}</h2>
          <p className="mt-3 text-muted">{simple}</p>
        </article>
        <article className="card-ja p-6">
          <h2 className="font-serif text-2xl">{m.technicalDetails}</h2>
          <p className="mt-3 text-muted">{technical}</p>
        </article>
      </section>
      <section className="container-ja pb-10">
        <h2 className="font-serif text-2xl">{m.youCanAsk}</h2>
        <ul className="mt-4 space-y-2 text-muted">
          {questions.map((q) => (
            <li key={q} className="card-ja px-4 py-3">
              “{q}”
            </li>
          ))}
        </ul>
        <Link href="/consultation" className="btn-primary mt-6">
          {m.book}
        </Link>
      </section>
    </>
  );
}
