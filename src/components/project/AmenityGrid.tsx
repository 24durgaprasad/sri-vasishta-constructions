import { Check } from "lucide-react";
import type { AmenityGroup } from "@/data/types";
import { ShowMore } from "./Disclosure";

function AmenityList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-ink-700">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-bronze-500/10 text-bronze-600">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function AmenityCard({ group, index }: { group: AmenityGroup; index: number }) {
  return (
    <section className="group flex flex-col rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-head text-lg font-extrabold tracking-[-0.02em] text-ink-950">
          {group.category}
        </h3>
        <span
          aria-hidden="true"
          className="font-head text-sm font-semibold text-ink-400 transition-colors duration-500 group-hover:text-bronze-500"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-5">
        <AmenityList items={group.items.slice(0, 6)} />
      </div>
      {group.items.length > 6 ? (
        <ShowMore
          variant="link"
          moreLabel={`+${group.items.length - 6} more`}
          lessLabel="Show less"
          className="mt-2"
          innerClassName="pb-3 pt-2.5"
        >
          <AmenityList items={group.items.slice(6)} />
        </ShowMore>
      ) : null}
    </section>
  );
}

export function AmenityGrid({ amenities }: { amenities: AmenityGroup[] }) {
  if (amenities.length === 0) return null;
  const visible = amenities.slice(0, 4);
  const rest = amenities.slice(4);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {visible.map((group, index) => (
          <AmenityCard key={group.category} group={group} index={index} />
        ))}
      </div>
      {rest.length > 0 ? (
        <ShowMore
          moreLabel={`Show all ${amenities.length} amenity groups`}
          className="mt-6"
          innerClassName="grid gap-4 pb-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {rest.map((group, index) => (
            <AmenityCard key={group.category} group={group} index={index + visible.length} />
          ))}
        </ShowMore>
      ) : null}
    </div>
  );
}
