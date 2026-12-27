"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Content } from "@/content/en";
import { Logo } from "./logo";

const sections = ["home", "work", "services", "contact"] as const;

type Language = {
  locale: string;
  name: string;
  shortName: string;
  href: string;
  current: boolean;
};

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

function LanguageMenu({ label, languages }: { label: string; languages: Language[] }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!details.current?.contains(event.target as Node))
        details.current?.removeAttribute("open");
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  const current = languages.find((language) => language.current);
  if (!current) return null;
  return (
    <details
      ref={details}
      className="group relative text-sm"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.currentTarget.removeAttribute("open");
        event.currentTarget.querySelector("summary")?.focus();
      }}
      onBlur={(event) => {
        // Tabbing past the last language closes the list.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
          event.currentTarget.removeAttribute("open");
      }}
    >
      <summary className="flex h-10 cursor-pointer list-none items-center gap-1.5 border border-white/40 px-3 transition-colors hover:bg-white/15 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
        <span className="sr-only">
          {label}: {current.name}
        </span>
        <span aria-hidden>{current.shortName}</span>
        <ChevronDown
          className="size-4 transition-transform group-open:rotate-180"
          strokeWidth={1.5}
          aria-hidden
        />
      </summary>
      <ul className="absolute end-0 top-full mt-2 min-w-36 border border-white/25 bg-charcoal py-1">
        {languages.map(({ locale, name, href, current }) => (
          <li key={locale}>
            <a
              href={href}
              lang={locale}
              hrefLang={locale}
              aria-current={current ? "page" : undefined}
              className="block px-4 py-2.5 transition-colors hover:bg-white/15 focus-visible:-outline-offset-2 focus-visible:outline-gold aria-[current]:text-gold"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Header({
  content,
  languages,
}: {
  content: Content["nav"];
  languages: Language[];
}) {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<string>("home");
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 40,
    () => false,
  );

  useEffect(() => {
    // A section is active while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // The full menu needs the desktop width, so an open mobile menu closes there.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => menu.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const current = (id: string) => (active === id ? "true" : undefined);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 text-white transition-colors duration-500 ${
        scrolled ? "bg-charcoal/92 backdrop-blur-md" : ""
      }`}
    >
      <div
        className={`flex items-center justify-between px-gutter transition-[height] duration-500 ${
          scrolled ? "h-16" : "h-20 lg:h-24"
        }`}
      >
        <a href="#home" className="focus-visible:outline-gold">
          <Logo className="h-9 lg:h-11" />
        </a>
        <div className="flex items-center gap-2 lg:gap-8">
          <nav aria-label={content.label} className="hidden gap-9 text-[0.94rem] lg:flex">
            {sections.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current(id)}
                className="group relative py-2 text-white/85 transition-colors hover:text-white aria-[current]:text-white"
              >
                {content[id]}
                <span className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gold transition-transform duration-500 ease-glide group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
              </a>
            ))}
          </nav>
          <LanguageMenu label={content.language} languages={languages} />
          <a
            href="#contact"
            className="hidden bg-gold px-6 py-3 text-[0.94rem] font-medium text-charcoal transition-colors hover:bg-white focus-visible:outline-gold lg:block"
          >
            {content.quote}
          </a>
          <button
            type="button"
            aria-label={content.openMenu}
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
            className="-me-3 grid size-12 place-items-center lg:hidden"
          >
            <Menu strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label={content.label}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-white open:flex open:flex-col"
      >
        <div className="flex h-20 shrink-0 items-center justify-between px-gutter">
          <Logo />
          <button
            type="button"
            aria-label={content.closeMenu}
            onClick={() => menu.current?.close()}
            className="-me-3 grid size-12 place-items-center"
          >
            <X strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <nav
          aria-label={content.label}
          className="flex grow flex-col justify-center px-gutter"
        >
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current(id)}
              onClick={() => menu.current?.close()}
              className="display-type border-b border-white/15 py-5 text-4xl aria-[current]:text-gold"
            >
              {content[id]}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 flex-col px-gutter pb-8">
          <a
            href="#contact"
            onClick={() => menu.current?.close()}
            className="bg-gold py-4 text-center font-medium text-charcoal"
          >
            {content.quote}
          </a>
        </div>
      </dialog>
    </header>
  );
}
