import type { Metadata, Viewport } from "next";
import {
  Heebo,
  IBM_Plex_Sans_Arabic,
  Inter,
  Manrope,
} from "next/font/google";
import { notFound } from "next/navigation";
import { MotionProvider } from "@/components/motion";
import { site } from "@/config/site";
import { getContent, getDir, isEnabledLocale, localePath } from "@/lib/i18n";
import "../globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
// Hebrew is the default language, so only its font and the logo's are preloaded.
// Arabic and Hebrew skip the Arial fallback, which would otherwise catch Latin text.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  preload: false,
  adjustFontFallback: false,
});
const hebrew = Heebo({
  subsets: ["hebrew"],
  variable: "--font-hebrew",
  adjustFontFallback: false,
});

export const generateStaticParams = () =>
  site.locales.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#141414" };

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) return {};
  const { title, description } = getContent(lang).meta;
  const url = localePath(lang);
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        site.locales.map((locale) => [locale, localePath(locale)]),
      ),
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang,
      title,
      description,
      url,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={getDir(lang)}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${arabic.variable} ${hebrew.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
