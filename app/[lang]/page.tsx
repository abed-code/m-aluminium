import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { WhatsAppIcon } from "@/components/icons";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { site, whatsappHref } from "@/config/site";
import { projects } from "@/data/projects";
import {
  getContent,
  isEnabledLocale,
  localeNames,
  localeShortNames,
  localePath,
  localize,
  type Locale,
} from "@/lib/i18n";

/** Only published once the business details in config/site.ts are real. */
function LocalBusinessData({ locale }: { locale: Locale }) {
  if (!site.detailsVerified) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    url: site.url,
    image: new URL("/en/opengraph-image.jpg", site.url).href,
    description: getContent(locale).meta.description,
    telephone: site.phone,
    email: site.email,
    address: localize(site.address, locale),
    openingHours: site.openingHours,
    sameAs: [site.instagram],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isEnabledLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <>
      <LocalBusinessData locale={lang} />
      <a
        href="#work"
        className="fixed start-4 top-4 z-50 -translate-y-24 bg-gold px-5 py-3 font-medium focus:translate-y-0"
      >
        {content.nav.skip}
      </a>
      <Header
        content={content.nav}
        languages={
          site.locales.length > 1
            ? site.locales.map((locale) => ({
                locale,
                name: localeNames[locale],
                shortName: localeShortNames[locale],
                href: localePath(locale),
                current: locale === lang,
              }))
            : []
        }
      />
      <main>
        <Hero content={content.hero} />
        <Work
          content={content.work}
          projects={projects.map((project) => ({
            ...project,
            title: localize(project.title, lang),
          }))}
        />
        <Services content={content.services} />
        <Contact content={content} locale={lang} />
        <a
          href={whatsappHref(content.contact.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={content.contact.whatsappCta}
          className="fixed end-4 bottom-4 z-30 grid size-14 place-items-center border border-silver/50 bg-charcoal text-white transition-colors hover:bg-gold hover:text-charcoal focus-visible:outline-gold md:end-6 md:bottom-6"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
