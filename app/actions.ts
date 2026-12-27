"use server";

import { headers } from "next/headers";
import { site } from "@/config/site";
import { en } from "@/content/en";
import { quoteSchema } from "@/lib/quote-schema";

export type QuoteResult = { ok: true } | { ok: false; reason: "failed" | "limited" };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
// shortcut: the count is per server instance, move it to Vercel Firewall or Redis if spam gets through.
const recent = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...hits, now]);
  return false;
}

export async function requestQuote(
  input: unknown,
  check: { website: string; elapsed: number },
): Promise<QuoteResult> {
  // Suspected bots get a normal failure, so a real person who trips this still sees the WhatsApp fallback.
  const quote = quoteSchema.safeParse(input);
  if (!quote.success || check?.website || !(check?.elapsed >= MIN_FILL_MS))
    return { ok: false, reason: "failed" };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim();
  if (isLimited(ip ?? "unknown")) return { ok: false, reason: "limited" };

  const { RESEND_API_KEY, QUOTE_FROM_EMAIL, QUOTE_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_FROM_EMAIL || !QUOTE_TO_EMAIL) {
    console.error("Quote email is not configured. See .env.example.");
    return { ok: false, reason: "failed" };
  }

  const { name, phone, email, service, message } = quote.data;
  const serviceTitle = en.services.items[service].title;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${site.name} website <${QUOTE_FROM_EMAIL}>`,
        to: QUOTE_TO_EMAIL,
        reply_to: email || undefined,
        subject: `Quote request: ${serviceTitle}, ${name.replace(/\s+/g, " ")}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || "not given"}\nService: ${serviceTitle}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { ok: true };
    console.error("Resend rejected a quote email", response.status, await response.text());
  } catch (error) {
    console.error("Quote email failed", error);
  }
  return { ok: false, reason: "failed" };
}
