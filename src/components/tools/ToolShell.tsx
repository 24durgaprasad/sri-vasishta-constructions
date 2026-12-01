import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

const tools = [
  { href: "/tools/emi-calculator", label: "EMI calculator" },
  { href: "/tools/eligibility", label: "Eligibility calculator" },
  { href: "/tools/affordability", label: "Affordability calculator" },
  { href: "/tools/price", label: "Price calculator" },
];

type Props = {
  slug: string;
  title: string;
  description: string;
  children: ReactNode;
  notes: { title: string; body: string }[];
};

export function ToolShell({ slug, title, description, children, notes }: Props) {
  const current = tools.find((tool) => tool.href === `/tools/${slug}`);

  return (
    <>
      <PageHero
        eyebrow="Tools"
        title={title}
        description={description}
        parent={{ label: "Tools", href: "/tools/emi-calculator" }}
      >
        <nav aria-label="Calculator tools" className="flex flex-wrap gap-2">
          {tools.map((tool) => {
            const active = tool.href === `/tools/${slug}`;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300",
                  active
                    ? "border-bronze-500 bg-bronze-500 text-white"
                    : "border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-ink-900",
                )}
              >
                {tool.label}
              </Link>
            );
          })}
        </nav>
        <span className="sr-only">{current?.label}</span>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[87.5rem] gap-10 px-6 sm:px-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <Reveal y={36}>{children}</Reveal>

          <aside aria-label="About this calculator" className="lg:sticky lg:top-28 lg:self-start">
            <Reveal stagger={0.1} y={32} className="space-y-4">
              {notes.map((note, index) => (
                <div
                  key={note.title}
                  className="group rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <p className="font-head text-sm font-semibold text-bronze-500">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-head text-lg font-bold tracking-tight text-ink-950">
                    {note.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{note.body}</p>
                </div>
              ))}

              <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-6 text-cream-50 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 size-48 rounded-full bg-bronze-500/30 blur-3xl"
                />
                <h2 className="relative font-head text-xl font-extrabold tracking-tight">
                  Want a <span className="text-glow">real number?</span>
                </h2>
                <p className="relative mt-2 text-sm leading-relaxed text-cream-300">
                  Our team runs these figures against a specific project and current lender rates,
                  then sends you the sheet.
                </p>
                <div className="relative mt-5">
                  <PillButton href="/contact" variant="light">
                    Talk to us
                  </PillButton>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
