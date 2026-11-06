"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9-]/g, "");

/** A paragraph whose words light up one by one as you scroll through it. */
export function ScrollWords({
  text,
  highlight = [],
  className,
}: {
  text: string;
  highlight?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const marked = new Set(highlight.map(norm));

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el.querySelectorAll("[data-w]"),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 48%",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={cn(className)}>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          data-w
          className={cn("inline-block pr-[0.26em]", marked.has(norm(word)) && "text-bronze-500")}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
