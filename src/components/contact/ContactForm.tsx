"use client";

import { useState } from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";

const labelClass = "block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-600";
const fieldClass =
  "mt-2 w-full rounded-2xl border border-ink-800/15 bg-white px-4 py-3.5 text-sm text-ink-900 transition placeholder:text-ink-400 hover:border-ink-800/30 focus:border-bronze-500 focus:outline-none focus:ring-4 focus:ring-bronze-500/15";

type Props = {
  topic?: "contact" | "rent" | "career";
  title?: string;
  description?: string;
  submitLabel?: string;
  includeMessage?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  messageRequired?: boolean;
};

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm({
  topic = "contact",
  title = "Send us a message",
  description = "Our team replies within one working day, on the number or email you share.",
  submitLabel = "Send message",
  includeMessage = true,
  messageLabel = "Message",
  messagePlaceholder = "What are you looking for?",
  messageRequired = true,
}: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email") ?? "",
          message: data.get("message") ?? "",
          company: data.get("company") ?? "",
          referer: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      const result: { ok?: boolean; error?: string } = await response.json();

      if (!response.ok || !result.ok) {
        setStatus("error");
        setError(result.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("Could not reach the server. Please call us instead.");
    }
  };


  return (
    <div className="rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card sm:p-10 lg:rounded-[2.5rem]">
      <h2 className="font-head text-2xl font-extrabold tracking-[-0.02em] text-ink-950 sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-700">{description}</p>

      <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={onSubmit}>
        <div>
          <label htmlFor={`${topic}-name`} className={labelClass}>
            Full name
          </label>
          <input
            id={`${topic}-name`}
            name="name"
            required
            minLength={2}
            autoComplete="name"
            className={fieldClass}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor={`${topic}-phone`} className={labelClass}>
            Phone
          </label>
          <input
            id={`${topic}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
            placeholder="+91"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${topic}-email`} className={labelClass}>
            Email <span className="normal-case tracking-normal text-ink-500">(optional)</span>
          </label>
          <input
            id={`${topic}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder="you@example.com"
          />
        </div>

        {includeMessage ? (
          <div className="sm:col-span-2">
            <label htmlFor={`${topic}-message`} className={labelClass}>
              {messageLabel}
            </label>
            <textarea
              id={`${topic}-message`}
              name="message"
              rows={4}
              required={messageRequired}
              minLength={messageRequired ? 10 : undefined}
              maxLength={1000}
              placeholder={messagePlaceholder}
              className={`${fieldClass} resize-y`}
            />
          </div>
        ) : null}

        {/* Honeypot — hidden from real users */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${topic}-company`}>Company</label>
          <input
            id={`${topic}-company`}
            name="company"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="sm:col-span-2">
          <PillButton
            type="submit"
            size="lg"
            disabled={status === "sending"}
            className="w-full justify-between sm:w-auto sm:justify-start disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : submitLabel}
          </PillButton>
        </div>

        <div aria-live="polite" className="sm:col-span-2">
          {status === "sent" ? (
            <p className="flex items-start gap-3 rounded-2xl border border-emerald-600/20 bg-emerald-50 px-4 py-3.5 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <span>
                Thanks — your message is with our team. We reply within one
                working day.
              </span>
            </p>
          ) : null}
          {status === "error" ? (
            <p className="flex items-start gap-3 rounded-2xl border border-red-600/20 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-800">
              <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : null}
          {status === "idle" || status === "sending" ? (
            <p className="text-xs text-ink-500">
              We use your number only to reply about property enquiries.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
