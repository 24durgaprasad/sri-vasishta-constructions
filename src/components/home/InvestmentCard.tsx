import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/types";
import { priceRangeLabel, projectHref } from "@/lib/format";
import { CardCarousel } from "./CardCarousel";

export function InvestmentCard({ project }: { project: Project }) {
  const href = projectHref(project.name);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink-800/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:flex-row">
      {/* Left/top image carousel */}
      <div className="relative z-20 m-2 aspect-[16/10] shrink-0 overflow-hidden rounded-[1.5rem] bg-cream-200 sm:aspect-auto sm:min-h-[13.75rem] sm:w-[42%]">
        <div className="relative h-full min-h-[13.75rem] w-full">
          <CardCarousel
            images={project.images.slice(0, 3)}
            alt={`${project.name}, ${project.locality}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 30vw"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/45 via-ink-950/0 to-ink-950/10"
        />

        <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-full bg-bronze-500 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white shadow-sm">
          High ROI
        </span>
      </div>

      {/* Right/bottom content */}
      <div className="flex flex-1 flex-col justify-between gap-5 px-6 pb-6 pt-3 sm:py-6 sm:pl-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-bronze-600">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{project.locality}</span>
            </span>

            {project.badge ? (
              <span className="shrink-0 rounded-full bg-cream-200 px-3 py-1 text-[0.68rem] font-semibold text-ink-700">
                {project.badge}
              </span>
            ) : null}
          </div>

          <h3
            className="mt-3 line-clamp-1 font-head text-xl font-bold leading-tight tracking-tight text-ink-950 transition-colors duration-300 group-hover:text-bronze-600"
            title={project.name}
          >
            {project.name}
          </h3>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Configurations">
            {project.bhks.map((bhk) => (
              <li
                key={bhk}
                className="rounded-full border border-ink-800/15 px-3 py-1 text-xs font-semibold text-ink-700"
              >
                {bhk}
              </li>
            ))}
            <li className="rounded-full bg-cream-200 px-3 py-1 text-xs font-semibold text-ink-700">
              Ready for investment
            </li>
          </ul>
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-ink-800/10 pt-4">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
              Price range
            </p>
            <p className="mt-1 font-head text-lg font-extrabold tracking-tight text-ink-950 sm:text-xl">
              {priceRangeLabel(project.priceMin, project.priceMax)}
            </p>
          </div>

          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream-200 text-ink-900 transition-all duration-500 group-hover:rotate-45 group-hover:bg-bronze-500 group-hover:text-white">
            <ArrowUpRight className="size-5" aria-hidden="true" />
            <span className="sr-only">Details</span>
          </span>
        </div>
      </div>

      <Link
        href={href}
        className="absolute inset-0 z-10 rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500"
        aria-label={`View details for ${project.name}, ${project.locality}`}
      />
    </article>
  );
}
