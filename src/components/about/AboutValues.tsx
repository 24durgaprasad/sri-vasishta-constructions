"use client";

import { useRef } from "react";
import { FileCheck, KeyRound, Scale } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Eyebrow } from "@/components/ui/Eyebrow";

const icons = [Scale, FileCheck, KeyRound];

export function AboutValues({ items }: { items: { title: string; body: string }[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });

        gsap.utils.toArray<HTMLElement>("[data-value]").forEach((card, i) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 86%", once: true },
          });
          tl.from(card, { y: 70, opacity: 0, duration: 1.1, ease: "expo.out", delay: i * 0.05 })
            .fromTo(
              card.querySelector("[data-bar]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 0.9, ease: "power3.out" },
              "-=0.7",
            );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="values-heading" className="bg-cream-200 py-20 lg:py-32">
      <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
        <div className="max-w-3xl">
          <div data-head>
            <Eyebrow>What we hold ourselves to</Eyebrow>
          </div>
          <h2
            id="values-heading"
            data-head
            className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
          >
            Three promises,
            <br />
            <span className="text-bronze-500">kept in writing.</span>
          </h2>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-6">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li
                key={item.title}
                data-value
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-ink-800/10 bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:bg-ink-900 hover:shadow-card-hover sm:p-9"
              >
                <span
                  aria-hidden="true"
                  data-bar
                  className="absolute inset-x-0 top-0 h-1 origin-left bg-bronze-500"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-full bg-cream-200 text-ink-800 transition-colors duration-500 group-hover:bg-bronze-500 group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="font-head text-5xl font-extrabold leading-none tracking-[-0.04em] text-cream-300 transition-colors duration-500 group-hover:text-ink-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-10 font-head text-2xl font-bold tracking-tight text-ink-950 transition-colors duration-500 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-700 transition-colors duration-500 group-hover:text-cream-300">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
