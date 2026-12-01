"use client";

import { useRef } from "react";
import Image from "next/image";
import { BadgeCheck, Building2, Landmark, Scale } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { site } from "@/data/site";

const steps = [
  {
    icon: Scale,
    title: "Clear land, clear titles",
    body: "Every site goes through legal due diligence before a single brick is laid, so you buy with complete peace of mind.",
  },
  {
    icon: BadgeCheck,
    title: "RERA registered",
    body: `Every development is registered under RERA AP (${site.rera}) with transparent escrow-backed payments.`,
  },
  {
    icon: Building2,
    title: "Engineered to last",
    body: "Seismic-resistant RCC frames, branded fittings, 24/7 security and high-speed lifts, supervised by our in-house engineers.",
  },
  {
    icon: Landmark,
    title: "Loans & on-time handover",
    body: "Pre-approved finance from SBI, HDFC, ICICI, Axis and LIC Housing, and honest, on-schedule possession.",
  },
];

export function TrustTimeline({ image }: { image?: string }) {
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
    <section
      ref={root}
      aria-labelledby="trust-heading"
      className="bg-cream-100 py-24 lg:py-40"
    >
      <div className="mx-auto grid max-w-[87.5rem] gap-16 px-6 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Why Sri Vasishta</Eyebrow>
          <h2
            id="trust-heading"
            className="mt-5 font-head text-[clamp(2.1rem,4.4vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
          >
            Built on trust,
            <br />
            <span className="text-bronze-500">brick by brick.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-700">
            {site.name} has shaped Visakhapatnam&apos;s skyline with landmark residential and
            commercial developments. Prime locations, uncompromising engineering and honest
            handovers, every time.
          </p>

          {image ? (
            <div className="relative mt-10 hidden aspect-[5/4] max-w-lg overflow-hidden rounded-[2rem] lg:block">
              <Image src={image} alt="" fill sizes="520px" className="object-cover" />
            </div>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <PillButton href="/about">About the company</PillButton>
            <PillButton href="/contact" variant="outline">
              Visit our office
            </PillButton>
          </div>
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
          {steps.map((s, i) => (
            <li key={s.title} data-step className="relative">
              <span
                data-dot
                className="absolute -left-14 top-0 grid size-11 place-items-center rounded-full border border-ink-800/15 bg-cream-50 text-ink-800 sm:-left-20 sm:size-[3.75rem]"
              >
                <s.icon className="size-5 sm:size-6" aria-hidden="true" />
              </span>
              <p className="font-head text-sm font-semibold text-bronze-500">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-head text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
                {s.title}
              </h3>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-700">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
