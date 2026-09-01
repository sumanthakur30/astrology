import { getArticles, getPandit, getServices, getSettings, getTestimonials } from "./store";
import type { PublicPayload } from "./types";

export async function getPublicPayload(): Promise<PublicPayload> {
  const [settings, pandit, services, testimonials, articles] = await Promise.all([
    getSettings(),
    getPandit(),
    getServices(),
    getTestimonials(),
    getArticles(),
  ]);
  return {
    settings,
    pandit,
    services: services.filter((s) => s.published),
    testimonials: testimonials.filter((t) => t.published),
    articles: articles.filter((a) => a.published),
  };
}
