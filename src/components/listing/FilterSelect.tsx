"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import type { FilterItem } from "./ListingFilters";

const withParams = (href: string, extra: Record<string, string | undefined>) => {
  const [path, existing = ""] = href.split("?");
  const params = new URLSearchParams(existing);

  Object.entries(extra).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
  });

  const query = params.toString();
  return query ? `${path}?${query}` : path;
};

type Props = {
  items: FilterItem[];
  extraParams?: Record<string, string | undefined>;
  label: string;
  variant?: "light" | "onDark";
};

export function FilterSelect({ items, extraParams = {}, label, variant = "light" }: Props) {
  const router = useRouter();
  const selectId = useId();
  const onDark = variant === "onDark";
  const active = items.find((item) => item.active) ?? items[0];
  // A non-default choice is highlighted in orange so applied filters are obvious.
  const applied = items.some((item) => item.active) && active !== items[0];

  return (
    <div className="min-w-0">
      <label
        htmlFor={selectId}
        className={cn(
          "mb-2 block pl-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em]",
          onDark ? "text-white/70" : "text-ink-500",
        )}
      >
        {label.replace(/^Filter by /, "")}
      </label>
      <span className="relative block">
        <select
          id={selectId}
          aria-label={label}
          value={active?.label ?? ""}
          onChange={(event) => {
            const item = items.find((entry) => entry.label === event.target.value);
            if (!item) return;
            router.push(withParams(item.href, { ...extraParams, ...item.params }));
          }}
          className={cn(
            "min-h-12 w-full cursor-pointer appearance-none truncate rounded-full border pl-5 pr-12 text-sm font-semibold transition-colors duration-300",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
            onDark
              ? "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 [color-scheme:dark]"
              : applied
                ? "border-bronze-500 bg-bronze-500/5 text-bronze-600 hover:bg-bronze-500/10"
                : "border-ink-800/15 bg-white text-ink-900 hover:border-ink-800/35",
          )}
        >
          {items.map((item) => (
            <option key={item.label} value={item.label} className="text-ink-900">
              {item.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2",
            onDark ? "text-white" : applied ? "text-bronze-500" : "text-ink-500",
          )}
        />
      </span>
    </div>
  );
}
