import type { SpecGroup } from "@/data/types";
import { AccordionItem } from "./Disclosure";

export function SpecsAccordion({ groups }: { groups: SpecGroup[] }) {
  if (groups.length === 0) return null;

  return (
    <div className="space-y-3">
      {groups.map((group, index) => (
        <AccordionItem key={group.category} title={group.category} defaultOpen={index === 0}>
          <dl className="grid gap-3 border-t border-ink-800/10 pt-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.rows.map((row) => (
              <div key={row.label} className="rounded-2xl bg-cream-200 px-4 py-3.5">
                <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  {row.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-ink-900">{row.value}</dd>
              </div>
            ))}
          </dl>
        </AccordionItem>
      ))}
    </div>
  );
}
