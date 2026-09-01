import type { Metadata } from "next";
import Link from "next/link";
import { getPandit } from "@/lib/store";
import { PageHero } from "@/components/site/PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";
import { panditExpertise, panditLocation, panditModes, panditTitle } from "@/lib/i18n/copy";

export const metadata: Metadata = {
  title: "About Pandit Ji",
  description: "Pandit Kaushal Jha — Jyotish, Palmistry, Gemology, Vastushastra. Bhartiya Jyotish Anusandhan Kendra.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [pandit, locale] = await Promise.all([getPandit(), getLocale()]);
  const m = t(locale);
  const name = pandit.name || "Pandit Ji";
  const about = locale === "en" ? pandit.aboutEn || m.aboutHi : pandit.about;
  return (
    <>
      <PageHero title={m.aboutTitle} intro={about} />
      <section className="container-ja grid gap-8 py-8 md:grid-cols-[260px_1fr]">
        <div className="photo-frame h-[26rem]">
          <div className="photo-frame-inner">
            {pandit.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pandit.photoUrl} alt={name} className="h-full w-full rounded-[1.05rem] object-cover" />
            ) : (
              <p>{m.photoHint}</p>
            )}
          </div>
        </div>
        <div className="card-ja p-6">
          <h2 className="font-serif text-3xl text-maroon">{name}</h2>
          <p className="font-semibold text-saffron">{panditTitle(pandit, locale)}</p>
          <dl className="mt-4 space-y-2 text-sm">
            {pandit.location ? (
              <div>
                <dt className="font-extrabold">{m.location}</dt>
                <dd>{panditLocation(pandit, locale)}</dd>
              </div>
            ) : null}
            {pandit.consultationModes ? (
              <div>
                <dt className="font-extrabold">{m.mode}</dt>
                <dd>{panditModes(pandit, locale)}</dd>
              </div>
            ) : null}
          </dl>
          {pandit.expertise.length ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {panditExpertise(pandit, locale).map((e) => (
                <li key={e} className="rounded-full bg-cream-2 px-3 py-1 text-sm font-bold">
                  {e}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-6 text-sm text-muted">{m.disclaimerNote}</p>
          <Link href="/consultation" className="btn-primary mt-6">
            {m.book}
          </Link>
        </div>
      </section>
    </>
  );
}
