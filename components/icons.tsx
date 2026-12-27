import type { ReactNode } from "react";
import type { ServiceId } from "@/lib/quote-schema";

// Lucide no longer ships brand logos.
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <path strokeWidth="2.2" strokeLinecap="round" d="M17.2 6.8h.01" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M14 21v-7.5h2.6l.4-3.1H14V8.5c0-.9.3-1.5 1.6-1.5H17V4.2A20 20 0 0 0 14.7 4C12.4 4 10.8 5.4 10.8 8v2.4H8.2v3.1h2.6V21z" />
    </svg>
  );
}

// Drawn the way architects draw elevations: dashed lines show how a panel opens.
const drawings: Record<ServiceId, ReactNode> = {
  windows: (
    <>
      <path d="M6 8h36v32H6zM9 11h13.5v26H9zM25.5 11H39v26H25.5z" />
      <path strokeDasharray="2 2" d="m9 11 13.5 13L9 37M39 11 25.5 24 39 37" />
    </>
  ),
  doors: (
    <>
      <path d="M4 43h40M12 43V5h24v38M15 43V8h18v35M29.5 24v5" />
      <path strokeDasharray="2 2" d="m33 8-18 17.5L33 43" />
    </>
  ),
  sliding: (
    <>
      <path d="M3 9h42v30H3zM6 12h19v24H6zM22 12h20v24H22z" />
      <path d="M29 24h8m-3-3 3 3-3 3" />
    </>
  ),
  pergolas: (
    <>
      <path d="M3 43h42M7 43V12h34v31M4 8h40v4H4zM10 43V12M38 43V12" />
      <path d="m13 19 4-4m1 4 4-4m1 4 4-4m1 4 4-4" />
    </>
  ),
  railings: (
    <>
      <path d="M3 41h42M3 11h42v3H3zM7 14v27M10 14v27M38 14v27M41 14v27M10 36h28" />
      <path d="M14 14v22M18 14v22M22 14v22M26 14v22M30 14v22M34 14v22" />
    </>
  ),
  custom: (
    <>
      <path d="M6 6h36v13H29v10h13v13H6V29h8V19H6z" />
      <path d="M10 10h28v5H10zM18 19h7v10h-7zM10 33h28v5H10z" />
    </>
  ),
};

export function ServiceIcon({ id, className }: { id: ServiceId; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
      className={className}
    >
      {drawings[id]}
    </svg>
  );
}
