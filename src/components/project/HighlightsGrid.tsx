import { Sparkles } from "lucide-react";
import { ShowMore } from "./Disclosure";

function HighlightCard({ text, index }: { text: string; index: number }) {
  return (
    <li className="group flex items-start gap-4 rounded-[2rem] border border-ink-800/10 bg-white p-5 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-6">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-bronze-500/10 text-bronze-600 transition-all duration-500 group-hover:rotate-12 group-hover:bg-bronze-500 group-hover:text-white">
        <Sparkles className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <span
          aria-hidden="true"
          className="block font-head text-xs font-semibold text-ink-400"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="mt-1 text-[0.95rem] font-medium leading-relaxed text-ink-800">{text}</p>
      </div>
    </li>
  );
}

export function HighlightsGrid({ items }: { items: string[] }) {
  const first = items.slice(0, 4);
  const rest = items.slice(4);

  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {first.map((item, index) => (
          <HighlightCard key={item} text={item} index={index} />
        ))}
      </ul>
      {rest.length > 0 ? (
        <ShowMore
          moreLabel={`Show all ${items.length} highlights`}
          className="mt-6"
          innerClassName="pb-6"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((item, index) => (
              <HighlightCard key={item} text={item} index={index + first.length} />
            ))}
          </ul>
        </ShowMore>
      ) : null}
    </div>
  );
}
