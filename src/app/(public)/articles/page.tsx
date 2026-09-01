import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";
import { articleCategory, articleExcerpt, articleTitle } from "@/lib/i18n/copy";

export const metadata: Metadata = {
  title: "Articles",
  description: "Jyotish in simple language — Kundli, career, marriage, muhurat, vastu basics.",
  alternates: { canonical: "/articles" },
};

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const [articles, locale] = await Promise.all([getArticles(), getLocale()]);
  const m = t(locale);
  const published = articles.filter((a) => a.published);
  const cats = Array.from(new Set(published.map((a) => articleCategory(a, locale))));
  return (
    <>
      <PageHero title={m.articlesTitlePage} intro={m.articlesIntro} />
      <section className="container-ja py-8">
        <p className="text-sm text-muted">
          {m.categories}: {cats.join(" · ")}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {published.map((a) => (
            <article key={a.id} className="card-ja p-5">
              <p className="text-xs uppercase text-gold">{articleCategory(a, locale)}</p>
              <h2 className="mt-2 font-serif text-2xl">
                <Link href={`/articles/${a.slug}`}>{articleTitle(a, locale)}</Link>
              </h2>
              <p className="mt-2 text-sm text-muted">{articleExcerpt(a, locale)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
