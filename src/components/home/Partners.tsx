import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { banks as staticBanks, interiorPartners as staticInteriors } from "@/data/partners";
import type { Partner } from "@/data/types";

function Row({ partners, dir, label }: { partners: Partner[]; dir: "left" | "right"; label: string }) {
  const track = [...partners, ...partners];
  return (
    <div className="marquee-paused relative overflow-hidden" role="region" aria-label={label}>
      <ul
        className={`marquee-track flex w-max items-center gap-5 ${
          dir === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {track.map((p, i) => (
          <li key={`${p.id}-${i}`} aria-hidden={i >= partners.length} className="shrink-0">
            <div
              title={p.name}
              className="flex h-20 w-52 items-center justify-center rounded-3xl border border-ink-800/10 bg-cream-50 px-6 opacity-80 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
            >
              {p.logoSrc ? (
                <Image
                  src={p.logoSrc}
                  alt={i < partners.length ? p.name : ""}
                  width={160}
                  height={40}
                  className="h-9 w-auto max-w-[9.375rem] object-contain"
                />
              ) : (
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-700">{p.name}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cream-100 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cream-100 to-transparent" />
    </div>
  );
}

export function Partners({ banks, interiorPartners }: { banks?: Partner[]; interiorPartners?: Partner[] }) {
  const bankList = banks && banks.length > 0 ? banks : staticBanks;
  const interiorList = interiorPartners && interiorPartners.length > 0 ? interiorPartners : staticInteriors;

  return (
    <section aria-labelledby="partners-heading" className="bg-cream-100 py-20 lg:py-32">
      <Reveal className="mx-auto mb-14 max-w-3xl px-6 text-center">
        <Eyebrow className="justify-center">Approved &amp; certified</Eyebrow>
        <h2
          id="partners-heading"
          className="mt-5 font-head text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink-950"
        >
          Loans from leading banks.
          <br />
          <span className="text-bronze-500">Interiors from leading names.</span>
        </h2>
      </Reveal>
      <div className="space-y-5">
        <Row partners={bankList} dir="left" label="Home loan partners" />
        <Row partners={interiorList} dir="right" label="Interior design partners" />
      </div>
    </section>
  );
}
