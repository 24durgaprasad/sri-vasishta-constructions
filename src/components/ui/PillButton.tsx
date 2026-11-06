import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "dark" | "light" | "outline" | "bronze";

const styles: Record<Variant, { pill: string; chip: string }> = {
  // Primary: orange pill with a white arrow chip
  dark: {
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
  // Charcoal alternative
  bronze: {
    pill: "bg-ink-900 text-white hover:bg-ink-800",
    chip: "bg-white text-ink-900",
  },
};

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  /** Hide the circular arrow chip. */
  plain?: boolean;
} & (
  | ({ href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">)
  | ({ href?: undefined } & Omit<React.ComponentProps<"button">, "className" | "children">)
);

export function PillButton({
  children,
  variant = "dark",
  size = "md",
  className,
  plain,
  ...rest
}: Props) {
  const s = styles[variant];
  const base = cn(
    "group inline-flex items-center gap-3 rounded-full font-medium transition-colors duration-300",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
    size === "lg" ? "py-2 pl-7 pr-2 text-base" : "py-1.5 pl-5 pr-1.5 text-sm",
    plain && (size === "lg" ? "pr-7" : "pr-5"),
    s.pill,
    className,
  );

  const chip = plain ? null : (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-out group-hover:rotate-45",
        size === "lg" ? "size-11" : "size-9",
        s.chip,
      )}
    >
      <ArrowUpRight className="size-[1.1em]" strokeWidth={2} aria-hidden="true" />
    </span>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={base} {...linkProps}>
        <span>{children}</span>
        {chip}
      </Link>
    );
  }

  const buttonProps = rest as React.ComponentProps<"button">;
  return (
    <button type="button" className={base} {...buttonProps}>
      <span>{children}</span>
      {chip}
    </button>
  );
}
