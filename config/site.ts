import type { Locale, Localized } from "@/lib/i18n";

/**
 * All business information lives here.
 *
 * PLACEHOLDERS: phone and email are not real. Replace them, then set
 * `detailsVerified` to true. Until then no LocalBusiness structured data is
 * published, so search engines never see made-up details.
 */
export const site = {
  name: "M-Aluminium",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  /** In the order the language toggle shows them. */
  locales: ["he", "ar", "en"] as Locale[],
  /** Served at "/". The others are served at "/ar", "/en" and so on. */
  defaultLocale: "he" as Locale,

  detailsVerified: false,
  phone: "+000 00 000 0000",
  /** International format, digits only. */
  whatsapp: "972526988182",
  email: "hello@example.com",
  address: {
    en: "Israel",
    ar: "إسرائيل",
    he: "ישראל",
  } satisfies Localized as Localized,
  hours: { en: "24/7" } as Localized,
  /** The same hours in Schema.org format. */
  openingHours: ["Mo-Su"],
  instagram: "https://www.instagram.com/m.aluminum_/",

  /** Optional muted background video, for example "/videos/hero.mp4". The photo stays as the fallback. */
  heroVideo: undefined as string | undefined,
};

export const telHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
export const whatsappHref = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
