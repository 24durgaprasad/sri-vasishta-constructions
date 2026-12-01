"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, MapPin, Phone } from "lucide-react";
import type { Project } from "@/data/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

const labelClass =
  "block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-600";
const fieldClass =
  "mt-2 min-h-12 w-full rounded-full border border-ink-800/15 bg-cream-200/70 px-5 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-300 hover:border-ink-800/30 focus:border-bronze-500 focus:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-bronze-500/20";

export function EnquiryForm({ project }: { project: Project }) {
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
          topic: "enquiry",
          project: project.name,
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email") ?? "",
          configuration: data.get("configuration") ?? "",
          message: `Enquiry about ${project.name}, ${project.locality}`,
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
      setError("Could not reach the server. Please call our sales team instead.");
    }
  };

  return (
    <div className="mx-auto max-w-[87.5rem] overflow-hidden rounded-[2.5rem] bg-ink-800 px-6 py-14 text-white sm:px-12 lg:rounded-[3.5rem] lg:px-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <Eyebrow tone="light">Enquire now</Eyebrow>
          <h2
            id="enquiry-heading"
            className="mt-5 font-head text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
          >
            Ask for
            <br />
            <span className="text-glow">details.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
            Our sales team will get back to you with current availability and pricing
            for {project.name}.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-white/10 text-glow">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              {project.locality}, {project.city}
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center gap-3 transition-colors hover:text-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
              >
                <span className="grid size-10 place-items-center rounded-full bg-white/10 text-glow">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                {site.phone}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            className="relative grid gap-5 rounded-[2.5rem] bg-white p-6 text-ink-900 shadow-2xl sm:grid-cols-2 sm:p-9"
            onSubmit={onSubmit}
            aria-labelledby="enquiry-heading"
          >
            <div>
              <label htmlFor="enq-name" className={labelClass}>
                Full name
              </label>
              <input
                id="enq-name"
                name="name"
                required
                autoComplete="name"
                className={fieldClass}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="enq-phone" className={labelClass}>
                Phone
              </label>
              <input
                id="enq-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                className={fieldClass}
                placeholder="+91"
              />
            </div>
            <div>
              <label htmlFor="enq-email" className={labelClass}>
                Email
              </label>
              <input
                id="enq-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={fieldClass}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="enq-interest" className={labelClass}>
                Configuration
              </label>
              <div className="relative">
                <select
                  id="enq-interest"
                  name="configuration"
                  defaultValue={project.bhks[0]}
                  className={`${fieldClass} block appearance-none pr-12`}
                >
                  {project.bhks.map((bhk) => (
                    <option key={bhk} value={bhk}>
                      {bhk}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-ink-600"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Honeypot — hidden from real users */}
            <div
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="enq-company">Company</label>
              <input
                id="enq-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex min-h-14 w-full items-center justify-between gap-3 rounded-full bg-bronze-500 py-1.5 pl-7 pr-1.5 text-base font-medium text-white transition-colors duration-300 hover:bg-bronze-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-start"
              >
                <span>{status === "sending" ? "Sending…" : "Send enquiry"}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-bronze-600 transition-transform duration-500 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="size-5" strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
            </div>

            <div aria-live="polite" className="sm:col-span-2">
              {status === "sent" ? (
                <p className="flex items-start gap-3 rounded-2xl border border-bronze-500/30 bg-bronze-500/10 px-4 py-3 text-sm font-medium text-ink-900">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-bronze-600" aria-hidden="true" />
                  Thanks — your enquiry is with our team. We will call you with
                  current availability and pricing.
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </p>
              ) : null}
              {status === "idle" || status === "sending" ? (
                <p className="text-xs text-ink-500">
                  We use your number only to reply about {project.name}.
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
