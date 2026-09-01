import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticles } from "@/lib/store";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";
import { articleBody, articleCategory, articleExcerpt, articleTitle } from "@/lib/i18n/copy";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = (await getArticles()).find((a) => a.slug === slug && a.published);
  if (!article) return { title: "Article" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [locale, articles] = await Promise.all([getLocale(), getArticles()]);
  const m = t(locale);
  const article = articles.find((a) => a.slug === slug && a.published);
  if (!article) notFound();
  return (
    <article className="container-ja py-10 max-w-3xl">
      <p className="text-xs uppercase text-gold">{articleCategory(article, locale)}</p>
      <h1 className="mt-2 font-serif text-4xl">{articleTitle(article, locale)}</h1>
      <div className="mt-6 space-y-4 text-muted whitespace-pre-wrap">{articleBody(article, locale)}</div>
      <p className="sr-only">{articleExcerpt(article, locale)}</p>
      <Link href="/consultation" className="btn-primary mt-8">
        {m.book}
      </Link>
    </article>
  );
}
