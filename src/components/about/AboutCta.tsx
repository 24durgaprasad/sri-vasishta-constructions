"use client";

import { useRef } from "react";
import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { site } from "@/data/site";

export function AboutCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cta-img]",
          { yPercent: -8, scale: 1.25 },
          {
            yPercent: 8,
            scale: 1.25,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.from("[data-cta-line]", {
          yPercent: 110,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        });
        gsap.from("[data-cta-fade]", {
          y: 30,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          delay: 0.3,
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="about-cta-heading" className="bg-white px-3 pb-3 pt-3 sm:px-5">
      <div className="relative isolate mx-auto flex min-h-[70svh] max-w-[100rem] items-center overflow-hidden rounded-[2.5rem] lg:rounded-[3.5rem]">
        <div data-cta-img className="absolute inset-0 -z-20">
          <Image
            src="/images/projects/villa-entrance.jpg"
            alt="Sri Vasishta Villa Entrance"
            fill
            sizes="100vw"
            className="object-cover object-[70%_50%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/90 via-ink-900/55 to-ink-900/25" />

        <div className="mx-auto w-full max-w-[87.5rem] px-6 py-20 text-cream-50 sm:px-12">
          <Eyebrow tone="light" className="text-cream-100">
            Let&apos;s talk
          </Eyebrow>
          <h2
            id="about-cta-heading"
            className="mt-6 font-head text-[clamp(2.4rem,6.4vw,5.6rem)] font-extrabold leading-[1] tracking-[-0.04em]"
          >
            <span className="block overflow-hidden pb-[0.1em]">
              <span data-cta-line className="block">
                Let&apos;s build your
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span data-cta-line className="block text-glow">
                next chapter.
              </span>
            </span>
          </h2>
          <p data-cta-fade className="mt-6 max-w-md text-base leading-relaxed text-cream-100/90">
            Meet our team, see the paperwork and walk through a home, with no pressure and no
            surprises.
          </p>

          <div data-cta-fade className="mt-10 flex flex-wrap items-center gap-3">
            <PillButton href="/contact" variant="light" size="lg">
              Book a site visit
            </PillButton>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-cream-50/35 bg-cream-50/10 px-6 py-4 text-sm font-semibold backdrop-blur-md transition hover:bg-cream-50 hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phone}
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-cream-50/35 bg-cream-50/10 px-6 py-4 text-sm font-semibold backdrop-blur-md transition hover:bg-cream-50 hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
