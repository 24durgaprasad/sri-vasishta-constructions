import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";

type SectionHeaderProps = {
  eyebrow?: string;
  /** Heading. When `accent` is omitted, the last word is highlighted in orange. */
  title: string;
  /** Optional second phrase rendered in the orange accent colour. */
  accent?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  id?: string;
};

function splitTitle(title: string, accent?: string) {
  if (accent) return { lead: title, tail: accent };
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { lead: title, tail: "" };
  return { lead: words.slice(0, -1).join(" "), tail: words[words.length - 1] };
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  actionLabel,
  actionHref = "/projects",
  id,
}: SectionHeaderProps) {
  const { lead, tail } = splitTitle(title, accent);

  return (
    <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2
          id={id}
          className="mt-5 font-head text-[clamp(1.9rem,4vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink-950"
        >
          {lead}
          {tail ? (
            <>
              {" "}
              <span className="text-bronze-500">{tail}</span>
            </>
          ) : null}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>

      {actionLabel ? (
        <PillButton href={actionHref} variant="outline" className="shrink-0 self-start lg:self-auto">
          {actionLabel}
        </PillButton>
      ) : null}
    </div>
  );
}
