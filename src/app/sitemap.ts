import type { MetadataRoute } from "next";
import { getArticles, getSettings } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings();
  const base = settings.siteUrl.replace(/\/$/, "");
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/kundli",
    "/consultation",
    "/puja",
    "/muhurat",
    "/kundli-milan",
    "/career",
    "/business",
    "/marriage",
    "/jyotish",
    "/articles",
    "/gallery",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/refund",
  ];
  const articles = (await getArticles()).filter((a) => a.published);
  return [
    ...staticPaths.map((p) => ({
      url: `${base}${p || "/"}`,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/articles/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
