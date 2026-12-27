"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Content } from "@/content/en";
import type { Project } from "./work";

const SWIPE_PX = 50;

export function Lightbox({
  content,
  projects,
  index,
  onChange,
  onClose,
}: {
  content: Content["work"];
  projects: Project[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const project = projects[index];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const step = (by: number) =>
    onChange((index + by + projects.length) % projects.length);
  /** Moves towards a side of the screen, which means "back" or "on" depending on the reading direction. */
  const stepTowards = (side: "left" | "right") => {
    const rtl = document.documentElement.dir === "rtl";
    step((side === "right") === rtl ? -1 : 1);
  };

  const arrow =
    "grid size-12 place-items-center border border-white/40 transition-colors hover:bg-white hover:text-charcoal";

  return (
    <dialog
      ref={dialog}
      aria-label={content.lightbox}
      onClose={(event) => {
        // React unmounting also closes the dialog, only a real close should report back.
        if (event.currentTarget.isConnected) onClose();
      }}
      onKeyDown={(event) => {
        // Arrow keys on a video belong to its own controls.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowLeft") stepTowards("left");
        if (event.key === "ArrowRight") stepTowards("right");
      }}
      onTouchStart={(event) => {
        const { clientX, clientY } = event.touches[0];
        // Two fingers means pinch zoom, not a swipe.
        touch.current =
          event.touches.length === 1 ? { x: clientX, y: clientY } : null;
      }}
      onTouchEnd={(event) => {
        if (!touch.current || event.target instanceof HTMLVideoElement) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5)
          stepTowards(dx < 0 ? "right" : "left");
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-white open:flex open:flex-col"
    >
      <div className="flex shrink-0 justify-end p-3 md:p-5">
        <button
          type="button"
          aria-label={content.close}
          onClick={() => dialog.current?.close()}
          className={arrow}
        >
          <X strokeWidth={1.5} aria-hidden />
        </button>
      </div>
      <m.div
        key={project.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="relative min-h-0 grow"
      >
        {project.video ? (
          <video
            src={project.video}
            poster={project.image.src}
            aria-label={project.title}
            controls
            autoPlay
            muted
            playsInline
            className="absolute inset-0 size-full object-contain"
          />
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-contain"
          />
        )}
      </m.div>
      <div className="flex shrink-0 items-center justify-between gap-4 p-4 md:p-6">
        <p aria-live="polite">
          <span className="block font-medium md:text-lg">{project.title}</span>
          <span className="text-silver">
            {content.categories[project.category]}
          </span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label={content.previous}
            onClick={() => step(-1)}
            className={arrow}
          >
            <ChevronLeft className="rtl:-scale-x-100" strokeWidth={1.5} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={content.next}
            onClick={() => step(1)}
            className={arrow}
          >
            <ChevronRight className="rtl:-scale-x-100" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}
