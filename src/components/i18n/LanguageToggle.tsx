"use client";

import { useRouter } from "next/navigation";
import { LANG_COOKIE, type Locale } from "@/lib/i18n/locale";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();

  function setLang(next: Locale) {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button type="button" className={locale === "hi" ? "on" : ""} onClick={() => setLang("hi")}>
        हिन्दी
      </button>
      <button type="button" className={locale === "en" ? "on" : ""} onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}
