"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function PromiseSection({ images }: { images: string[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
          const speed = Number(el.dataset.float);
          gsap.fromTo(
            el,
            { y: speed * 90 },
            {
              y: speed * -160,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const [a, b] = images;

  return (
    <section ref={root} className="relative overflow-hidden bg-cream-100 py-28 lg:py-48">
      {a ? (
        <div
          data-float="1"
          className="absolute -left-6 top-[14%] hidden aspect-[3/4] w-52 overflow-hidden rounded-[1.75rem] shadow-2xl lg:block xl:left-[4%] xl:w-60"
        >
          <Image src={a} alt="" fill sizes="240px" className="object-cover" />
        </div>
      ) : null}
      {b ? (
        <div
          data-float="1.6"
          className="absolute -right-6 bottom-[12%] hidden aspect-square w-56 overflow-hidden rounded-[1.75rem] shadow-2xl lg:block xl:right-[4%] xl:w-64"
        >
          <Image src={b} alt="" fill sizes="260px" className="object-cover" />
        </div>
      ) : null}

      <div className="relative mx-auto max-w-5xl px-6 text-center sm:px-10">
        <Eyebrow className="justify-center">Our promise</Eyebrow>
        <ScrollWords
          className="mt-8 font-head text-[clamp(1.75rem,4.1vw,3.6rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink-900"
          highlight={["address", "RERA-approved", "honestly", "time"]}
          text="We don't just build apartments. We build the address you'll proudly share with family. RERA-approved, honestly priced and handed over on time, from the hills of Madhurawada to the harbour of Gajuwaka."
        />
      </div>
    </section>
  );
}
