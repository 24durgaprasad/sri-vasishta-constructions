"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { id: string; title: string };

/** Sticky table of contents with scroll-spy highlighting. */
export function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
      <p className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-ink-600 lg:block">
        On this page
      </p>
      <ol className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:-mx-10 sm:px-10 lg:mx-0 lg:mt-5 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item, index) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors duration-300 lg:rounded-2xl lg:border-transparent lg:px-3 lg:whitespace-normal",
                  isActive
                    ? "border-bronze-500 bg-bronze-500 font-semibold text-white lg:bg-bronze-500/10 lg:text-bronze-600"
                    : "border-ink-800/15 text-ink-700 hover:bg-cream-200 hover:text-ink-950",
                )}
              >
                <span
                  className={cn(
                    "hidden font-head text-xs font-bold lg:inline",
                    isActive ? "text-bronze-500" : "text-ink-400",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
