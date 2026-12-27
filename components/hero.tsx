import Image from "next/image";
import heroImage from "@/assets/hero.jpg";
import { site } from "@/config/site";
import type { Content } from "@/content/en";
import { HeroParallax, HeroVideo } from "./hero-media";
import { StackedLogo } from "./logo";

const enter = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero({ content }: { content: Content["hero"] }) {
  return (
    <section
      id="home"
      className="hero relative flex min-h-svh flex-col justify-end overflow-hidden pt-24 lg:pt-28 bg-charcoal text-white"
    >
      <HeroParallax>
        <Image
          src={heroImage}
          alt=""
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="max(100vw, 150svh)"
          className="hero-zoom object-cover object-[68%_50%]"
        />
        {site.heroVideo && (
          <HeroVideo src={site.heroVideo} pause={content.pause} play={content.play} />
        )}
      </HeroParallax>
      <div className="pointer-events-none absolute inset-0 bg-charcoal/25" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-charcoal/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-charcoal/90 to-transparent" />
      <div aria-hidden className="door door-left" />
      <div aria-hidden className="door door-right" />

      <div className="relative px-gutter pb-24 sm:pb-16 md:pb-14">
        <h1>
          <span className="hero-in block" style={enter(1)}>
            <StackedLogo className="w-[min(62vw,28svh)] md:w-[min(36svh,26rem)]" />
          </span>
          <span
            className="hero-in display-type mt-5 block max-w-[11ch] text-[clamp(2.5rem,min(7vw,12.5svh),7rem)] md:mt-9"
            style={enter(1.12)}
          >
            {content.slogan}
          </span>
        </h1>
        <div
          className="hero-in mt-5 flex flex-col gap-5 md:gap-7 md:mt-10 lg:flex-row lg:items-end lg:justify-between"
          style={enter(1.3)}
        >
          <p className="max-w-[30ch] text-lg text-white/90 md:text-xl">
            {content.text}
          </p>
          <div className="flex flex-col gap-3 whitespace-nowrap sm:flex-row lg:me-36">
            <a
              href="#contact"
              className="bg-gold px-8 py-4 text-center font-medium text-charcoal transition-colors hover:bg-white focus-visible:outline-gold sm:order-2"
            >
              {content.quote}
            </a>
            <a
              href="#work"
              className="border border-white/60 px-8 py-4 text-center font-medium transition-colors hover:border-white hover:bg-white hover:text-charcoal"
            >
              {content.work}
            </a>
          </div>
        </div>
      </div>
      <a
        href="#work"
        aria-label={content.scroll}
        className="absolute inset-x-0 bottom-0 mx-auto flex h-10 w-6 justify-center lg:end-[calc(var(--gutter)+5rem)] lg:start-auto lg:mx-0 lg:h-28"
      >
        <span className="h-full w-px overflow-hidden bg-white/30">
          <span className="scroll-cue block h-full bg-gold" />
        </span>
      </a>
    </section>
  );
}
