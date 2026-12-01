"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Images, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { Project, ProjectDetail } from "@/data/types";
import { formatArea, priceRangeLabel } from "@/lib/format";
import { gsap, useGSAP } from "@/lib/gsap";
import { GalleryLightbox } from "./GalleryLightbox";
import { ActionLink } from "./ActionLink";
import { PillButton } from "@/components/ui/PillButton";
import { FinanceBadges } from "@/components/home/FinanceBadges";
import { photoLabel } from "@/lib/gallery";
import { site } from "@/data/site";

type Props = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectHero({ project, detail }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const images = project.images;
  const thumbs = images.slice(0, 4);
  const extraCount = Math.max(images.length - 4, 0);
  const heroAlt = `${project.name}, ${project.locality}`;

  const facts = [
    { label: "Configurations", value: project.bhks.join(", ") },
    { label: "Sizes", value: `${formatArea(detail.carpetMin)} - ${formatArea(detail.carpetMax)}` },
    { label: "Possession", value: detail.possessionDate },
  ];

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Slow settle of the photo on load.
        gsap.fromTo(
          "[data-hero-img]",
          { scale: 1.16 },
          { scale: 1, duration: 2.6, ease: "expo.out" },
        );
        // Gentle parallax as the banner scrolls away.
        gsap.to("[data-hero-par]", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.from("[data-hero-in]", {
          y: 36,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.1,
        });
        gsap.from("[data-hero-panel]", {
          y: 56,
          opacity: 0,
          duration: 1.4,
          ease: "expo.out",
          delay: 0.45,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label={`${project.name} overview`} className="bg-white px-3 pb-2 pt-3 sm:px-5">
      <div className="relative isolate mx-auto flex min-h-[46rem] max-w-[100rem] flex-col overflow-hidden rounded-[2rem] bg-ink-900 lg:min-h-[min(94svh,58rem)] lg:rounded-[2.75rem]">
        <div data-hero-par className="absolute inset-x-0 -inset-y-[12%] -z-10 will-change-transform">
          <div data-hero-img className="absolute inset-0 will-change-transform">
            <Image
              src={images[0]}
              alt={heroAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/95 via-ink-950/45 to-ink-950/50" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink-950/70 via-ink-950/10 to-transparent lg:block" />

        <div className="relative mx-auto flex w-full max-w-[87.5rem] flex-1 flex-col justify-between gap-10 px-6 pb-7 pt-24 sm:px-10 sm:pb-10 lg:pb-12 lg:pt-28">
          <nav aria-label="Breadcrumb" data-hero-in>
            <ol className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-white/70">
              <li>
                <Link href="/" className="flex min-h-11 items-center transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="flex min-h-11 items-center transition-colors hover:text-white">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="truncate text-white" aria-current="page">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <ul data-hero-in className="flex flex-wrap items-center gap-2">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-900 backdrop-blur">
                  <MapPin className="size-3.5 text-bronze-500" aria-hidden="true" />
                  {project.locality}, {project.city}
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <ShieldCheck className="size-3.5 text-glow" aria-hidden="true" />
                  RERA ID {detail.reraId}
                </li>
                {project.badge ? (
                  <li className="rounded-full bg-bronze-500 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white">
                    {project.badge}
                  </li>
                ) : null}
              </ul>

              <h1
                data-hero-in
                className="mt-6 text-balance font-head text-[clamp(2.4rem,6.4vw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white"
              >
                {project.name}
              </h1>
              <p data-hero-in className="mt-4 text-base text-white/80 sm:text-lg">
                By <span className="font-semibold text-white">{detail.developer}</span> in{" "}
                {project.locality}, {project.city}
              </p>

              <div data-hero-in className="mt-8 flex flex-wrap items-center gap-3">
                <PillButton href="#enquiry" size="lg">
                  Contact Developer
                </PillButton>
                <ActionLink
                  href={site.phoneHref}
                  variant="glass"
                  icon={<Phone className="size-4" aria-hidden="true" />}
                  className="min-h-14 pl-6 pr-2"
                >
                  Call sales
                </ActionLink>
              </div>
            </div>

            <div
              data-hero-panel
              className="rounded-[2rem] border border-white/20 bg-ink-950/35 p-4 text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-5 lg:ml-auto lg:w-full lg:max-w-[34rem]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Gallery
                </p>
                {images.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Images className="size-4" aria-hidden="true" />
                    View all {images.length} photos
                  </button>
                ) : null}
              </div>

              <div
                role="group"
                aria-label={`${project.name} photos`}
                className="mt-3 grid grid-cols-4 gap-2"
              >
                {thumbs.map((src, index) => {
                  const showMore = index === 3 && extraCount > 0;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      aria-label={
                        showMore
                          ? `Open gallery, ${extraCount} more photos`
                          : `Open photo ${index + 1} of ${images.length}`
                      }
                      title={photoLabel(src, index)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <Image
                        src={src}
                        alt={`${heroAlt} — ${photoLabel(src, index)}`}
                        fill
                        sizes="(max-width: 1024px) 22vw, 9vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      {showMore ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 grid place-items-center bg-ink-950/60 font-head text-lg font-bold text-white"
                        >
                          +{extraCount}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-white/15 pt-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Price range
                </p>
                <p className="mt-1 font-head text-3xl font-extrabold tracking-tight text-glow sm:text-4xl">
                  {priceRangeLabel(project.priceMin, project.priceMax)}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  Price excludes maintenance, floor rise, stamp duty, registration and GST.
                </p>
                <div className="mt-3">
                  <FinanceBadges tone="hero" />
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-white/60">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {lightboxIndex !== null ? (
        <GalleryLightbox
          images={images}
          alt={heroAlt}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      ) : null}
    </section>
  );
}
