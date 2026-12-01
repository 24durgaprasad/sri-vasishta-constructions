"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { photoLabel } from "@/lib/gallery";

type Props = {
  images: string[];
  alt: string;
  initialIndex?: number;
  onClose: () => void;
};

export function GalleryLightbox({ images, alt, initialIndex = 0, onClose }: Props) {
  const [index, setIndex] = useState(initialIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);

  const total = images.length;

  const goTo = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  );

  useEffect(() => {
    openerRef.current = document.activeElement;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (openerRef.current instanceof HTMLElement) openerRef.current.focus();
    };
  }, [goTo, index, onClose]);

  if (total === 0) return null;

  const current = images[index];

  // Portalled to <body> so transformed ancestors (scroll reveals) can't
  // break `position: fixed`.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} photo gallery`}
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex animate-[fade-in_0.35s_ease-out_both] flex-col bg-ink-950/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="mx-auto flex w-full max-w-[87.5rem] items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <p aria-live="polite" className="font-head text-sm font-bold tracking-wide text-white">
          <span className="text-glow">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-white/50"> / {String(total).padStart(2, "0")}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid size-12 place-items-center rounded-full bg-white text-ink-900 transition-all duration-300 hover:rotate-90 hover:bg-bronze-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center gap-2 px-3 pb-4 sm:gap-4 sm:px-6"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:border-bronze-500 hover:bg-bronze-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5">
            <path d="m12 5-5 5 5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="relative min-h-0 w-full max-w-5xl self-stretch overflow-hidden rounded-[2rem]">
          <Image
            key={current}
            src={current}
            alt={`${alt} — ${photoLabel(current, index)}`}
            fill
            sizes="90vw"
            className="animate-[fade-in_0.5s_ease-out_both] object-contain"
          />
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-900 backdrop-blur-sm">
            {photoLabel(current, index)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:border-bronze-500 hover:bg-bronze-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5">
            <path d="m8 5 5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>,
    document.body,
  );
}
