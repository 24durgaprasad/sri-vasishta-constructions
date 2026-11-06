import { Minus, Plus, Star } from "lucide-react";
import type { ProjectRatings, ProjectReview } from "@/data/types";
import { ScoreRing } from "./ScoreRing";

type Props = {
  projectName: string;
  locality: string;
  ratings?: ProjectRatings;
  reviews?: ProjectReview[];
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function RatingsReviews({ projectName, locality, ratings, reviews }: Props) {
  const reviewList = reviews ?? [];
  if (!ratings && reviewList.length === 0) return null;

  return (
    <div>
      {ratings ? (
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-800 p-7 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-bronze-500/25 blur-3xl"
            />
            <p className="relative text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-white/70">
              Overall rating
            </p>
            <p className="relative mt-4 flex items-baseline gap-2 font-head text-[clamp(3.6rem,8vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] text-glow">
              <Star className="size-8 self-center fill-current text-glow" aria-hidden="true" />
              {ratings.overall.toFixed(1)}
              <span className="text-xl font-semibold tracking-normal text-white/60">/ 5</span>
            </p>
            <p className="relative mt-5 text-sm leading-relaxed text-white/75">
              {projectName} ratings and reviews &middot; {locality} &middot; {ratings.count} reviews
            </p>
          </div>

          {ratings.categories.length > 0 ? (
            <div className="rounded-[2.5rem] border border-ink-800/10 bg-white p-7 shadow-card sm:p-10">
              <h3 className="font-head text-lg font-extrabold tracking-[-0.02em] text-ink-950">
                Ratings based on <span className="text-bronze-500">features</span>
              </h3>
              <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
                {ratings.categories.map((category) => (
                  <ScoreRing key={category.label} score={category.score} label={category.label} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {reviewList.length > 0 ? (
        <div className={ratings ? "mt-12" : ""}>
          <h3 className="font-head text-xl font-extrabold tracking-[-0.02em] text-ink-950">
            All resident reviews ({reviewList.length})
          </h3>
          <ul className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-6">
            {reviewList.map((review) => (
              <li
                key={`${review.author}-${review.date}`}
                className="rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-8"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-bronze-500/10 font-head text-sm font-extrabold text-bronze-600"
                    >
                      {initials(review.author)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-head text-base font-bold text-ink-950">{review.author}</p>
                      <p className="mt-0.5 text-xs text-ink-500">
                        {review.role} &middot; {review.date}
                      </p>
                    </div>
                  </div>
                  <p className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-bold text-white">
                    {review.rating}
                    <Star className="size-3 fill-current text-glow" aria-hidden="true" />
                  </p>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-cream-200 p-4">
                    <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-900">
                      <span className="grid size-5 place-items-center rounded-full bg-bronze-500 text-white">
                        <Plus className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      Good things here
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">{review.pros}</p>
                  </div>
                  <div className="rounded-2xl bg-cream-200 p-4">
                    <p className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-900">
                      <span className="grid size-5 place-items-center rounded-full bg-ink-800 text-white">
                        <Minus className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      Things need improvement
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">{review.cons}</p>
                  </div>
                </div>
                {review.helpful > 0 ? (
                  <p className="mt-5 border-t border-ink-800/10 pt-4 text-xs text-ink-500">
                    {review.helpful} {review.helpful === 1 ? "person" : "people"} found this review helpful
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
