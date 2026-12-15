"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SiteNav } from "@/components/layout/SiteNav";
import { PillButton } from "@/components/ui/PillButton";
import { HeroSearch } from "./HeroSearch";
import { site } from "@/data/site";

const SHOULDER = 280; // width of the logo / CTA shoulders in the notch
const NOTCH_T = 64; // height of the header zone
const RADIUS = 32; // frame corner radius
const CONCAVE = 28; // inverse corner where shoulder meets the tab
const TAB_R = 24; // tab top corner radius

function notchPath(width: number, height: number, k: number) {
  const w = width / k;
  const h = height / k;
  const a = SHOULDER;
  const b = w - SHOULDER;
  const d =
    `M0 ${NOTCH_T + RADIUS}` +
    `A${RADIUS} ${RADIUS} 0 0 1 ${RADIUS} ${NOTCH_T}` +
    `H${a - CONCAVE}` +
    `A${CONCAVE} ${CONCAVE} 0 0 0 ${a} ${NOTCH_T - CONCAVE}` +
    `V${TAB_R}` +
    `A${TAB_R} ${TAB_R} 0 0 1 ${a + TAB_R} 0` +
    `H${b - TAB_R}` +
    `A${TAB_R} ${TAB_R} 0 0 1 ${b} ${TAB_R}` +
    `V${NOTCH_T - CONCAVE}` +
    `A${CONCAVE} ${CONCAVE} 0 0 0 ${b + CONCAVE} ${NOTCH_T}` +
    `H${w - RADIUS}` +
    `A${RADIUS} ${RADIUS} 0 0 1 ${w} ${NOTCH_T + RADIUS}` +
    `V${h - RADIUS}` +
    `A${RADIUS} ${RADIUS} 0 0 1 ${w - RADIUS} ${h}` +
    `H${RADIUS}` +
    `A${RADIUS} ${RADIUS} 0 0 1 0 ${h - RADIUS}Z`;
  // Scale lengths only; arc flags (0 0 1 / 0 0 0) must stay as they are.
  return d.replace(/([MHVA])([^MHVAZ]+)/g, (_, cmd: string, args: string) => {
    const n = args.trim().split(/\s+/).map(Number);
    const scaled = n.map((v, i) => (cmd === "A" && i >= 2 && i <= 4 ? v : v * k));
    return cmd + scaled.join(" ");
  });
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  // Cut the nav "tab" out of the frame on large screens.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const apply = () => {
      const { width, height } = el.getBoundingClientRect();
      // The notch is drawn in 16px units, then scaled to match the root font size.
      const k = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      el.style.clipPath = width >= 960 ? `path('${notchPath(width, height, k)}')` : "";
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Intro ──
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(
          "[data-hero-img]",
          { scale: 1.14 },
          { scale: 1, duration: 2.2, ease: "power3.out" },
          0,
        )
          .fromTo("[data-hero-eyebrow]", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 1 }, 0.35)
          .fromTo(
            "[data-hero-line]",
            { yPercent: 115, opacity: 1 },
            { yPercent: 0, duration: 1.3, stagger: 0.14 },
            0.45,
          )
          .fromTo("[data-hero-sub]", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1 }, 0.95)
          .fromTo("[data-hero-cta]", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1 }, 1.1)
          .fromTo("[data-hero-chip]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, 1.3)
          .fromTo("[data-hero-dock]", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.3 }, 1.2)
          .fromTo("nav[data-intro]", { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 1 }, 0.9);

        // ── Scroll: the photo drifts, the copy lifts away ──
        gsap.to("[data-hero-img]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to("[data-hero-copy]", {
          yPercent: -18,
          opacity: 0.0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "70% top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  // Pinned sections below need fresh measurements once the photo has loaded.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section ref={root} className="relative bg-cream-100 px-3 pb-6 pt-3 sm:px-5 sm:pt-5">
      <SiteNav />

      <div
        ref={frame}
        className="relative h-[calc(100svh-6.5rem)] min-h-[37.5rem] overflow-hidden rounded-[2rem] bg-cream-200 lg:h-[calc(100svh-7.5rem)] lg:min-h-[32rem] lg:max-h-[60rem]"
      >
        <div data-hero-img className="absolute inset-0 will-change-transform">
          <Image
            src="/images/home/hero-sign.jpg"
            alt="Sri Vasishta Constructions signboard beside approved plots and a building under construction at golden hour"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 150vw"
            quality={95}
            className="object-cover object-[80%_50%] lg:object-[50%_0%]"
          />
        </div>

        {/* Soft shading keeps white copy and nav legible over the photo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-ink-950/55 via-ink-950/15 to-transparent max-lg:bg-ink-950/30 max-lg:bg-none" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/35 to-transparent" />

        {/* Copy */}
        <div
          data-hero-copy
          className="absolute inset-0 flex items-center pb-16 pt-16 lg:pt-20"
        >
          <div className="mx-auto w-full max-w-[87.5rem] px-6 sm:px-10">
          <div className="max-w-[40rem] lg:-mr-6 lg:ml-auto">
            <p
              data-hero-eyebrow
              data-intro
              className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white/85"
            >
              More than properties
              <span aria-hidden="true" className="h-px w-16 bg-white/50 sm:w-24" />
            </p>

            <h1 className="mt-5 font-head text-[clamp(2.7rem,min(6.2vw,11svh),5.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] [text-shadow:0_2px_24px_rgb(18_17_16/0.45)]">
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-hero-line data-intro className="block text-white">
                  Find a Place
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-hero-line data-intro className="block text-bronze-300">
                  to Call Home
                </span>
              </span>
            </h1>

            <p
              data-hero-sub
              data-intro
              className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-white/90 sm:text-base"
            >
              Discover RERA-approved homes, premium locations and a lifestyle you deserve across
              Visakhapatnam.
            </p>

            <div data-hero-cta data-intro className="mt-8">
              <PillButton href="/projects" size="lg">
                Explore Projects
              </PillButton>
            </div>
          </div>
          </div>
        </div>

        {/* Trust chip */}
        <div
          data-hero-chip
          data-intro
          className="absolute bottom-20 right-24 hidden items-center gap-3 rounded-full border border-white/40 bg-white/25 py-2 pl-2 pr-5 text-cream-50 shadow-lg backdrop-blur-md lg:flex"
        >
          <span className="grid size-9 place-items-center rounded-full bg-cream-50 text-ink-800">
            <ShieldCheck className="size-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream-100/80">
              RERA registered
            </span>
            <span className="block text-sm font-semibold">{site.rera}</span>
          </span>
        </div>
      </div>

      <div data-hero-dock data-intro className="relative z-30 -mt-12 px-1 sm:px-4">
        <HeroSearch />
      </div>
    </section>
  );
}
