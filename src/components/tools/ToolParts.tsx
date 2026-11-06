"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Shared building blocks for every calculator: a white card with an ink-900
 * result panel, orange range sliders and refined inputs.
 */

const rangeClass = cn(
  "mt-2 block h-11 w-full cursor-pointer appearance-none bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
  // WebKit track + thumb
  "[&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full",
  "[&::-webkit-slider-runnable-track]:[background:linear-gradient(to_right,var(--color-bronze-500)_var(--pct,50%),var(--color-cream-300)_var(--pct,50%))]",
  "[&::-webkit-slider-thumb]:-mt-[9px] [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none",
  "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[6px] [&::-webkit-slider-thumb]:border-bronze-500",
  "[&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_4px_14px_rgb(28_25_23/0.3)]",
  "[&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-200 hover:[&::-webkit-slider-thumb]:scale-110",
  // Firefox track + thumb
  "[&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full",
  "[&::-moz-range-track]:[background:linear-gradient(to_right,var(--color-bronze-500)_var(--pct,50%),var(--color-cream-300)_var(--pct,50%))]",
  "[&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[6px]",
  "[&::-moz-range-thumb]:border-bronze-500 [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_4px_14px_rgb(28_25_23/0.3)]",
);

export const toolInputClass =
  "mt-2 w-full rounded-2xl border border-ink-800/15 bg-white px-4 py-3 text-sm text-ink-900 transition placeholder:text-ink-400 hover:border-ink-800/30 focus:border-bronze-500 focus:outline-none focus:ring-4 focus:ring-bronze-500/15";

export const toolLabelClass = "text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-600";

export function ToolCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-6 rounded-[2rem] border border-ink-800/10 bg-white p-5 shadow-card sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:rounded-[2.5rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ToolSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  id?: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const clamped = Math.min(Math.max(value, min), max);
  const pct = ((clamped - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={inputId} className={toolLabelClass}>
          {label}
        </label>
        <output htmlFor={inputId} className="font-head text-base font-bold text-ink-950">
          {display}
        </output>
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={rangeClass}
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </div>
  );
}

export function ToolResult({
  label,
  value,
  rows,
  note,
}: {
  label: string;
  value: string;
  rows: { label: string; value: string }[];
  note: string;
}) {
  return (
    <div className="relative flex flex-col justify-center overflow-hidden rounded-[1.75rem] bg-ink-900 p-6 text-cream-50 sm:p-8 lg:rounded-[2rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-bronze-500/25 blur-3xl"
      />
      <p className="relative text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream-300">{label}</p>
      <p
        aria-live="polite"
        className="relative mt-3 break-words font-head text-[clamp(2.1rem,4.4vw,3.2rem)] font-extrabold leading-none tracking-[-0.03em] text-glow"
      >
        {value}
      </p>
      <dl className="relative mt-7 space-y-3.5 border-t border-cream-50/15 pt-6 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4">
            <dt className="text-cream-300">{row.label}</dt>
            <dd className="text-right font-head font-bold">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="relative mt-6 text-xs leading-relaxed text-cream-300/80">{note}</p>
    </div>
  );
}
