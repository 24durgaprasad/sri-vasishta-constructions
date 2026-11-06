import Link from "next/link";
import { cn } from "@/lib/cn";

export type FilterItem = {
  label: string;
  href: string;
  active?: boolean;
  params?: Record<string, string | undefined>;
};

type Props = {
  items: FilterItem[];
  extraParams?: Record<string, string | undefined>;
  label: string;
};

const withParams = (href: string, extra: Record<string, string | undefined>) => {
  const [path, existing = ""] = href.split("?");
  const params = new URLSearchParams(existing);

  Object.entries(extra).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
  });

  const query = params.toString();
  return query ? `${path}?${query}` : path;
};

export function ListingFilters({ items, extraParams = {}, label }: Props) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => {
        const href = withParams(item.href, { ...extraParams, ...item.params });
        return (
          <Link
            key={item.label}
            href={href}
            aria-current={item.active ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-300",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
              item.active
                ? "border-bronze-500 bg-bronze-500 text-white"
                : "border-ink-800/15 bg-white text-ink-700 hover:border-ink-800/35 hover:text-ink-900",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
