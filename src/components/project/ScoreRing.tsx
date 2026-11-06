"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Circular 0-5 score; the arc draws in when scrolled into view. */
export function ScoreRing({ score, label }: { score: number; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const arc = useRef<SVGCircleElement>(null);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const filled = (Math.max(0, Math.min(5, score)) / 5) * circumference;

  useGSAP(
    () => {
      const el = root.current;
      const circle = arc.current;
      if (!el || !circle) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          circle,
          { strokeDasharray: `0 ${circumference}` },
          {
            strokeDasharray: `${filled} ${circumference}`,
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex flex-col items-center gap-3 text-center">
      <div className="relative size-24">
        <svg
          viewBox="0 0 64 64"
          role="img"
          aria-label={`${label}: ${score} out of 5`}
          className="size-24 -rotate-90"
        >
          <circle cx="32" cy="32" r={radius} fill="none" strokeWidth="6" className="stroke-cream-300" />
          <circle
            ref={arc}
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
            className="stroke-bronze-500"
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center font-head text-lg font-extrabold text-ink-950"
        >
          {score.toFixed(1)}
        </span>
      </div>
      <span className="text-xs font-semibold text-ink-600">{label}</span>
    </div>
  );
}
