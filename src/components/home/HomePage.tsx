import Link from "next/link";
import type { PublicPayload } from "@/lib/types";
import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";
import { HeroArt } from "../site/HeroArt";
import { whatsappHref } from "@/lib/whatsapp";
import {
  panditExpertise,
  panditLocation,
  panditModes,
  panditTitle,
  serviceMeta,
  serviceName,
  serviceShort,
} from "@/lib/i18n/copy";

export function HomePage({ data, locale }: { data: PublicPayload; locale: Locale }) {
  const { settings, pandit, services, testimonials, articles, gallery = [] } = data;
  const m = t(locale);
  const wa = whatsappHref(settings.whatsapp, settings.whatsappPrefill);
  const jyotish = services.filter((s) => s.category === "jyotish").slice(0, 6);
  const puja = services.filter((s) => s.category === "puja").slice(0, 6);
  const displayName = pandit.name || "Pandit Ji";
  const about = locale === "en" ? pandit.aboutEn || m.aboutHi : pandit.about || m.aboutHi;
  const topics = [
    { href: "/kundli", title: m.topicKundli, text: m.topicKundliD },
    { href: "/career", title: m.topicCareer, text: m.topicCareerD },
    { href: "/business", title: m.topicBusiness, text: m.topicBusinessD },
    { href: "/marriage", title: m.topicMarriage, text: m.topicMarriageD },
    { href: "/services#family", title: m.topicFamily, text: m.topicFamilyD },
    { href: "/services#finance", title: m.topicFinance, text: m.topicFinanceD },
    { href: "/puja", title: m.topicPuja, text: m.topicPujaD },
    { href: "/muhurat", title: m.topicMuhurat, text: m.topicMuhuratD },
  ];
  const life = [
    { icon: "❤️", title: m.lifeM, text: m.lifeMd },
    { icon: "💼", title: m.lifeC, text: m.lifeCd },
    { icon: "💰", title: m.lifeF, text: m.lifeFd },
    { icon: "🏢", title: m.lifeB, text: m.lifeBd },
    { icon: "👨‍👩‍👧", title: m.lifeFam, text: m.lifeFamd },
    { icon: "🌿", title: m.lifeH, text: m.lifeHd },
  ];
  const ask = [
    {
      title: m.topicCareer,
      qs:
        locale === "en"
          ? ["Is a job change timely?", "How does the period look for promotion?", "Job or business — what to weigh?"]
          : ["नौकरी बदलना ठीक रहेगा?", "पदोन्नति के लिए समय कैसा है?", "नौकरी या व्यवसाय — क्या देखें?"],
    },
    {
      title: m.topicMarriage,
      qs:
        locale === "en"
          ? ["How is the period for marriage?", "How does Kundli Milan work?", "What can Jyotish say about a relationship?"]
          : ["विवाह के लिए समय कैसा है?", "कुंडली मिलान कैसे होता है?", "रिश्ते को लेकर क्या संकेत हैं?"],
    },
    {
      title: m.topicBusiness,
      qs:
        locale === "en"
          ? ["Auspicious time to start?", "When to expand?", "What to see in a partnership?"]
          : ["व्यवसाय शुरू करने का शुभ समय?", "विस्तार के लिए समय?", "साझेदारी में क्या देखें?"],
    },
  ];
  const steps = [
    { n: "1", t: m.step1, d: m.step1d },
    { n: "2", t: m.step2, d: m.step2d },
    { n: "3", t: m.step3, d: m.step3d },
    { n: "4", t: m.step4, d: m.step4d },
  ];

  return (
    <>
      <section className="container-ja grid gap-10 py-12 lg:grid-cols-2 lg:items-center">
        <div className="hero-panel pt-4">
          <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.2em] text-saffron">
            {locale === "hi" ? m.taglineHi : settings.taglineAlt}
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.15] text-maroon sm:text-5xl">{m.heroTitle}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{m.heroLead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/consultation" className="btn-primary">
              {m.book}
            </Link>
            {wa ? (
              <a href={wa} className="btn-secondary" target="_blank" rel="noreferrer">
                {m.talkPandit}
              </a>
            ) : (
              <Link href="/contact" className="btn-secondary">
                {m.talkPandit}
              </Link>
            )}
          </div>
        </div>
        <HeroArt locale={locale} />
      </section>

      <section className="container-ja grid gap-3 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        {[m.trust1, m.trust2, m.trust3, m.trust4].map((label) => (
          <div key={label} className="card-ja px-4 py-5 text-center text-sm font-extrabold">
            {label}
          </div>
        ))}
      </section>

      <section className="container-ja py-8">
        <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.topicsTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((c) => (
            <article key={c.title} className="card-ja p-5">
              <h3 className="font-serif text-2xl">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.text}</p>
              <Link href={c.href} className="btn-ghost mt-4 inline-block">
                {m.knowMore} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 bg-cream-2 py-12">
        <div className="container-ja">
          <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.nowTitle}</h2>
          <p className="mt-3 max-w-3xl text-muted">{m.nowBody}</p>
          <details className="mt-4 text-sm">
            <summary className="cursor-pointer font-extrabold text-saffron">{m.technical} →</summary>
            <p className="mt-2 text-muted">{m.technicalBody}</p>
          </details>
        </div>
      </section>

      <section className="container-ja py-12">
        <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.lifeTitle}</h2>
        <p className="mt-2 text-sm text-muted">{m.lifeLead}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {life.map((a) => (
            <article key={a.title} className="card-ja p-5">
              <p className="text-2xl" aria-hidden>
                {a.icon}
              </p>
              <h3 className="mt-2 font-serif text-xl">{a.title}</h3>
              <p className="mt-2 text-sm text-muted">{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-ja py-8">
        <div className="card-ja grid gap-8 p-6 md:grid-cols-[240px_1fr] md:p-8">
          <div className="photo-frame h-60">
            <div className="photo-frame-inner">
              {pandit.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={pandit.photoUrl} alt={displayName} className="h-full w-full rounded-[1.05rem] object-cover" />
              ) : (
                <span>{m.photoHint}</span>
              )}
            </div>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-maroon">{m.aboutTitle}</h2>
            <p className="mt-2 text-xl font-extrabold">{displayName}</p>
            <p className="font-semibold text-saffron">{panditTitle(pandit, locale)}</p>
            <p className="mt-3 text-muted">{about}</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">
              {panditExpertise(pandit, locale).map((e) => (
                <li key={e} className="rounded-full bg-cream-2 px-3 py-1 font-bold">
                  {e}
                </li>
              ))}
            </ul>
            {pandit.location ? (
              <p className="mt-3 text-sm">
                <strong>{m.location}:</strong> {panditLocation(pandit, locale)}
              </p>
            ) : null}
            {pandit.consultationModes ? (
              <p className="text-sm">
                <strong>{m.mode}:</strong> {panditModes(pandit, locale)}
              </p>
            ) : null}
            <Link href="/about" className="btn-primary mt-5">
              {m.knowAbout}
            </Link>
          </div>
        </div>
      </section>

      <section className="container-ja py-10">
        <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.services}</h2>
        <h3 className="mt-6 font-serif text-2xl">{m.jyotishServices}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {jyotish.map((s) => (
            <article key={s.id} className="card-ja p-5">
              <h4 className="font-serif text-xl">{serviceName(s, locale)}</h4>
              <p className="mt-2 text-sm text-muted">{serviceShort(s, locale)}</p>
              <p className="mt-3 text-xs font-bold text-maroon">{serviceMeta(s, locale)}</p>
              <Link href={`/consultation?service=${s.id}`} className="btn-primary mt-4">
                {m.bookService}
              </Link>
            </article>
          ))}
        </div>
        <h3 className="mt-10 font-serif text-2xl">{m.pujaServices}</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {puja.map((s) => (
            <article key={s.id} className="card-ja p-5">
              <h4 className="font-serif text-xl">{serviceName(s, locale)}</h4>
              <p className="mt-2 text-sm text-muted">{serviceShort(s, locale)}</p>
              <Link href={`/consultation?service=${s.id}`} className="btn-primary mt-4">
                {m.bookService}
              </Link>
            </article>
          ))}
        </div>
        <Link href="/services" className="btn-ghost mt-6 inline-block">
          {m.allServices} →
        </Link>
      </section>

      <section className="bg-cream-2 py-12">
        <div className="container-ja">
          <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.askTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ask.map((g) => (
              <article key={g.title} className="card-ja p-5">
                <h3 className="font-serif text-xl">{g.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {g.qs.map((q) => (
                    <li key={q}>“{q}”</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-ja py-12">
        <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.howTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <article key={s.n} className="card-ja p-5">
              <p className="font-serif text-4xl text-gold">{s.n}</p>
              <h3 className="mt-2 font-extrabold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      {gallery.length ? (
        <section className="container-ja py-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-serif text-3xl text-maroon">{m.galleryTitle}</h2>
            <Link href="/gallery" className="text-sm font-bold text-maroon">
              {m.navGallery} →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.slice(0, 4).map((g) => (
              <Link key={g.id} href="/gallery" className="card-ja overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt="" className="aspect-square w-full object-cover" />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="container-ja py-6">
        <h2 className="font-serif text-3xl text-maroon">{m.reviews}</h2>
        {testimonials.length === 0 ? (
          <p className="card-ja mt-4 p-6 text-muted">{m.reviewsEmpty}</p>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.id} className="card-ja p-5">
                <p className="text-sm text-muted">{item.review}</p>
                <p className="mt-3 font-extrabold">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.city} · {item.service}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="container-ja py-12">
        <h2 className="font-serif text-3xl text-maroon sm:text-4xl">{m.articlesTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <article key={a.id} className="card-ja p-5">
              <p className="text-xs font-extrabold uppercase tracking-wide text-gold">{a.category}</p>
              <h3 className="mt-2 font-serif text-xl">
                <Link href={`/articles/${a.slug}`}>{a.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
            </article>
          ))}
        </div>
        <Link href="/articles" className="btn-ghost mt-5 inline-block">
          {m.allArticles} →
        </Link>
      </section>

      <section className="container-ja pb-8">
        <div className="band flex flex-col items-start gap-4 rounded-2xl p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl">{m.readyTitle}</h2>
            <p className="mt-2 opacity-90">{m.readyLead}</p>
          </div>
          <Link href="/consultation" className="btn-secondary border-white text-white bg-transparent">
            {m.book}
          </Link>
        </div>
      </section>
    </>
  );
}
