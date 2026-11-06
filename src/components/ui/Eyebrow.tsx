import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em]",
        tone === "dark" ? "text-ink-600" : "text-cream-300",
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="h-px w-14 bg-current opacity-40" />
    </p>
  );
}
