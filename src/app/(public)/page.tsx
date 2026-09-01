import { HomePage } from "@/components/home/HomePage";
import { getPublicPayload } from "@/lib/public";
import { getLocale } from "@/lib/i18n/locale-server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [data, locale] = await Promise.all([getPublicPayload(), getLocale()]);
  return <HomePage data={data} locale={locale} />;
}
