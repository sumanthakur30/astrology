export type ServiceMode = "online" | "offline" | "both";
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rescheduled";
export type KundliStatus = "new" | "in_progress" | "completed" | "delivered";
export type PaymentStatus = "unpaid" | "paid" | "pay_later";

export type ServiceCategory = "jyotish" | "puja";

export interface SiteSettings {
  siteName: string;
  tagline: string;
  taglineAlt: string;
  logoText: string;
  organizationName: string;
  phone: string;
  phoneResidence: string;
  whatsapp: string;
  whatsappPrefill: string;
  email: string;
  address: string;
  address2: string;
  mapsEmbedUrl: string;
  consultationHours: string;
  availableSlots: string[];
  upiId: string;
  paymentNote: string;
  youtube: string;
  facebook: string;
  instagram: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  siteUrl: string;
}

export interface PanditProfile {
  name: string;
  title: string;
  titleHi?: string;
  photoUrl: string;
  about: string;
  aboutEn: string;
  experienceYears: string;
  consultationsCount: string;
  expertise: string[];
  expertiseHi?: string[];
  languages: string[];
  location: string;
  locationHi?: string;
  consultationModes: string;
  consultationModesHi?: string;
}

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  nameHi?: string;
  slug: string;
  short: string;
  shortHi?: string;
  description: string;
  descriptionHi?: string;
  duration: string;
  mode: ServiceMode;
  startingPrice: string;
  imageUrl: string;
  published: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  service: string;
  review: string;
  published: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  titleHi?: string;
  excerpt: string;
  excerptHi?: string;
  category: string;
  categoryHi?: string;
  body: string;
  bodyHi?: string;
  published: boolean;
  createdAt: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  name: string;
  mobile: string;
  email: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  concern: string;
  mode: string;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface KundliRequest {
  id: string;
  name: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  mobile: string;
  email: string;
  status: KundliStatus;
  createdAt: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  captionHi?: string;
  published: boolean;
  createdAt: string;
}

export interface PublicPayload {
  settings: SiteSettings;
  pandit: PanditProfile;
  services: ServiceItem[];
  testimonials: Testimonial[];
  articles: Article[];
  gallery?: GalleryImage[];
}
