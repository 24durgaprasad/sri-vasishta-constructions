"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Height-animated region (grid-rows 0fr -> 1fr). Content stays in the DOM so it
 * remains crawlable; `inert` keeps collapsed controls out of the tab order.
 */
export function Collapse({
  open,
  id,
  children,
  innerClassName,
}: {
  open: boolean;
  id?: string;
  children: React.ReactNode;
  innerClassName?: string;
}) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={innerClassName}>{children}</div>
      </div>
    </div>
  );
}

/** A single rounded accordion card with a plus/cross toggle. */
export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  headingLevel = 3,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  headingLevel?: 3 | 4;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();
  const Heading = headingLevel === 4 ? "h4" : "h3";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.75rem] border bg-white transition-all duration-500",
        open
          ? "border-bronze-500/40 shadow-card"
          : "border-ink-800/10 hover:border-ink-800/25",
      )}
    >
      <Heading className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${uid}-panel`}
          id={`${uid}-trigger`}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-14 w-full items-center justify-between gap-4 rounded-[1.75rem] px-5 py-4 text-left font-head text-[0.95rem] font-bold tracking-tight text-ink-900 transition-colors hover:bg-cream-200/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bronze-500 sm:px-7 sm:text-base"
        >
          <span>{title}</span>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full transition-all duration-500",
              open ? "rotate-45 bg-bronze-500 text-white" : "bg-cream-200 text-ink-800",
            )}
          >
            <Plus className="size-4" strokeWidth={2.25} />
          </span>
        </button>
      </Heading>
      <div role="region" aria-labelledby={`${uid}-trigger`}>
        <Collapse open={open} id={`${uid}-panel`} innerClassName="px-5 pb-6 sm:px-7">
          {children}
        </Collapse>
      </div>
    </div>
  );
}

/** "Show more / Show fewer" toggle that smoothly reveals extra content above the button. */
export function ShowMore({
  moreLabel,
  lessLabel = "Show fewer",
  variant = "pill",
  children,
  className,
  innerClassName,
}: {
  moreLabel: string;
  lessLabel?: string;
  variant?: "pill" | "link";
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <Collapse open={open} id={id} innerClassName={innerClassName}>
        {children}
      </Collapse>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "group/more inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors duration-300",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
          variant === "pill"
            ? "rounded-full border border-ink-800/15 bg-white px-5 text-ink-800 hover:border-ink-900 hover:bg-ink-900 hover:text-white"
            : "text-bronze-600 hover:text-bronze-500",
        )}
      >
        {open ? (
          <Minus className="size-4" aria-hidden="true" />
        ) : (
          <Plus className="size-4" aria-hidden="true" />
        )}
        {open ? lessLabel : moreLabel}
      </button>
    </div>
  );
}
