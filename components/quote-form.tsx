"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { requestQuote } from "@/app/actions";
import { whatsappHref } from "@/config/site";
import type { Content } from "@/content/en";
import {
  quoteSchema,
  serviceIds,
  type Quote,
  type ServiceId,
} from "@/lib/quote-schema";

const SELECT_SERVICE = "quote:service";

/** Preselects a service in the form, wherever it is on the page. */
export const selectService = (id: ServiceId) =>
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE, { detail: id }));

type Status = "idle" | "sent" | "failed" | "limited";

export function QuoteForm({
  content,
  serviceNames,
}: {
  content: Content["contact"]["form"];
  serviceNames: Record<string, string>;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [fallbackHref, setFallbackHref] = useState("");
  const mountedAt = useRef(0);
  const website = useRef<HTMLInputElement>(null);
  const success = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Quote>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  useEffect(() => {
    mountedAt.current = Date.now();
    const onSelect = (event: Event) => {
      setStatus("idle");
      setValue("service", (event as CustomEvent<ServiceId>).detail);
    };
    window.addEventListener(SELECT_SERVICE, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE, onSelect);
  }, [setValue]);

  useEffect(() => {
    if (status === "sent") success.current?.focus();
  }, [status]);

  const submit = handleSubmit(async (quote) => {
    setStatus("idle");
    const result = await requestQuote(quote, {
      website: website.current?.value ?? "",
      elapsed: Date.now() - mountedAt.current,
    }).catch(() => ({ ok: false, reason: "failed" }) as const);
    if (result.ok) {
      reset();
      setStatus("sent");
      return;
    }
    setFallbackHref(
      whatsappHref(
        [quote.name, quote.phone, quote.email, serviceNames[quote.service], quote.message]
          .filter(Boolean)
          .join("\n"),
      ),
    );
    setStatus(result.reason);
  });

  if (status === "sent")
    return (
      <div className="border-t-2 border-gold pt-8">
        <h3
          ref={success}
          tabIndex={-1}
          className="display-type text-4xl outline-none"
        >
          {content.successTitle}
        </h3>
        <p className="mt-4 text-lg text-graphite">{content.successText}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 border-b border-charcoal py-1.5 font-medium"
        >
          {content.again}
        </button>
      </div>
    );

  const field = (name: keyof Quote, hint?: string) => ({
    ...register(name),
    id: `quote-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [errors[name] && `quote-${name}-error`, hint].filter(Boolean).join(" ") ||
      undefined,
    className:
      "mt-2 block w-full border border-charcoal/50 bg-white px-4 py-3.5 text-base transition-colors hover:border-charcoal focus:border-charcoal focus:outline-2 focus:outline-offset-0 focus:outline-charcoal aria-invalid:border-danger",
  });
  const label = (name: keyof Quote) => (
    <label htmlFor={`quote-${name}`} className="font-medium">
      {content[name]}
    </label>
  );
  const error = (name: keyof Quote) =>
    errors[name] && (
      <p id={`quote-${name}-error`} className="mt-2 text-sm text-danger">
        {content.errors[name]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-7 sm:grid-cols-2">
      <div>
        {label("name")}
        <input type="text" autoComplete="name" required {...field("name")} />
        {error("name")}
      </div>
      <div>
        {label("phone")}
        <input type="tel" autoComplete="tel" required {...field("phone")} />
        {error("phone")}
      </div>
      <div>
        {label("email")}
        <input type="email" autoComplete="email" {...field("email")} />
        {error("email")}
      </div>
      <div>
        {label("service")}
        <select required defaultValue="" {...field("service")}>
          <option value="" disabled>
            {content.servicePlaceholder}
          </option>
          {serviceIds.map((id) => (
            <option key={id} value={id}>
              {serviceNames[id]}
            </option>
          ))}
        </select>
        {error("service")}
      </div>
      <div className="sm:col-span-2">
        {label("message")}
        <p id="quote-hint" className="mt-1 text-sm text-graphite">
          {content.messageHint}
        </p>
        <textarea rows={6} required {...field("message", "quote-hint")} />
        {error("message")}
      </div>

      {/* Spam trap: people never see this field, bots fill it in. */}
      <div aria-hidden className="absolute -z-10 size-px overflow-hidden opacity-0">
        <input ref={website} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-3 bg-gold px-8 py-5 text-lg font-medium transition-colors hover:bg-charcoal hover:text-white disabled:bg-silver disabled:text-charcoal"
        >
          {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
          {isSubmitting ? content.sending : content.submit}
        </button>
        <div role="alert">
          {(status === "failed" || status === "limited") && (
            <div className="mt-5 border-s-2 border-danger ps-4">
              <p>{content[status]}</p>
              <a
                href={fallbackHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block border-b border-charcoal py-1 font-medium"
              >
                {content.failedCta}
              </a>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
