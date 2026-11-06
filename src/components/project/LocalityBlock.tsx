import { MapPin, TrendingDown, TrendingUp } from "lucide-react";
import type { Project, ProjectDetail } from "@/data/types";
import { pricePerSqftLabel } from "@/lib/format";

type Props = {
  project: Project;
  detail: ProjectDetail;
};

export function LocalityBlock({ project, detail }: Props) {
  const rising = detail.localityPriceTrend >= 0;
  const TrendIcon = rising ? TrendingUp : TrendingDown;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-stretch lg:gap-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-800 p-7 text-white sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-bronze-500/25 blur-3xl"
        />
        <p className="relative text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/70">
          {project.locality}
        </p>
        <p className="relative mt-4 font-head text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-none tracking-[-0.03em] text-glow">
          {pricePerSqftLabel(detail.localityPricePerSqft)}
          <span className="ml-1 text-base font-medium tracking-normal text-white/70"> / sq.ft</span>
        </p>
        <p className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
          <TrendIcon className="size-4 text-glow" aria-hidden="true" />
          {rising ? "+" : ""}
          {detail.localityPriceTrend}% over the last year
        </p>
        <p className="relative mt-6 max-w-md text-sm leading-relaxed text-white/75">
          Average residential rate in {project.locality}, {project.city}. Rates are
          indicative and vary by building age, floor and exact location within the
          locality.
        </p>
      </div>

      <div className="rounded-[2.5rem] border border-ink-800/10 bg-white p-7 shadow-card sm:p-10">
        <h3 className="font-head text-xl font-extrabold tracking-[-0.02em] text-ink-950">
          Around this <span className="text-bronze-500">project</span>
        </h3>
        <ul className="mt-5 divide-y divide-ink-800/10">
          {detail.nearby.map((place) => (
            <li
              key={place.name}
              className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
            >
              <span className="flex min-w-0 items-center gap-3 text-sm text-ink-800">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream-200 text-bronze-500">
                  <MapPin className="size-3.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 break-words">{place.name}</span>
              </span>
              <span className="shrink-0 rounded-full bg-cream-200 px-3 py-1 text-xs font-semibold text-ink-900">
                {place.distance}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
