"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { localities } from "@/data/localities";
import { projects as staticProjects } from "@/data/projects";
import type { Project } from "@/data/types";

const localityImages: Record<string, string> = {
  Rushikonda: "/images/projects/villa-sunset.jpg",
  Madhurawada: "/images/projects/towers-court.jpg",
  "MVP Colony": "/images/projects/villa-lawn.jpg",
  Seethammadhara: "/images/projects/villa-front.jpg",
  Yendada: "/images/projects/hilltop-estate.jpg",
  Kommadi: "/images/projects/towers-park.jpg",
  "Dwaraka Nagar": "/images/projects/modern-apartments.jpg",
  Gajuwaka: "/images/projects/villa-entrance.jpg",
  Pendurthi: "/images/projects/villa-lawn.jpg",
  Bheemili: "/images/projects/villa-sunset.jpg",
  Anandapuram: "/images/projects/hilltop-estate.jpg",
  Duvvada: "/images/projects/towers-court.jpg",
  Kurmannapalem: "/images/projects/villa-entrance.jpg",
  "NAD Junction": "/images/projects/modern-apartments.jpg",
};

export function Localities({ projects }: { projects?: Project[] }) {
  const list = projects && projects.length > 0 ? projects : staticProjects;
  const items = localities.slice(0, 8).map((l) => {
    const count = list.filter((p) => p.locality.toLowerCase().includes(l.name.toLowerCase())).length;
    return { ...l, count, image: localityImages[l.name] ?? "/images/projects/towers-court.jpg" };
  });

  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        // Swap the native scroller for a pinned, scroll-driven track.
        gsap.set(scroller.current, { overflow: "visible" });

        const dist = () => Math.max(0, t.offsetWidth - window.innerWidth);

        const tween = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          bar.current,
          { scaleX: 0.04 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pin.current,
              start: "top top",
              end: () => `+=${dist()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        // Photos drift inside their frames as the track slides past.
        gsap.utils.toArray<HTMLElement>("[data-loc-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -7, scale: 1.2 },
            {
              xPercent: 7,
              scale: 1.2,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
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

  return (
    <section ref={root} aria-labelledby="localities-heading" className="bg-cream-200">
      <div ref={pin} className="flex min-h-screen flex-col justify-center gap-10 overflow-hidden py-20 lg:pb-4 lg:pt-20">
        <div className="mx-auto flex w-full max-w-[87.5rem] flex-col gap-6 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Prime neighbourhoods</Eyebrow>
            <h2
              id="localities-heading"
              className="mt-5 font-head text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
            >
              Choose where
              <br />
              <span className="text-bronze-500">life happens.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink-700">
              From coastal Rushikonda to the IT corridor of Madhurawada, explore Visakhapatnam one
              neighbourhood at a time.
            </p>
            <div aria-hidden="true" className="mt-5 hidden h-px w-full bg-ink-800/15 lg:block">
              <div ref={bar} className="h-full origin-left scale-x-[0.04] bg-bronze-500" />
            </div>
          </div>
        </div>

        <div ref={scroller} className="no-scrollbar overflow-x-auto overscroll-x-contain">
          <ul
            ref={track}
            className="flex w-max snap-x snap-mandatory gap-5 px-6 sm:px-10 lg:snap-none lg:gap-7 lg:px-[max(2.5rem,calc((100vw-87.5rem)/2+2.5rem))]"
          >
            {items.map((l, i) => (
              <li key={l.id} className="snap-center">
                <Link
                  href={`/search?q=${encodeURIComponent(l.name)}`}
                  className="group relative block h-[52vh] min-h-[23.75rem] w-[78vw] max-w-[27.5rem] overflow-hidden rounded-[2rem] bg-ink-800 lg:h-[min(54vh,calc(100svh-22rem))] lg:min-h-[17rem] lg:w-[min(30vw,28.75rem)]"
                >
                  <div data-loc-img className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-110">
                    <Image
                      src={l.image}
                      alt={`${l.name} neighbourhood in Visakhapatnam`}
                      fill
                      sizes="(min-width:1024px) 30vw, 78vw"
                      className="object-cover object-[center_60%]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent" />

                  <span className="absolute left-6 top-6 font-head text-sm font-semibold text-cream-50/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-cream-50 text-ink-900 transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-6 bottom-6 text-cream-50">
                    <h3 className="font-head text-3xl font-bold leading-tight tracking-tight">
                      {l.name}
                    </h3>
                    <p className="mt-1 text-sm text-cream-200/90">
                      {l.count > 0
                        ? `${l.count} ${l.count === 1 ? "project" : "projects"}`
                        : "RERA approved layouts"}
                      {" · "}Visakhapatnam
                    </p>
                  </div>
                </Link>
              </li>
            ))}

            <li className="snap-center">
              <Link
                href="/search"
                className="group flex h-[52vh] min-h-[23.75rem] w-[78vw] max-w-[27.5rem] flex-col items-start justify-between rounded-[2rem] border border-ink-800/15 bg-cream-100 p-8 transition-colors hover:bg-bronze-500 hover:text-white lg:h-[min(54vh,calc(100svh-22rem))] lg:min-h-[17rem] lg:w-[min(24vw,23.75rem)]"
              >
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] opacity-60">
                  And more
                </span>
                <span className="font-head text-3xl font-bold leading-tight tracking-tight">
                  See all {localities.length}+ neighbourhoods
                </span>
                <span className="grid size-14 place-items-center rounded-full bg-bronze-500 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-bronze-600">
                  <ArrowUpRight className="size-6" aria-hidden="true" />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
