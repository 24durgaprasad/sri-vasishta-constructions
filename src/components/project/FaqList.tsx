import type { FaqItem } from "@/data/types";
import { AccordionItem } from "./Disclosure";

export function FaqList({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-3 lg:mx-0">
      {items.map((item) => (
        <AccordionItem key={item.question} title={item.question}>
          <p className="border-t border-ink-800/10 pt-5 text-sm leading-relaxed text-ink-700 sm:text-base">
            {item.answer}
          </p>
        </AccordionItem>
      ))}
    </div>
  );
}
