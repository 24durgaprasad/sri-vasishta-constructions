"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircleQuestion } from "lucide-react";
import type { Project } from "@/data/types";
import type { QaItem } from "@/data/types";

type Props = {
  project: Project;
  items?: QaItem[];
};

type Status = "idle" | "sending" | "sent" | "error";

export function QaSection({ project, items }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const answered = items ?? [];

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: project.id,
          question: data.get("question"),
          company: data.get("company") ?? "",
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
      setError("Could not reach the server. Please try again shortly.");
    }
  };

  return (
    <div>
      {answered.length > 0 ? (
        <div>
          <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {answered.map((item) => (
              <li
                key={item.question}
                className="rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-bronze-500 font-head text-sm font-extrabold text-white"
                  >
                    Q
                  </span>
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-cream-200 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-700">
                      For project
                    </span>
                    <p className="mt-2 font-head text-[0.95rem] font-bold leading-snug text-ink-950">
                      Q: {item.question}
                    </p>
                  </div>
                </div>
                <p className="mt-4 border-t border-ink-800/10 pt-4 text-sm leading-relaxed text-ink-700">
                  A: {item.answer}
                </p>
                <p className="mt-3 text-xs text-ink-500">
                  Answered {item.answeredAgo}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-ink-500">
            Disclaimer: please verify the answers above with the developer before
            making a decision. We do not take responsibility for discrepancies in
            the information provided.
          </p>
        </div>
      ) : (
        <p className="flex items-start gap-3 rounded-[2rem] border border-dashed border-ink-800/20 bg-white px-6 py-6 text-sm text-ink-600">
          <MessageCircleQuestion className="mt-0.5 size-5 shrink-0 text-bronze-500" aria-hidden="true" />
          No questions answered yet for {project.name}. Ask the first one below
          and our team will get it answered.
        </p>
      )}

      <form
        className="relative mt-8 rounded-[2rem] border border-ink-800/10 bg-ink-800 p-6 text-white sm:p-9 lg:rounded-[2.5rem]"
        onSubmit={onSubmit}
      >
        <label
          htmlFor="qa-question"
          className="block font-head text-xl font-extrabold tracking-[-0.02em] sm:text-2xl"
        >
          Have any question? <span className="text-glow">Ask here</span>
        </label>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            id="qa-question"
            name="question"
            required
            minLength={10}
            placeholder={`Ask about ${project.name}…`}
            className="min-h-14 w-full flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm text-white placeholder:text-white/50 transition-all duration-300 hover:border-white/40 focus:border-glow focus:bg-white/15 focus:outline-none focus-visible:ring-4 focus-visible:ring-glow/25"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex min-h-14 shrink-0 items-center justify-between gap-3 rounded-full bg-bronze-500 py-1.5 pl-7 pr-1.5 text-base font-medium text-white transition-colors duration-300 hover:bg-bronze-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{status === "sending" ? "Sending…" : "Ask question"}</span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-bronze-600 transition-transform duration-500 ease-out group-hover:rotate-45">
              <ArrowUpRight className="size-5" strokeWidth={2} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div className="mt-4">
          {/* Honeypot — hidden from real users */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="qa-company">Company</label>
            <input
              id="qa-company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <p aria-live="polite" className="text-sm">
            {status === "sent" ? (
              <span className="inline-flex items-start gap-2 font-medium text-white">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-glow" aria-hidden="true" />
                Thanks — your question is with our team. Questions are answered
                and appear here once reviewed.
              </span>
            ) : null}
            {status === "error" ? (
              <span className="font-medium text-red-300">{error}</span>
            ) : null}
            {status === "idle" || status === "sending" ? (
              <span className="text-xs text-white/65">
                Get answers to your unanswered questions.
              </span>
            ) : null}
          </p>
        </div>
      </form>
    </div>
  );
}
