"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import type { Project } from "@/data/types";
import { priceFromLabel, projectHref } from "@/lib/format";

export function Bento({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 5);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-tile]", {
          clipPath: "inset(12% 12% 12% 12% round 2rem)",
          opacity: 0,
          y: 60,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: "[data-bento-grid]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (items.length === 0) return null;

  const spans = [
    "md:col-span-2 md:row-span-2",
    "md:col-span-1 md:row-span-1",
    "md:col-span-1 md:row-span-1",
    "md:col-span-1 md:row-span-1",
    "md:col-span-1 md:row-span-1",
  ];

  return (
    <section ref={root} aria-labelledby="bento-heading" className="bg-cream-100 pb-24 pt-8 lg:pb-40">
      <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>In high demand</Eyebrow>
            <h2
              id="bento-heading"
              className="mt-5 font-head text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
            >
              Homes people
              <br />
              <span className="text-bronze-500">keep coming back to.</span>
            </h2>
          </div>
          <PillButton href="/search" variant="outline">
            Browse every home
          </PillButton>
        </div>

        <div
          data-bento-grid
          className="grid gap-4 md:h-[min(86vh,45rem)] md:grid-cols-4 md:grid-rows-2"
        >
          {items.map((p, i) => (
            <Link
              key={p.id}
              data-tile
              href={projectHref(p.name)}
              className={cn(
                "group relative isolate min-h-[16.25rem] overflow-hidden rounded-[2rem] bg-ink-800",
                spans[i],
              )}
            >
              <Image
                src={p.images[0]}
                alt={`${p.name}, ${p.locality}`}
                fill
                sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 100vw"}
                className="-z-10 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />

              <span className="absolute left-5 top-5 rounded-full bg-cream-50/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-800 backdrop-blur">
                {p.locality}
              </span>
              <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-cream-50 text-ink-900 opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100 max-md:opacity-100">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>

              <div className="absolute inset-x-5 bottom-5 text-cream-50">
                <h3
                  className={cn(
                    "font-head font-bold leading-tight tracking-tight",
                    i === 0 ? "text-3xl md:text-4xl" : "text-xl",
                  )}
                >
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-cream-200/90">
                  {p.bhks.join(" · ")} · from {priceFromLabel(p.priceMin)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
