"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Category, Content } from "@/content/en";
import type { Project as ProjectData } from "@/data/projects";
import { galleryRows } from "@/lib/gallery-rows";
import { Lightbox } from "./lightbox";
import { Reveal } from "./motion";

export type Project = Omit<ProjectData, "title"> & { title: string };

const PAGE_SIZE = 8;
const ratio = ({ image }: Project) => image.width / image.height;

export function Work({
  content,
  projects,
}: {
  content: Content["work"];
  projects: Project[];
}) {
  const [category, setCategory] = useState<Category>("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const matching =
    category === "all"
      ? projects
      : projects.filter((project) => project.category === category);
  const rows = galleryRows(matching.slice(0, limit), ratio);

  return (
    <section id="work" className="bg-warm pt-24 md:pt-36">
      <div className="px-gutter">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display-type text-[clamp(2.75rem,7vw,6.5rem)] lg:col-span-8">
            {content.title}
          </h2>
          <p className="max-w-[38ch] text-lg text-graphite lg:col-span-4">
            {content.subtitle}
          </p>
        </Reveal>
        <div
          role="group"
          aria-label={content.filterLabel}
          className="mt-12 flex flex-wrap gap-x-8 gap-y-1 border-b border-charcoal/20 md:mt-20"
        >
          {(Object.keys(content.categories) as Category[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => {
                setCategory(key);
                setLimit(PAGE_SIZE);
              }}
              className="-mb-px border-b-2 border-transparent py-3.5 text-graphite transition-colors hover:text-charcoal aria-pressed:border-charcoal aria-pressed:font-medium aria-pressed:text-charcoal"
            >
              {content.categories[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Small screens wrap freely, wider ones use the computed rows. */}
      <div
        key={category}
        className="mt-1.5 flex flex-wrap gap-1.5 md:flex-col md:flex-nowrap"
      >
        {rows.map((row) => (
          <div key={row[0].id} className="contents md:flex md:gap-1.5">
            {row.map((project) => {
              const r = ratio(project);
              return (
                <div
                  key={project.id}
                  style={{ "--r": r } as React.CSSProperties}
                  className={`md:flex-[var(--r)_1_0%] ${
                    r > 1 ? "basis-full" : "grow basis-[40%]"
                  }`}
                >
                  <Reveal>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(matching.indexOf(project))}
                      aria-label={`${project.video ? content.playVideo : content.viewImage}: ${project.title}, ${content.categories[project.category]}`}
                      className={`group relative block w-full overflow-hidden bg-silver focus-visible:z-10 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold md:aspect-[var(--r)] md:max-h-[92svh] ${
                        r > 1 ? "aspect-[var(--r)]" : "aspect-3/4"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        placeholder="blur"
                        sizes={
                          r > 1
                            ? "(min-width: 48rem) 65vw, 100vw"
                            : "(min-width: 48rem) 34vw, 60vw"
                        }
                        className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-105"
                      />
                      {project.video && (
                        <span className="absolute inset-0 m-auto grid size-16 place-items-center border border-white/80 bg-charcoal/45 text-white transition-colors group-hover:bg-gold group-hover:text-charcoal">
                          <Play className="size-5 fill-current" strokeWidth={0} aria-hidden />
                        </span>
                      )}
                      {/* The caption slides up like a sill. Touch screens always show it. */}
                      <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-baseline justify-between gap-x-6 bg-charcoal/88 px-4 py-3 text-start text-sm text-white transition-transform duration-500 ease-glide md:px-5 md:py-4 md:text-base [@media(hover:hover)]:translate-y-full [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-visible:translate-y-0">
                        <span className="font-medium">{project.title}</span>
                        <span className="text-silver">
                          {content.categories[project.category]}
                        </span>
                      </span>
                    </button>
                  </Reveal>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {matching.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE_SIZE)}
          className="display-type mt-1.5 block w-full bg-silver py-10 text-2xl transition-colors duration-500 hover:bg-charcoal hover:text-white md:text-3xl"
        >
          {content.loadMore}
        </button>
      )}

      {openIndex !== null && (
        <Lightbox
          content={content}
          projects={matching}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
