/**
 * Locale configuration. To add a language:
 * 1. add its code to `locales`,
 * 2. add a dictionary in `src/i18n/dictionaries/<code>.ts`,
 * 3. add translated content in `src/content/<code>/`.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { label: string; flag: string; hrefLang: string }> = {
  en: { label: "English", flag: "EN", hrefLang: "en" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
