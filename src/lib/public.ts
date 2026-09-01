import { getArticles, getGallery, getPandit, getServices, getSettings, getTestimonials } from "./store";
import type { PublicPayload } from "./types";

export async function getPublicPayload(): Promise<PublicPayload> {
  const [settings, pandit, services, testimonials, articles, gallery] = await Promise.all([
    getSettings(),
    getPandit(),
    getServices(),
    getTestimonials(),
    getArticles(),
    getGallery(),
  ]);
  return {
    settings,
    pandit,
    services: services.filter((s) => s.published),
    testimonials: testimonials.filter((t) => t.published),
    articles: articles.filter((a) => a.published),
    gallery: gallery.filter((g) => g.published),
  };
}
