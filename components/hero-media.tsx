"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode } from "react";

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
