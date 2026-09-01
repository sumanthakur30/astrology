import type { Metadata } from "next";
import { TopicPage } from "@/components/site/TopicPage";
import { getLocale } from "@/lib/i18n/locale-server";
import { topicCopy } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "Business Guidance",
  description: "Business start, expansion and partnership — Jyotish-based guidance, no guaranteed profit.",
  alternates: { canonical: "/business" },
};

export const dynamic = "force-dynamic";

export default async function BusinessPage() {
  const locale = await getLocale();
  return <TopicPage {...topicCopy("business", locale)} />;
}
