"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import { useState } from "react";
import { whatsappHref } from "@/config/site";
import type { Content } from "@/content/en";
import { serviceIds, serviceImages, type ServiceId } from "@/data/services";
import { ServiceIcon } from "./icons";
import { Reveal } from "./motion";

export function Services({
  content,
  whatsappMessage,
}: {
  content: Content["services"];
  whatsappMessage: string;
}) {
  const [active, setActive] = useState<ServiceId>("windows");

  return (
    <section id="services" className="bg-charcoal text-white">
      <div className="lg:grid lg:grid-cols-12">
        {/* Wide screens: one large photo follows the service being read. */}
        <div aria-hidden className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-0 h-svh overflow-hidden">
            {serviceIds.map((id) => (
              <Image
                key={id}
                src={serviceImages[id]}
                alt=""
                fill
                placeholder="blur"
                sizes="42vw"
                className={`object-cover transition-[opacity,scale] duration-1000 ease-glide ${
                  active === id ? "opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="px-gutter py-24 md:py-36 lg:col-span-7 lg:ps-[6vw]">
          <Reveal>
            <h2 className="display-type text-[clamp(2.75rem,5.6vw,5.5rem)]">
              {content.title}
            </h2>
            <p className="mt-6 max-w-[38ch] text-lg text-silver">
              {content.subtitle}
            </p>
          </Reveal>
          <ul className="mt-16 md:mt-24">
            {serviceIds.map((id) => {
              const { title, text } = content.items[id];
              return (
                <m.li
                  key={id}
                  onViewportEnter={() => setActive(id)}
                  viewport={{ margin: "-45% 0px -45% 0px" }}
                  onMouseEnter={() => setActive(id)}
                  onFocus={() => setActive(id)}
                  className="group relative"
                >
                  <m.span
                    data-reveal
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.7, 0, 0.15, 1] }}
                    className="absolute inset-x-0 top-0 h-px bg-white/25 ltr:origin-left rtl:origin-right"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gold transition-transform duration-700 ease-glide group-focus-within:scale-x-100 group-hover:scale-x-100 ltr:origin-left rtl:origin-right"
                  />
                  <Reveal delay={0.1} className="py-10 md:py-12">
                    <Image
                      src={serviceImages[id]}
                      alt=""
                      placeholder="blur"
                      sizes="(min-width: 64rem) 1px, 100vw"
                      className="mb-8 aspect-16/10 w-full object-cover lg:hidden"
                    />
                    <div className="grid grid-cols-[auto_1fr] gap-x-6 md:gap-x-10">
                      <ServiceIcon
                        id={id}
                        className="size-14 text-silver transition-colors duration-500 group-hover:text-gold md:size-20"
                      />
                      <div>
                        <h3 className="font-display text-2xl font-semibold tracking-tight md:text-[2rem] rtl:tracking-normal">
                          {title}
                        </h3>
                        <p className="mt-3 max-w-[46ch] leading-relaxed text-white/75">
                          {text}
                        </p>
                        <a
                          href={whatsappHref(`${whatsappMessage}\n${title}`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${content.cta}: ${title}`}
                          className="mt-5 inline-block border-b border-gold py-1.5 font-medium text-gold transition-colors hover:border-white hover:text-white"
                        >
                          {content.cta}
                        </a>
                      </div>
                    </div>
                  </Reveal>
                </m.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
