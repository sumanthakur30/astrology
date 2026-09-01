export const LANG_COOKIE = "jhaastro_lang";
export type Locale = "hi" | "en";

export function parseLocale(value: string | undefined | null): Locale {
  return value === "en" ? "en" : "hi";
}
