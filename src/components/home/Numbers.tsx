"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";

const stats = [
  { value: 18, suffix: "+", label: "Projects delivered & ongoing", note: "RERA-approved communities" },
  { value: 14, suffix: "+", label: "Prime Vizag localities", note: "From Rushikonda to Gajuwaka" },
  { value: 12, suffix: "+", label: "Years of trust", note: "Clear titles, honest pricing" },
  { value: 200, prefix: "₹", suffix: "Cr+", label: "Value delivered", note: "Residential & commercial" },
];

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const state = { v: 0 };
        el.textContent = `${prefix}0${suffix}`;
        gsap.to(state, {
          v: value,
          duration: 2.4,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function Numbers() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-num-bg]",
          { yPercent: -10, scale: 1.2 },
          {
            yPercent: 10,
            scale: 1.2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from("[data-num-item]", {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="numbers-heading"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem] bg-ink-900 py-24 text-cream-50 lg:-mt-16 lg:rounded-t-[4rem] lg:py-36"
    >
      <div data-num-bg className="absolute inset-0 opacity-[0.16] mix-blend-luminosity">
        <Image src="/images/projects/towers-court.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/70 to-ink-900" />

      <div className="relative mx-auto max-w-[87.5rem] px-6 sm:px-10">
        <Eyebrow tone="light">By the numbers</Eyebrow>
        <h2
          id="numbers-heading"
          className="mt-5 max-w-3xl font-head text-[clamp(2rem,4.4vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em]"
        >
          A decade of building,
          <br />
          <span className="text-glow">measured in homes.</span>
        </h2>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-cream-50/10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-num-item className="bg-ink-900/80 min-w-0 p-8 backdrop-blur-sm lg:p-6 xl:p-10">
              <dd className="font-head text-[clamp(2.5rem,3.8vw,3.75rem)] font-extrabold leading-none tracking-[-0.04em]">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              <dt className="mt-5 text-sm font-semibold text-cream-50">{s.label}</dt>
              <p className="mt-1 text-xs text-cream-300/80">{s.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
