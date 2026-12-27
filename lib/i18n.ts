import { ar } from "@/content/ar";
import { en, type Content } from "@/content/en";
import { he } from "@/content/he";
import { site } from "@/config/site";

const contents = { en, ar, he } satisfies Record<string, Content>;

export type Locale = keyof typeof contents;

/** Text that differs by language. English is required and is the fallback. */
export type Localized = { en: string } & Partial<Record<Locale, string>>;

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
  he: "עברית",
};
export const localeShortNames: Record<Locale, string> = {
  en: "EN",
  ar: "عر",
  he: "עב",
};

export const isEnabledLocale = (value: string): value is Locale =>
  (site.locales as string[]).includes(value);

export const getContent = (locale: Locale): Content => contents[locale];
export const getDir = (locale: Locale) => (locale === "en" ? "ltr" : "rtl");
export const localize = (text: Localized, locale: Locale) =>
  text[locale] ?? text.en;
export const localePath = (locale: Locale) =>
  locale === site.defaultLocale ? "/" : `/${locale}`;
