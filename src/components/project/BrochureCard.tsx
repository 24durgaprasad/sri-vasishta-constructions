import Image from "next/image";
import { Download } from "lucide-react";
import { ActionLink } from "./ActionLink";

type Props = {
  projectName: string;
  brochureUrl?: string;
  brochurePreview?: string[];
};

export function BrochureCard({ projectName, brochureUrl, brochurePreview }: Props) {
  if (!brochureUrl) return null;

  const previews = brochurePreview ?? [];

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-ink-800/10 bg-white p-6 shadow-card sm:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-bronze-500/10 blur-3xl"
      />
      <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
        {previews.length > 0 ? (
          <div className="no-scrollbar -mx-1 flex shrink-0 gap-3 overflow-x-auto px-1 py-2">
            {previews.slice(0, 3).map((src, index) => (
              <div
                key={src}
                className="relative h-40 w-28 shrink-0 overflow-hidden rounded-2xl border border-ink-800/10 bg-cream-200 shadow-card transition-transform duration-500 hover:-translate-y-1.5 sm:h-52 sm:w-36"
              >
                <Image
                  src={src}
                  alt={`${projectName} brochure page ${index + 1}`}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className="min-w-0">
          <h3 className="font-head text-2xl font-extrabold tracking-[-0.02em] text-ink-950 sm:text-3xl">
            {projectName} <span className="text-bronze-500">official brochure</span>
          </h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-600">
            Floor plans, specifications, amenities and payment details in a
            single downloadable document.
          </p>
          <ActionLink
            href={brochureUrl}
            download
            icon={<Download className="size-4" aria-hidden="true" />}
            className="mt-7 min-h-14 pl-6 pr-2"
          >
            Download brochure
          </ActionLink>
        </div>
      </div>
    </div>
  );
}
