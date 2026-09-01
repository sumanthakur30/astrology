import type { Metadata } from "next";
import { TopicPage } from "@/components/site/TopicPage";
import { getLocale } from "@/lib/i18n/locale-server";
import { topicCopy } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "Kundli Milan",
  description: "Matching two birth charts — simple language, no guaranteed match outcome.",
  alternates: { canonical: "/kundli-milan" },
};

export const dynamic = "force-dynamic";

export default async function KundliMilanPage() {
  const locale = await getLocale();
  return <TopicPage {...topicCopy("milan", locale)} />;
}
