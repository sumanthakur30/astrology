import { promises as fs } from "fs";
import path from "path";
import type {
  Appointment,
  Article,
  KundliRequest,
  PanditProfile,
  ServiceItem,
  SiteSettings,
  Testimonial,
  GalleryImage,
} from "./types";

const DATA = path.join(process.cwd(), "data");

async function readJson<T>(file: string, fallback: T): Promise<T> {
  const full = path.join(DATA, file);
  try {
    const raw = await fs.readFile(full, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, value: unknown): Promise<void> {
  const full = path.join(DATA, file);
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(full, JSON.stringify(value, null, 2) + "\n", "utf8");
}

export async function getSettings(): Promise<SiteSettings> {
  return readJson<SiteSettings>("settings.json", {
    siteName: "JhaAstro",
    tagline: "Parampara, Jyotish aur Margdarshan — Aapke Jeevan ke Liye.",
    taglineAlt: "Traditional Wisdom. Personal Guidance.",
    logoText: "JhaAstro",
    organizationName: "",
    phone: "",
    phoneResidence: "",
    whatsapp: "",
    whatsappPrefill:
      "Namaste, mujhe Jyotish consultation ke baare mein jaankari chahiye.",
    email: "",
    address: "",
    address2: "",
    mapsEmbedUrl: "",
    consultationHours: "",
    availableSlots: ["10:00", "11:00", "12:00", "16:00", "17:00", "18:00"],
    upiId: "",
    paymentNote: "Payment details are confirmed after booking.",
    youtube: "",
    facebook: "",
    instagram: "",
    seoTitle: "JhaAstro | Vedic Jyotish, Kundli & Pandit Consultation",
    seoDescription:
      "JhaAstro provides personalized Jyotish consultation, Janam Kundli analysis, Kundli Milan, Puja, Muhurat and traditional spiritual guidance.",
    ogImage: "",
    siteUrl: "https://jhaastro.com",
  });
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  await writeJson("settings.json", settings);
}

export async function getPandit(): Promise<PanditProfile> {
  return readJson<PanditProfile>("pandit.json", {
    name: "",
    title: "Jyotish & Vedic Ritual Consultant",
    photoUrl: "",
    about: "",
    aboutEn: "",
    experienceYears: "",
    consultationsCount: "",
    expertise: [],
    languages: [],
    location: "",
    consultationModes: "",
  });
}

export async function savePandit(pandit: PanditProfile): Promise<void> {
  await writeJson("pandit.json", pandit);
}

export async function getServices(): Promise<ServiceItem[]> {
  return readJson<ServiceItem[]>("services.json", []);
}

export async function saveServices(items: ServiceItem[]): Promise<void> {
  await writeJson("services.json", items);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return readJson<Testimonial[]>("testimonials.json", []);
}

export async function saveTestimonials(items: Testimonial[]): Promise<void> {
  await writeJson("testimonials.json", items);
}

export async function getArticles(): Promise<Article[]> {
  return readJson<Article[]>("articles.json", []);
}

export async function saveArticles(items: Article[]): Promise<void> {
  await writeJson("articles.json", items);
}

export async function getAppointments(): Promise<Appointment[]> {
  return readJson<Appointment[]>("appointments.json", []);
}

export async function saveAppointments(items: Appointment[]): Promise<void> {
  await writeJson("appointments.json", items);
}

export async function getGallery(): Promise<GalleryImage[]> {
  return readJson<GalleryImage[]>("gallery.json", []);
}

export async function saveGallery(items: GalleryImage[]): Promise<void> {
  await writeJson("gallery.json", items);
}

export async function getKundliRequests(): Promise<KundliRequest[]> {
  return readJson<KundliRequest[]>("kundli-requests.json", []);
}

export async function saveKundliRequests(items: KundliRequest[]): Promise<void> {
  await writeJson("kundli-requests.json", items);
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;
}
