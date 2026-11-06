"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

type Props = {
  images: string[];
  alt: string;
  sizes: string;
};

const imageClass =
  "object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110";

const navButton =
  "absolute top-1/2 z-20 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-md backdrop-blur transition-all duration-300 hover:bg-bronze-500 hover:text-white focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500 group-hover:opacity-100 sm:grid";

export function CardCarousel({ images, alt, sizes }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  if (images.length < 2) {
    return <Image src={images[0]} alt={alt} fill sizes={sizes} className={imageClass} />;
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${alt} photos`}
      className="relative h-full w-full"
    >
      <div ref={emblaRef} className="h-full overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {images.map((src, index) => (
            <div
              key={src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${images.length}`}
              className="relative h-full min-w-0 shrink-0 grow-0 basis-full"
            >
              <Image
                src={src}
                alt={index === 0 ? alt : `${alt} — photo ${index + 1}`}
                fill
                sizes={sizes}
                className={imageClass}
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label={`Previous photo for ${alt}`}
        onClick={() => emblaApi?.scrollPrev()}
        className={`${navButton} left-3`}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
          <path d="m12 5-5 5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={`Next photo for ${alt}`}
        onClick={() => emblaApi?.scrollNext()}
        className={`${navButton} right-3`}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
          <path d="m8 5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-white/90 px-3 py-1 font-head text-[0.68rem] font-bold text-ink-900 backdrop-blur"
      >
        {selected + 1} / {images.length}
      </span>
    </div>
  );
}
