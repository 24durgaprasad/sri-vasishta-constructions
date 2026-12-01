"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import type { Project } from "@/data/types";
import { priceRangeLabel, projectHref } from "@/lib/format";

export function FeaturedStack({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 4);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          // As the next card slides over, this one recedes.
          // Explicit start value: tweening from "none" makes GSAP begin at black.
          gsap.fromTo(card.firstElementChild, { scale: 1, filter: "brightness(1)" }, {
            scale: 0.92,
            filter: "brightness(0.72)",
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top 90%",
              end: "top 14%",
              scrub: true,
            },
          });
        });

        // Photo parallax inside each card.
        gsap.utils.toArray<HTMLElement>("[data-stack-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.18 },
            {
              yPercent: 6,
              scale: 1.18,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (items.length === 0) return null;

  return (
    <section
      ref={root}
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-cream-100 py-24 lg:py-36"
    >
      <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
        <Reveal className="mb-12 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Featured projects</Eyebrow>
            <h2
              id="featured-heading"
              className="mt-5 font-head text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
            >
              Homes designed
              <br />
              <span className="text-bronze-500">around you.</span>
            </h2>
          </div>
          <PillButton href="/projects" variant="outline">
            All projects
          </PillButton>
        </Reveal>

        <ol className="relative">
          {items.map((p, i) => (
            <li
              key={p.id}
              data-stack-card
              className="mb-6 lg:sticky lg:mb-[14vh]"
              style={{ top: `calc(5.5rem + ${i * 1.1}rem)` }}
            >
              <article className="grid origin-top overflow-hidden rounded-[2rem] border border-ink-800/10 bg-cream-50 shadow-[0_30px_80px_-40px_rgba(36,35,26,0.5)] will-change-transform lg:h-[min(calc(100svh-10rem),40rem)] lg:grid-cols-[1.2fr_1fr] lg:rounded-[2.5rem]">
                <Link
                  href={projectHref(p.name)}
                  aria-label={`View ${p.name}`}
                  className="relative block aspect-[4/3] overflow-hidden lg:aspect-auto"
                >
                  <div data-stack-img className="absolute inset-0">
                    <Image
                      src={p.images[0]}
                      alt={`${p.name}, ${p.locality}`}
                      fill
                      sizes="(min-width:1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {p.badge ? (
                    <span className="absolute left-5 top-5 rounded-full bg-cream-50/90 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-800 backdrop-blur">
                      {p.badge}
                    </span>
                  ) : null}
                </Link>

                <div className="flex min-h-0 flex-col justify-between gap-4 p-7 sm:p-10 lg:p-[clamp(1.5rem,4.5vh,3rem)]">
                  <div>
                    <div className="flex items-center justify-between text-ink-500">
                      <span className="font-head text-sm font-semibold">
                        {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
                        <MapPin className="size-3.5 text-bronze-500" aria-hidden="true" />
                        {p.locality}
                      </span>
                    </div>

                    <h3 className="mt-6 font-head text-[clamp(1.9rem,3.2vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                      {p.name}
                    </h3>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.bhks.map((b) => (
                        <li
                          key={b}
                          className="rounded-full border border-ink-800/15 px-3.5 py-1.5 text-xs font-semibold text-ink-700"
                        >
                          {b}
                        </li>
                      ))}
                      <li className="rounded-full bg-cream-200 px-3.5 py-1.5 text-xs font-semibold text-ink-700">
                        Loan available
                      </li>
                    </ul>

                    {p.images.length > 3 ? (
                      <div className="mt-8 hidden grid-cols-3 gap-3 xl:grid [@media(max-height:820px)]:!hidden">
                        {p.images.slice(1, 4).map((src) => (
                          <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                            <Image src={src} alt="" fill sizes="140px" className="object-cover" />
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-5 border-t border-ink-800/10 pt-6">
                    <div>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
                        Price range
                      </p>
                      <p className="mt-1 font-head text-2xl font-bold tracking-tight text-ink-950">
                        {priceRangeLabel(p.priceMin, p.priceMax)}
                      </p>
                    </div>
                    <PillButton href={projectHref(p.name)}>View project</PillButton>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
