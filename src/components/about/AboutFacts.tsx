"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Fact = { label: string; value: number; suffix?: string };

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(state, {
          v: value,
          duration: 2.2,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${Math.round(state.v)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function AboutFacts({ facts }: { facts: Fact[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-facts-bg]",
          { yPercent: -8, scale: 1.2 },
          {
            yPercent: 8,
            scale: 1.2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from("[data-fact]", {
          y: 50,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="facts-heading" className="bg-white px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative isolate mx-auto max-w-[87.5rem] overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-20 text-cream-50 sm:px-12 lg:rounded-[3.5rem] lg:px-20 lg:py-28">
        <div data-facts-bg className="absolute inset-0 -z-20 opacity-[0.14] mix-blend-luminosity">
          <Image src="/images/projects/towers-court.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-900 via-ink-900/70 to-ink-900" />

        <Eyebrow tone="light">At a glance</Eyebrow>
        <h2
          id="facts-heading"
          className="mt-5 max-w-3xl font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
        >
          The footprint we&apos;ve built,
          <br />
          <span className="text-glow">in numbers.</span>
        </h2>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-cream-50/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} data-fact className="bg-ink-900/80 p-8 backdrop-blur-sm lg:p-10">
              <dd className="font-head text-[clamp(2.8rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em]">
                <Counter value={fact.value} suffix={fact.suffix} />
              </dd>
              <dt className="mt-5 text-sm font-semibold text-cream-50">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
