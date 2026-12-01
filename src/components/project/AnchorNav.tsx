"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export type AnchorSection = {
  id: string;
  label: string;
};

export function AnchorNav({ sections }: { sections: AnchorSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "overview");
  const sectionIds = sections.map((section) => section.id).join(",");
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  // Keep the active pill centred inside the horizontal scroller without
  // scrolling the page itself.
  useEffect(() => {
    const scroller = list.current;
    const el = scroller?.querySelector<HTMLElement>(`[data-anchor="${active}"]`);
    if (!scroller || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = el.offsetLeft - (scroller.clientWidth - el.offsetWidth) / 2;
    scroller.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-160px 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds]);

  // Scroll progress through the page sections.
  useGSAP(
    () => {
      const first = document.getElementById(sections[0]?.id ?? "");
      const last = document.getElementById(sections[sections.length - 1]?.id ?? "");
      if (!first || !last || !bar.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: first,
              endTrigger: last,
              start: "top 160px",
              end: "bottom 160px",
              scrub: 0.4,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [sectionIds] },
  );

  return (
    <nav
      ref={root}
      aria-label="Project page sections"
      className="pointer-events-none sticky top-[5.25rem] z-30 px-3 py-3 sm:px-5"
    >
      <div className="pointer-events-auto relative mx-auto max-w-[68.75rem] overflow-hidden rounded-full border border-ink-800/10 bg-white/85 shadow-[0_10px_40px_-14px_rgba(28,25,23,0.3)] backdrop-blur-xl">
        <ul
          ref={list}
          className="no-scrollbar flex snap-x items-center gap-1 overflow-x-auto px-2 py-1.5"
        >
          {sections.map((section) => (
            <li key={section.id} className="flex-none snap-start">
              <a
                href={`#${section.id}`}
                data-anchor={section.id}
                aria-current={active === section.id ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bronze-500",
                  active === section.id
                    ? "bg-bronze-500 text-white shadow-[0_6px_18px_-6px_rgba(234,88,12,0.6)]"
                    : "text-ink-600 hover:bg-cream-200 hover:text-ink-900",
                )}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="absolute inset-x-6 bottom-0 h-[2px] bg-ink-800/5">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-bronze-500" />
        </div>
      </div>
    </nav>
  );
}
