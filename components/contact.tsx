import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import aboutImage from "@/assets/about.jpg";
import { site, whatsappHref } from "@/config/site";
import type { Content } from "@/content/en";
import { localize, type Locale } from "@/lib/i18n";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { Reveal } from "./motion";

const external = { target: "_blank", rel: "noopener noreferrer" };

export function InstagramLink({ className }: { className: string }) {
  return (
    <a href={site.instagram} {...external} aria-label="Instagram" className={className}>
      <InstagramIcon className="size-5" />
    </a>
  );
}

function Detail({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-x-6 border-t border-charcoal/15 py-4">
      <dt className="flex items-center gap-2.5 text-graphite/80 [&>svg]:size-4.5">
        {icon}
        {label}
      </dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

export function Contact({
  content: contact,
  locale,
}: {
  content: Content["contact"];
  locale: Locale;
}) {
  const whatsapp = whatsappHref(contact.whatsappMessage);
  const link = "underline-offset-4 hover:underline";

  return (
    <section id="contact" className="bg-white px-gutter py-24 md:py-36">
      <Reveal>
        <h2 className="display-type max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)]">
          {contact.title}
        </h2>
        <p className="mt-6 max-w-[42ch] text-lg text-graphite">
          {contact.subtitle}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-20 md:mt-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo className="h-14" />
          <dl className="mt-8 border-b border-charcoal/15">
            <Detail icon={<WhatsAppIcon />} label={contact.whatsapp}>
              <a href={whatsapp} {...external} dir="ltr" className={link}>
                +{site.whatsapp}
              </a>
            </Detail>
            <Detail icon={<MapPin strokeWidth={1.5} />} label={contact.address}>
              {localize(site.address, locale)}
            </Detail>
            <Detail icon={<Clock strokeWidth={1.5} />} label={contact.hours}>
              {localize(site.hours, locale)}
            </Detail>
          </dl>
          <a
            href={whatsapp}
            {...external}
            className="mt-8 flex items-center justify-center gap-3 bg-charcoal px-8 py-5 text-lg font-medium text-white transition-colors hover:bg-gold hover:text-charcoal"
          >
            <WhatsAppIcon className="size-6" />
            {contact.whatsappCta}
          </a>
          <InstagramLink className="mt-6 grid size-12 place-items-center border border-charcoal/25 transition-colors hover:bg-charcoal hover:text-white" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Image
              src={aboutImage}
              alt={contact.about.imageAlt}
              placeholder="blur"
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="w-full"
            />
            <h3 className="display-type mt-8 text-3xl md:text-4xl">
              {contact.about.title}
            </h3>
            {contact.about.text.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-[58ch] text-lg leading-relaxed text-graphite"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
