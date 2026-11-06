import type { Configuration } from "@/data/types";
import { formatArea, priceRangeLabel } from "@/lib/format";

export function PriceTable({ configurations }: { configurations: Configuration[] }) {
  if (configurations.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-[2rem] border border-ink-800/10 bg-white shadow-card lg:rounded-[2.5rem]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          <caption className="sr-only">
            Price range by configuration
          </caption>
          <thead>
            <tr className="bg-ink-900 text-white">
              <th scope="col" className="px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/80 sm:px-8">
                Configuration
              </th>
              <th scope="col" className="px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/80 sm:px-8">
                Carpet area
              </th>
              <th scope="col" className="px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/80 sm:px-8">
                Price range
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800/10">
            {configurations.map((config) => (
              <tr
                key={config.label}
                className="bg-white transition-colors duration-300 hover:bg-cream-200/70"
              >
                <th
                  scope="row"
                  className="whitespace-nowrap px-5 py-5 font-head text-base font-bold tracking-tight text-ink-950 sm:px-8"
                >
                  {config.label}
                </th>
                <td className="whitespace-nowrap px-5 py-5 text-sm text-ink-700 sm:px-8">
                  {formatArea(config.areaSqft)}
                </td>
                <td className="whitespace-nowrap px-5 py-5 font-head text-base font-bold text-bronze-600 sm:px-8">
                  {priceRangeLabel(config.priceMin, config.priceMax)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-ink-800/10 bg-cream-200 px-5 py-4 text-xs leading-relaxed text-ink-600 sm:px-8">
        Prices are indicative and exclude maintenance, floor rise, stamp duty,
        registration and GST. Final pricing is confirmed at booking.
      </p>
    </div>
  );
}
