import type { Metadata } from "next";
import Link from "next/link";
import { getPandit, getSettings } from "@/lib/store";
import { telHref, whatsappHref } from "@/lib/whatsapp";
import { PageHero } from "@/components/site/PageHero";
import { getLocale } from "@/lib/i18n/locale-server";
import { t } from "@/lib/i18n/dictionary";
import { displayHours } from "@/lib/i18n/copy";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Pandit Kaushal Jha — Bhartiya Jyotish Anusandhan Kendra. Rohini, New Delhi and Ghaziabad. Call, WhatsApp or email.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [settings, pandit, locale] = await Promise.all([getSettings(), getPandit(), getLocale()]);
  const m = t(locale);
  const callOffice = telHref(settings.phone);
  const callHome = telHref(settings.phoneResidence);
  const wa = whatsappHref(settings.whatsapp, settings.whatsappPrefill);
  return (
    <>
      <PageHero title={m.navContact} intro={m.contactIntro} />
      <section className="container-ja grid gap-6 py-8 lg:grid-cols-2">
        <div className="card-ja p-6 space-y-2 text-sm">
          {settings.organizationName ? (
            <p className="text-maroon font-extrabold">{settings.organizationName}</p>
          ) : null}
          <p>
            <strong>{m.panditJi}:</strong> {pandit.name}
          </p>
          <p>
            <strong>{m.office}:</strong>{" "}
            {callOffice ? <a href={callOffice}>{settings.phone}</a> : settings.phone || "—"}
          </p>
          {settings.phoneResidence ? (
            <p>
              <strong>{m.residence}:</strong>{" "}
              {callHome ? <a href={callHome}>{settings.phoneResidence}</a> : settings.phoneResidence}
            </p>
          ) : null}
          <p>
            <strong>{m.whatsapp}:</strong> {settings.whatsapp || "—"}
          </p>
          {settings.facebook ? (
            <p>
              <strong>{m.facebook}:</strong>{" "}
              <a href={settings.facebook} target="_blank" rel="noreferrer">
                facebook.com/share/1Bomq3fKat
              </a>
            </p>
          ) : null}
          <p>
            <strong>{m.email}:</strong>{" "}
            {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : "—"}
          </p>
          <p>
            <strong>{m.delhi}:</strong> {settings.address || "—"}
          </p>
          {settings.address2 ? (
            <p>
              <strong>{m.ghaziabad}:</strong> {settings.address2}
            </p>
          ) : null}
          <p>
            <strong>{m.hours}:</strong>{" "}
            {settings.consultationHours ? displayHours(settings.consultationHours, locale, m) : "—"}
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            {callOffice ? (
              <a href={callOffice} className="btn-primary">
                {m.call}
              </a>
            ) : null}
            {wa ? (
              <a href={wa} className="btn-secondary" target="_blank" rel="noreferrer">
                {m.whatsapp}
              </a>
            ) : null}
            <Link href="/consultation" className="btn-secondary">
              {m.book}
            </Link>
          </div>
        </div>
        <div className="card-ja min-h-[240px] overflow-hidden">
          {settings.mapsEmbedUrl ? (
            <iframe title="Map" src={settings.mapsEmbedUrl} className="h-full min-h-[280px] w-full border-0" />
          ) : (
            <p className="p-6 text-sm text-muted">{m.mapHint}</p>
          )}
        </div>
      </section>
    </>
  );
}
