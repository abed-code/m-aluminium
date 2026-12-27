"use client";

import { Pause, Play } from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState, type ReactNode } from "react";

export function HeroParallax({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) =>
    reduced ? 0 : Math.min(value, 1600) * 0.28,
  );
  return (
    <m.div className="absolute inset-0" style={{ y }}>
      {children}
    </m.div>
  );
}

export function HeroVideo({
  src,
  pause,
  play,
}: {
  src: string;
  pause: string;
  play: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  return (
    <div className="motion-reduce:hidden">
      <video
        ref={video}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        aria-label={playing ? pause : play}
        onClick={() =>
          playing ? video.current?.pause() : video.current?.play()
        }
        className="absolute end-gutter top-28 z-10 grid size-11 place-items-center border border-white/50 bg-charcoal/50"
      >
        {playing ? (
          <Pause className="size-4" aria-hidden />
        ) : (
          <Play className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
}
