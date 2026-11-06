import { Home, Phone } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

type Props = {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
};

export function EmptyInventory({
  title,
  body,
  primaryHref = "/contact",
  primaryLabel = "Leave your details",
}: Props) {
  return (
    <Reveal y={32}>
      <div className="relative overflow-hidden rounded-[2.5rem] border border-ink-800/10 bg-cream-200 px-6 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-bronze-300/30 blur-3xl"
        />
        <div className="relative">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-white text-bronze-500 shadow-card">
            <Home className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mx-auto mt-7 max-w-2xl font-head text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink-950">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
            {body}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <PillButton href={primaryHref}>{primaryLabel}</PillButton>
            {site.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-800/20 bg-white px-6 text-sm font-semibold text-ink-900 transition-colors duration-300 hover:bg-ink-800/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500"
              >
                <Phone className="size-4 text-bronze-500" aria-hidden="true" />
                Call {phone}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
