import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/home/SectionHeader";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  /** Alternating section background: white or soft cream. */
  tone?: "white" | "soft";
  children: React.ReactNode;
  className?: string;
};

/** Shared section shell: rhythm, background, header and reveal-on-scroll. */
export function ProjectSection({
  id,
  eyebrow,
  title,
  accent,
  description,
  tone = "white",
  children,
  className,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "scroll-mt-36 py-16 lg:py-28",
        tone === "soft" ? "bg-cream-200" : "bg-white",
        className,
      )}
    >
      <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
        <Reveal y={36}>
          <SectionHeader
            id={`${id}-heading`}
            eyebrow={eyebrow}
            title={title}
            accent={accent}
            description={description}
          />
        </Reveal>
        <Reveal y={56}>{children}</Reveal>
      </div>
    </section>
  );
}
