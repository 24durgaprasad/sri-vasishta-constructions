"use client";

import { useId, useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import type { FloorPlan } from "@/data/types";
import { formatArea, formatDimension, priceFromLabel } from "@/lib/format";
import { cn } from "@/lib/cn";

const ISO_X = 0.82;
const ISO_Y = 0.5;
const WALL_HEIGHT = 14;
const GAP = 3;

type Props = {
  floorPlans: FloorPlan[];
};

function layoutRows(rooms: FloorPlan["rooms"]) {
  const total = rooms.reduce((sum, room) => sum + room.width, 0) + GAP * (rooms.length - 1);
  const rows: { room: (typeof rooms)[number]; x: number; y: number }[] = [];
  let x = 0;
  rooms.forEach((room) => {
    rows.push({ room, x, y: 0 });
    x += room.width + GAP;
  });
  return { rows, total };
}

function planPath(x: number, y: number, w: number, h: number) {
  return `M ${x} ${y} l ${w * ISO_X} ${w * ISO_Y} l ${-h * ISO_X} ${h * ISO_Y} l ${-w * ISO_X} ${-w * ISO_Y} Z`;
}

function topFace(x: number, y: number, w: number, h: number) {
  return `M ${x * ISO_X} ${x * ISO_Y} l ${w * ISO_X} ${w * ISO_Y} l ${-h * ISO_X} ${h * ISO_Y} l ${-w * ISO_X} ${-w * ISO_Y} Z`;
}

export function FloorPlanExplorer({ floorPlans }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [helpfulVote, setHelpfulVote] = useState<"yes" | "no" | null>(null);
  const planId = useId();

  if (floorPlans.length === 0) return null;

  const plan = floorPlans[Math.min(activeIndex, floorPlans.length - 1)];
  const { rows, total } = layoutRows(plan.rooms);
  const maxHeight = Math.max(...plan.rooms.map((room) => room.height), 1);
  const viewBoxWidth = total * ISO_X + WALL_HEIGHT * ISO_X + 8;
  const viewBoxHeight = maxHeight * ISO_Y + WALL_HEIGHT + 8;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-8">
      <div className="rounded-[2rem] border border-ink-800/10 bg-white p-4 shadow-card sm:p-7 lg:rounded-[2.5rem]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ink-500">
              {plan.label}
            </p>
            <p className="mt-1 font-head text-2xl font-extrabold tracking-tight text-ink-950">
              {formatArea(plan.areaSqft)}
            </p>
          </div>
          <p className="rounded-full bg-bronze-500/10 px-4 py-2 font-head text-sm font-bold text-bronze-600">
            {priceFromLabel(plan.price)} onwards
          </p>
        </div>

        <div className="rounded-[1.5rem] bg-cream-200 p-3 sm:p-6">
          <svg
            key={`${plan.label}-${activeIndex}`}
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            role="img"
            aria-labelledby={`${planId}-title ${planId}-desc`}
            className="h-auto w-full animate-[fade-up_0.6s_ease-out_both]"
          >
            <title id={`${planId}-title`}>
              {`Indicative isometric floor plan for the ${plan.label} configuration`}
            </title>
            <desc id={`${planId}-desc`}>
              {`An isometric schematic showing ${plan.rooms.length} spaces: ${plan.rooms.map((room) => room.label).join(", ")}. Room dimensions are indicative and not the architect's layout.`}
            </desc>

            <g>
              {rows.map((row, index) => {
                const { room, x } = row;
                const shade = index % 2 === 0 ? "#ffffff" : "#ffedd5";
                return (
                  <g key={room.label}>
                    <path d={topFace(x, 0, room.width, room.height)} fill={shade} stroke="#d6cfc6" strokeWidth="0.4" />
                    <path
                      d={planPath(x, room.height, room.width, 0)}
                      fill="#e8e4de"
                      stroke="#d6cfc6"
                      strokeWidth="0.4"
                    />
                    <path
                      d={`M ${x * ISO_X} ${x * ISO_Y} l 0 ${WALL_HEIGHT} l ${-room.height * ISO_X} ${room.height * ISO_Y} l 0 ${-WALL_HEIGHT} Z`}
                      fill="#fdba74"
                      stroke="#e8a05a"
                      strokeWidth="0.4"
                    />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-ink-500">
          Indicative schematic based on configuration and typical room proportions.
          Not the architect&apos;s drawing, and not to scale.
        </p>
      </div>

      <div>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-600">
          Sizes and configurations
        </p>
        <div
          role="tablist"
          aria-label="Floor plan size and configuration"
          className="no-scrollbar -mx-1 mt-3 flex snap-x gap-2 overflow-x-auto px-1 py-1 sm:flex-wrap sm:overflow-visible"
        >
          {floorPlans.map((item, index) => (
            <button
              key={`${item.label}-${item.areaSqft}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "min-h-12 flex-none snap-start rounded-full border px-5 py-2 text-left transition-all duration-300 sm:flex-1",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
                index === activeIndex
                  ? "border-bronze-500 bg-bronze-500 text-white shadow-[0_8px_22px_-8px_rgba(234,88,12,0.6)]"
                  : "border-ink-800/15 bg-white text-ink-700 hover:border-ink-900 hover:text-ink-900",
              )}
            >
              <span className="block whitespace-nowrap font-head text-sm font-bold">{item.label}</span>
              <span
                className={cn(
                  "block whitespace-nowrap text-xs",
                  index === activeIndex ? "text-white/85" : "text-ink-500",
                )}
              >
                {formatArea(item.areaSqft)}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-600">
          Spaces in this plan
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
          {plan.rooms.map((room) => (
            <li
              key={room.label}
              className="flex min-w-0 items-baseline justify-between gap-3 rounded-2xl border border-ink-800/10 bg-white px-4 py-3 transition-colors duration-300 hover:border-bronze-500/40"
            >
              <span className="truncate text-sm font-medium text-ink-800">{room.label}</span>
              <span className="shrink-0 text-xs text-ink-500">
                {formatDimension(room.width)} &times; {formatDimension(room.height)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-ink-800/10 bg-white px-5 py-3.5">
          <p className="text-sm text-ink-700">
            Is the pricing &amp; floor plan helpful?
          </p>
          <div className="flex items-center gap-2" role="group" aria-label="Rate this floor plan">
            <button
              type="button"
              aria-pressed={helpfulVote === "yes"}
              aria-label="Yes, helpful"
              onClick={() => setHelpfulVote("yes")}
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-all duration-300",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
                helpfulVote === "yes"
                  ? "border-bronze-500 bg-bronze-500 text-white"
                  : "border-ink-800/15 text-ink-600 hover:border-ink-900 hover:text-ink-900",
              )}
            >
              <ThumbsUp className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-pressed={helpfulVote === "no"}
              aria-label="No, not helpful"
              onClick={() => setHelpfulVote("no")}
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-all duration-300",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
                helpfulVote === "no"
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-800/15 text-ink-600 hover:border-ink-900 hover:text-ink-900",
              )}
            >
              <ThumbsDown className="size-4" aria-hidden="true" />
            </button>
          </div>
          <p aria-live="polite" className="w-full text-xs text-ink-500 sm:w-auto">
            {helpfulVote ? "Thanks for your feedback." : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
