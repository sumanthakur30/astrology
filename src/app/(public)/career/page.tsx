import type { Metadata } from "next";
import { TopicPage } from "@/components/site/TopicPage";
import { getLocale } from "@/lib/i18n/locale-server";
import { topicCopy } from "@/lib/i18n/topics";

export const metadata: Metadata = {
  title: "Career Guidance",
  description: "Job, promotion and career direction — traditional Jyotish-based guidance at JhaAstro.",
  alternates: { canonical: "/career" },
};

export const dynamic = "force-dynamic";

export default async function CareerPage() {
  const locale = await getLocale();
  return <TopicPage {...topicCopy("career", locale)} />;
}
