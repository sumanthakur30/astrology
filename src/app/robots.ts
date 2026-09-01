import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/store";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    sitemap: `${settings.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
