import type { Article, PanditProfile, ServiceItem, ServiceMode } from "@/lib/types";
import type { Locale } from "./locale";
import { t, type Messages } from "./dictionary";

const EXPERTISE_HI: Record<string, string> = {
  Astrology: "ज्योतिष",
  Palmistry: "हस्तरेखा",
  Gemology: "रत्न विज्ञान",
  Vastushastra: "वास्तुशास्त्र",
  "Kundli Analysis": "कुंडली विश्लेषण",
  "Puja & Anushthan": "पूजा व अनुष्ठान",
};

export function serviceName(s: ServiceItem, locale: Locale): string {
  return locale === "hi" ? s.nameHi || s.name : s.name;
}

export function serviceShort(s: ServiceItem, locale: Locale): string {
  return locale === "hi" ? s.shortHi || s.short : s.short;
}

export function serviceDescription(s: ServiceItem, locale: Locale): string {
  return locale === "hi" ? s.descriptionHi || s.description : s.description;
}

export function serviceModeLabel(mode: ServiceMode | string, m: Messages): string {
  if (mode === "online") return m.modeOnline;
  if (mode === "offline") return m.modeOffline;
  if (mode === "both") return m.modeBoth;
  return mode;
}

export function serviceDuration(raw: string, m: Messages, locale: Locale): string {
  if (/as discussed/i.test(raw)) return m.asDiscussed;
  if (locale === "hi") return raw.replace(/min/gi, "मिनट");
  return raw;
}

export function servicePrice(raw: string, m: Messages): string {
  if (/on request/i.test(raw)) return m.onRequest;
  return raw;
}

export function serviceMeta(s: ServiceItem, locale: Locale): string {
  const m = t(locale);
  return `${serviceDuration(s.duration, m, locale)} · ${serviceModeLabel(s.mode, m)} · ${servicePrice(s.startingPrice, m)}`;
}

export function panditTitle(p: PanditProfile, locale: Locale): string {
  return locale === "hi" ? p.titleHi || p.title : p.title;
}

export function panditLocation(p: PanditProfile, locale: Locale): string {
  return locale === "hi" ? p.locationHi || p.location : p.location;
}

export function panditModes(p: PanditProfile, locale: Locale): string {
  return locale === "hi" ? p.consultationModesHi || p.consultationModes : p.consultationModes;
}

export function panditExpertise(p: PanditProfile, locale: Locale): string[] {
  if (locale === "hi") {
    if (p.expertiseHi?.length) return p.expertiseHi;
    return p.expertise.map((e) => EXPERTISE_HI[e] || e);
  }
  return p.expertise;
}

export function articleTitle(a: Article, locale: Locale): string {
  return locale === "hi" ? a.titleHi || a.title : a.title;
}

export function articleExcerpt(a: Article, locale: Locale): string {
  return locale === "hi" ? a.excerptHi || a.excerpt : a.excerpt;
}

export function articleBody(a: Article, locale: Locale): string {
  return locale === "hi" ? a.bodyHi || a.body : a.body;
}

export function articleCategory(a: Article, locale: Locale): string {
  return locale === "hi" ? a.categoryHi || a.category : a.category;
}

export function displayHours(hours: string, locale: Locale, m: Messages): string {
  if (locale === "hi" && /10:00/.test(hours)) return m.hoursDefaultHi;
  return hours;
}
