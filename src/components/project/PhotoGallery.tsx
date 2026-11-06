"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { photoLabel } from "@/lib/gallery";
import { cn } from "@/lib/cn";
import { GalleryLightbox } from "./GalleryLightbox";

type Props = {
  projectName: string;
  locality: string;
  images: string[];
};

export function PhotoGallery({ projectName, locality, images }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (images.length < 2) return null;

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const active = images[safeIndex];
  const total = images.length;
  const step = (delta: number) => setActiveIndex((((safeIndex + delta) % total) + total) % total);

  const arrow =
    "grid size-12 place-items-center rounded-full bg-white/90 text-ink-900 shadow-card backdrop-blur-md transition-all duration-300 hover:bg-bronze-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink-800 sm:aspect-[16/9] lg:rounded-[2.5rem]">
        <Image
          key={active}
          src={active}
          alt={`${projectName}, ${locality} — ${photoLabel(active, safeIndex)}`}
          fill
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="animate-[fade-in_0.7s_ease-out_both] object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-ink-950/10" />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-900 backdrop-blur-md sm:left-6 sm:top-6">
          {photoLabel(active, safeIndex)}
        </span>
        <button
          type="button"
          onClick={() => setLightboxIndex(safeIndex)}
          aria-label="View photo full screen"
          className={cn(arrow, "absolute right-4 top-4 sm:right-6 sm:top-6")}
        >
          <Maximize2 className="size-5" aria-hidden="true" />
        </button>

        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 sm:inset-x-6 sm:bottom-6">
          <span className="rounded-full bg-ink-950/60 px-4 py-2 font-head text-xs font-bold tracking-wide text-white backdrop-blur-md">
            <span className="text-glow">{String(safeIndex + 1).padStart(2, "0")}</span>
            <span className="text-white/60"> / {String(total).padStart(2, "0")}</span>
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={arrow}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={arrow}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={`${projectName} photos`}
        className="no-scrollbar -mx-1 mt-4 flex gap-3 overflow-x-auto px-1 py-2"
      >
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            role="tab"
            aria-selected={index === safeIndex}
            aria-label={`Show ${photoLabel(src, index)}`}
            onClick={() => setActiveIndex(index)}
            title={photoLabel(src, index)}
            className={cn(
              "relative h-20 w-32 shrink-0 overflow-hidden rounded-2xl transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500",
              index === safeIndex
                ? "outline-2 outline-offset-2 outline-bronze-500"
                : "opacity-60 hover:opacity-100",
            )}
          >
            <Image src={src} alt="" fill sizes="128px" className="object-cover" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null ? (
        <GalleryLightbox
          images={images}
          alt={`${projectName}, ${locality}`}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      ) : null}
    </div>
  );
}
