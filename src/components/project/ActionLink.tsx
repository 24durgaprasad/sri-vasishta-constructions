import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "outline" | "glass";

const styles: Record<Variant, { pill: string; chip: string }> = {
  primary: {
    pill: "bg-bronze-500 text-white hover:bg-bronze-600",
    chip: "bg-white text-bronze-600",
  },
  light: {
    pill: "bg-white text-ink-900 hover:bg-cream-200",
    chip: "bg-bronze-500 text-white",
  },
  outline: {
    pill: "border border-ink-800/20 bg-transparent text-ink-900 hover:bg-ink-800/5",
    chip: "bg-bronze-500 text-white",
  },
  glass: {
    pill: "border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
    chip: "bg-white text-ink-900",
  },
};

/**
 * Plain `<a>` that looks like `PillButton`. Used for tel:/download links where a
 * client-routed `Link` is not appropriate.
 */
export function ActionLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Replaces the default arrow icon inside the chip. */
  icon?: React.ReactNode;
  className?: string;
} & Omit<React.ComponentProps<"a">, "href" | "className" | "children">) {
  const s = styles[variant];
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition-colors duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
        s.pill,
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out",
          !icon && "group-hover:rotate-45",
          s.chip,
        )}
      >
        {icon ?? <ArrowUpRight className="size-[1.1em]" strokeWidth={2} aria-hidden="true" />}
      </span>
    </a>
  );
}
