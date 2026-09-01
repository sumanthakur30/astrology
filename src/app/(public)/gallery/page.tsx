import type { Metadata } from "next";
import { getGallery } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from JhaAstro — Pandit Kaushal Jha and Bhartiya Jyotish Anusandhan Kendra.",
  alternates: { canonical: "/gallery" },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const [all, locale] = await Promise.all([getGallery(), getLocale()]);
  const photos = all.filter((g) => g.published);
  const m = t(locale);

  return (
    <>
      <PageHero title={m.galleryTitle} intro={m.galleryIntro} />
      <section className="container-ja py-8">
        {photos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((g) => {
              const caption = locale === "en" ? g.caption || g.captionHi : g.captionHi || g.caption;
              return (
                <figure key={g.id} className="card-ja overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={caption || "JhaAstro"} className="aspect-[4/3] w-full object-cover" />
                  {caption ? (
                    <figcaption className="p-3 text-sm text-muted">{caption}</figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        ) : (
          <p className="text-muted">{m.galleryEmpty}</p>
        )}
      </section>
    </>
  );
}
