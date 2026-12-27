import { site } from "@/config/site";

/** Placeholder mark: a window frame with an M for glazing bars. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      dir="ltr"
      className={`inline-flex items-center whitespace-nowrap gap-[0.55em] font-display font-semibold tracking-tight ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
        className="size-[1.35em] shrink-0"
      >
        <path d="M2 2h20v20H2zM6.5 22V7.5l5.5 7 5.5-7V22" />
      </svg>
      {site.name}
    </span>
  );
}
