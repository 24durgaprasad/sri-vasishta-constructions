import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/types";
import { priceRangeLabel, projectHref } from "@/lib/format";

export function NearbyProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {projects.map((project) => (
        <li key={project.id} className="min-w-0">
          <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink-800/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
              <Image
                src={project.images[0]}
                alt={`${project.name}, ${project.locality}`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 inline-flex max-w-[70%] items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-800 backdrop-blur">
                <MapPin className="size-3.5 shrink-0 text-bronze-500" aria-hidden="true" />
                <span className="truncate">{project.locality}</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-ink-900 transition-all duration-500 group-hover:rotate-45 group-hover:bg-bronze-500 group-hover:text-white"
              >
                <ArrowUpRight className="size-5" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
              <div>
                <h3
                  className="font-head text-xl font-extrabold leading-tight tracking-[-0.02em] text-ink-950 transition-colors duration-300 group-hover:text-bronze-600"
                  title={project.name}
                >
                  {project.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.bhks.map((bhk) => (
                    <li
                      key={bhk}
                      className="rounded-full border border-ink-800/15 px-3.5 py-1.5 text-xs font-semibold text-ink-700"
                    >
                      {bhk}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-ink-800/10 pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-500">
                  Price range
                </p>
                <p className="mt-1 font-head text-lg font-bold tracking-tight text-ink-950">
                  {priceRangeLabel(project.priceMin, project.priceMax)}
                </p>
              </div>
            </div>

            <Link
              href={projectHref(project.name)}
              className="absolute inset-0 z-10 rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500"
              aria-label={`View details for ${project.name}, ${project.locality}`}
            />
          </article>
        </li>
      ))}
    </ul>
  );
}
