import { cn } from "@/lib/cn";

/**
 * Clean, rounded filter surface that sticks beneath the floating header on
 * large screens while the results grid scrolls.
 */
export function ListingToolbar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "z-30 rounded-[2rem] border border-ink-800/10 bg-white/90 p-3 shadow-card backdrop-blur-xl sm:p-4 lg:sticky lg:top-24",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Result count line — number in the heading font, rest muted. */
export function ResultCount({
  count,
  noun = "project",
  plural = `${noun}s`,
  suffix,
}: {
  count: number;
  noun?: string;
  plural?: string;
  suffix?: React.ReactNode;
}) {
  return (
    <p className="text-sm text-ink-600" aria-live="polite">
      <span className="font-head text-2xl font-extrabold tracking-tight text-ink-950">{count}</span>{" "}
      {count === 1 ? noun : plural}
      {suffix}
    </p>
  );
}
