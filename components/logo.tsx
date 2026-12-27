import { site } from "@/config/site";
import { handles, mark, tagline, wordmark } from "./logo-paths";

/** The complete logo, stacked. For large sizes. */
export function StackedLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="56 26 506 389"
      fill="currentColor"
      role="img"
      aria-label={site.name}
      className={className}
    >
      <path fill="none" stroke="currentColor" strokeWidth="4.8" d={mark} />
      <path d={handles} />
      <path fillRule="evenodd" d={wordmark} />
      <path d={tagline} />
    </svg>
  );
}

/** Symbol and name side by side, with heavier lines so it stays clear when small. */
export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 964 250"
      fill="currentColor"
      role="img"
      aria-label={site.name}
      className={`w-auto shrink-0 ${className}`}
    >
      <g transform="translate(-219 -24)">
        <path fill="none" stroke="currentColor" strokeWidth="9" d={mark} />
        <path d={handles} />
      </g>
      <path
        fillRule="evenodd"
        d={wordmark}
        transform="translate(150 -363) scale(1.45)"
      />
    </svg>
  );
}
