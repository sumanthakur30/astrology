import type { Metadata } from "next";
import { TopicPage } from "@/components/site/TopicPage";
import { getLocale } from "@/lib/i18n/locale-server";
import { topicCopy } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "Marriage Guidance",
  description: "Marriage timing, Kundli Milan and relationship — traditional interpretation at JhaAstro.",
  alternates: { canonical: "/marriage" },
};

export const dynamic = "force-dynamic";

export default async function MarriagePage() {
  const locale = await getLocale();
  return <TopicPage {...topicCopy("marriage", locale)} />;
}
