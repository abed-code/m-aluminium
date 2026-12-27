import type { Locale, Localized } from "@/lib/i18n";

/**
 * All business information lives here.
 *
 * PLACEHOLDERS: phone, whatsapp, email, address, hours and social links are not
 * real. Replace them, then set `detailsVerified` to true. Until then no
 * LocalBusiness structured data is published, so search engines never see
 * made-up details.
 */
export const site = {
  name: "M-Aluminium",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  /** Add "ar" and "he" once a native speaker has approved content/ar.ts and content/he.ts. */
  locales: ["en"] as Locale[],

  detailsVerified: false,
  phone: "+000 00 000 0000",
  /** International format, digits only. */
  whatsapp: "000000000000",
  email: "hello@example.com",
  address: {
    en: "Business address to be added",
    ar: "سيُضاف عنوان العمل",
    he: "כתובת העסק תתווסף",
  } satisfies Localized as Localized,
  hours: {
    en: "Working hours to be added",
    ar: "ستُضاف ساعات العمل",
    he: "שעות הפעילות יתווספו",
  } satisfies Localized as Localized,
  /** Schema.org format, for example ["Mo-Fr 08:00-17:00"]. */
  openingHours: [] as string[],
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",

  /** Optional muted background video, for example "/videos/hero.mp4". The photo stays as the fallback. */
  heroVideo: undefined as string | undefined,
};

export const telHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
export const whatsappHref = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
