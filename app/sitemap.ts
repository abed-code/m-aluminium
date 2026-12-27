import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return site.locales.map((locale) => ({
    url: new URL(localePath(locale), site.url).href,
  }));
}
