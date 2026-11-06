import {
  BedDouble,
  Building2,
  CalendarDays,
  HardHat,
  IndianRupee,
  KeyRound,
  LandPlot,
  Ruler,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectDetail } from "@/data/types";
import {
  formatArea,
  formatNumber,
  pricePerSqftLabel,
} from "@/lib/format";

type Props = {
  project: Project;
  detail: ProjectDetail;
};

export function KeyFacts({ project, detail }: Props) {
  const facts: { label: string; value: string; icon: LucideIcon }[] = [
    { label: "Land area", value: `${detail.landAreaAcres} acres`, icon: LandPlot },
    { label: "Project size", value: detail.towers === 0 ? `${formatNumber(detail.totalUnits)} units` : `${formatNumber(detail.towers)} towers - ${formatNumber(detail.totalUnits)} units`, icon: Building2 },
    { label: "Sizes", value: `${formatArea(detail.carpetMin)} - ${formatArea(detail.carpetMax)}`, icon: Ruler },
    { label: "Launch date", value: detail.launchDate, icon: CalendarDays },
    { label: "Possession", value: detail.possessionDate, icon: KeyRound },
    { label: "Configurations", value: project.bhks.join(", "), icon: BedDouble },
    { label: "Avg. price", value: `${pricePerSqftLabel(detail.pricePerSqft)} / sq.ft`, icon: IndianRupee },
    { label: "Developer", value: detail.developer, icon: HardHat },
  ];

  return (
    <div className="rounded-[2rem] border border-ink-800/10 bg-white p-5 shadow-card sm:p-7 lg:rounded-[2.5rem] lg:p-9">
      <h3 className="font-head text-xl font-extrabold tracking-[-0.02em] text-ink-950 sm:text-2xl">
        Why <span className="text-bronze-500">{project.name}?</span>
      </h3>
      <ul className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
        {facts.map((fact) => {
          const Icon = fact.icon;
          return (
            <li
              key={fact.label}
              className="group flex min-w-0 items-start gap-3 rounded-[1.5rem] bg-cream-200 p-4 transition-all duration-500 hover:-translate-y-0.5 hover:bg-white hover:shadow-card"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-bronze-500 transition-colors duration-500 group-hover:bg-bronze-500 group-hover:text-white">
                <Icon className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
                  {fact.label}
                </span>
                <span className="mt-1 block break-words text-sm font-semibold leading-snug text-ink-900">
                  {fact.value}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-ink-800/10 pt-5 sm:gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-sm font-semibold text-white">
          <ShieldCheck className="size-4 text-glow" aria-hidden="true" />
          RERA approved
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-cream-200 px-4 py-2 text-sm font-semibold text-ink-800">
          RERA ID {detail.reraId}
        </span>
      </div>
    </div>
  );
}
