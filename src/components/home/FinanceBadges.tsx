const badges = ["EMI available", "Loan available"];

type Tone = "overlay" | "outline-navy" | "light-inline" | "hero";

const toneClasses: Record<Tone, string> = {
  overlay: "bg-white/85 text-ink-900 backdrop-blur-md",
  "outline-navy": "border border-bronze-500/50 text-bronze-600",
  "light-inline": "bg-cream-200 text-ink-700",
  hero: "border border-white/25 bg-white/10 text-white backdrop-blur-md",
};

export function FinanceBadges({ tone = "overlay" }: { tone?: Tone; dark?: boolean }) {
  if (tone === "overlay") {
    return (
      <span className="pointer-events-none absolute right-4 top-4 z-30 flex max-w-[55%] flex-wrap justify-end gap-1.5">
        {badges.map((label) => (
          <span
            key={label}
            className={`rounded-full px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${toneClasses.overlay}`}
          >
            {label}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="flex flex-wrap gap-2">
      {badges.map((label) => (
        <span
          key={label}
          className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] ${toneClasses[tone]}`}
        >
          {label}
        </span>
      ))}
    </span>
  );
}
