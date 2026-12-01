"use client";

import { useRef } from "react";
import { Building2, Home, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Milestone = { period: string; title: string; body: string };

const icons = [Home, Building2, Sparkles];

export function AboutMilestones({ items }: { items: Milestone[] }) {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list.current, start: "top 60%", end: "bottom 65%", scrub: true },
          },
        );

        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0.3, x: 18 },
            {
              opacity: 1,
              x: 0,
              ease: "power2.out",
              scrollTrigger: { trigger: step, start: "top 78%", end: "top 55%", scrub: true },
            },
          );
          gsap.to(step.querySelector("[data-dot]"), {
            backgroundColor: "#ea580c",
            color: "#ffffff",
            scale: 1.08,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top 62%", end: "top 55%", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="road-heading" className="bg-white py-20 lg:py-32">
      <div className="mx-auto grid max-w-[87.5rem] gap-14 px-6 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Our journey</Eyebrow>
          <h2
            id="road-heading"
            className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
          >
            The road
            <br />
            <span className="text-bronze-500">so far.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-700">
            From a handful of referred family homes to gated communities and coastal high-rises,
            every chapter has grown on the word of the families before.
          </p>
        </div>

        <ol ref={list} className="relative space-y-14 pl-14 sm:pl-20 lg:space-y-24 lg:pt-6">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[1.35rem] top-0 w-px bg-ink-800/15 sm:left-[1.85rem]"
          />
          <span
            aria-hidden="true"
            data-line
            className="absolute bottom-0 left-[1.35rem] top-0 w-px origin-top bg-bronze-500 sm:left-[1.85rem]"
          />
          {items.map((m, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={m.period} data-step className="relative">
                <span
                  data-dot
                  className="absolute -left-14 top-0 grid size-11 place-items-center rounded-full border border-ink-800/15 bg-white text-ink-800 sm:-left-20 sm:size-[3.75rem]"
                >
                  <Icon className="size-5 sm:size-6" aria-hidden="true" />
                </span>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-bronze-600">
                  {m.period}
                </p>
                <h3 className="mt-2 font-head text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
                  {m.title}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-700">{m.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
