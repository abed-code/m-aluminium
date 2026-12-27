import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import { site } from "@/config/site";
import type { Content } from "@/content/en";
import { InstagramLink } from "./contact";
import { Logo } from "./logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ content }: { content: Content["footer"] }) {
  const square =
    "grid size-12 place-items-center border border-white/25 transition-colors hover:bg-white hover:text-charcoal";
  return (
    <footer className="bg-charcoal px-gutter pt-16 pb-24 text-white md:pb-12">
      <div className="flex flex-wrap items-center justify-between gap-8">
        <Logo className="h-12" />
        <div className="flex gap-2">
          <InstagramLink className={square} />
          <a href="#home" aria-label={content.top} className={square}>
            <ArrowUp className="size-5" strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </div>
      <p className="mt-12 text-sm text-silver">
        © {await currentYear()} {site.name}. {content.rights}
      </p>
      <p lang="en" dir="ltr" className="mt-8 text-center text-sm text-silver">
        Designed by{" "}
        <a
          href="https://www.hadiab.com"
          target="_blank"
          rel="noopener"
          className="inline-block py-1 text-white underline underline-offset-4 transition-colors hover:text-gold"
        >
          Abdalhadi
        </a>
      </p>
    </footer>
  );
}
