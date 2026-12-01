import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { projectsInCategory, type PropertyCategory } from "@/lib/catalog";

const categoryImages: Record<PropertyCategory, string> = {
  flats: "/images/projects/towers-court.jpg",
  houses: "/images/projects/villa-front.jpg",
  villas: "/images/projects/villa-lawn.jpg",
  plots: "/images/projects/hilltop-estate.jpg",
  commercial: "/images/projects/modern-apartments.jpg",
};

type Category = { id: PropertyCategory; label: string; href: string; description: string };

/** Large rounded photo tiles — one per property category. */
export function CategoryTiles({
  categories,
  counts,
}: {
  categories: Category[];
  /** Optional override of project counts keyed by category id. */
  counts?: Partial<Record<PropertyCategory, number>>;
}) {
  return (
    <Reveal stagger={0.09} y={56} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
      {categories.map((category, i) => {
        const count = counts?.[category.id] ?? projectsInCategory(category.id).length;
        // 3 + 2 editorial rhythm on large screens.
        const span = i < 3 ? "lg:col-span-2" : "lg:col-span-3";
        const lonely = i === categories.length - 1 && categories.length % 2 === 1;

        return (
          <Link
            key={category.id}
            href={category.href}
            className={cn(
              "group relative isolate flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink-800 p-6 sm:min-h-[22.5rem] sm:p-7",
              "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-500",
              span,
              lonely && "sm:max-lg:col-span-2",
            )}
          >
            <Image
              src={categoryImages[category.id]}
              alt=""
              fill
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="-z-10 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/90 via-ink-950/25 to-ink-950/10" />

            <div className="flex items-start justify-between">
              <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-800 backdrop-blur">
                {count} {count === 1 ? "project" : "projects"}
              </span>
              <span className="grid size-11 place-items-center rounded-full bg-white text-ink-900 transition-all duration-500 group-hover:rotate-45 group-hover:bg-bronze-500 group-hover:text-white">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
            </div>

            <div className="text-white">
              <h3 className="font-head text-3xl font-extrabold leading-tight tracking-[-0.02em]">
                {category.label}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/80">
                {category.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-glow">
                View {category.label.toLowerCase()}
              </span>
            </div>
          </Link>
        );
      })}
    </Reveal>
  );
}
