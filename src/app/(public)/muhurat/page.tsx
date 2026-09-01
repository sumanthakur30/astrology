import type { Metadata } from "next";
import { TopicPage } from "@/components/site/TopicPage";
import { getLocale } from "@/lib/i18n/locale-server";
import { topicCopy } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "Muhurat",
  description: "Auspicious timing — griha pravesh, marriage, shop. Traditional Jyotish.",
  alternates: { canonical: "/muhurat" },
};

export const dynamic = "force-dynamic";

export default async function MuhuratPage() {
  const locale = await getLocale();
  return <TopicPage {...topicCopy("muhurat", locale)} />;
}
