import type { Locale } from "@/lib/i18n/locale";
import { t } from "@/lib/i18n/dictionary";

export function HeroArt({ locale }: { locale: Locale }) {
  const m = t(locale);
  return (
    <div className="card-ja relative overflow-hidden p-6 sm:p-8 min-h-[280px]">
      <svg viewBox="0 0 420 360" className="w-full h-auto" aria-hidden>
        <rect width="420" height="360" fill="#fbf7f0" />
        <circle cx="210" cy="170" r="118" fill="none" stroke="#e8dccb" strokeWidth="1.5" />
        <circle cx="210" cy="170" r="78" fill="none" stroke="#d8c4a4" strokeWidth="1" />
        <path d="M210 52 L210 288 M92 170 L328 170 M126 86 L294 254 M294 86 L126 254" stroke="#c9a56a" strokeWidth="0.8" opacity="0.7" />
        <polygon points="210,70 330,170 210,270 90,170" fill="none" stroke="#7a1f2b" strokeWidth="1.4" />
        <circle cx="210" cy="170" r="8" fill="#c45c26" />
        <path d="M68 300 C120 250, 180 310, 210 268 C240 310, 300 250, 352 300" fill="none" stroke="#b8892d" strokeWidth="1.5" />
        <ellipse cx="210" cy="304" rx="22" ry="8" fill="#7a1f2b" opacity="0.15" />
        <path d="M210 278 C198 292, 198 308, 210 318 C222 308, 222 292, 210 278 Z" fill="#c45c26" />
        <path d="M204 292 h12" stroke="#fbf7f0" strokeWidth="1.2" />
      </svg>
      <p className="mt-2 text-center text-sm text-muted">
        {m.heroCaption}
      </p>
    </div>
  );
}
