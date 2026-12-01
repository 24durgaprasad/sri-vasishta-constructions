import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/listing/ProjectGrid";
import { EmptyInventory } from "@/components/listing/EmptyInventory";
import { ListingFilters } from "@/components/listing/ListingFilters";
import { ListingToolbar, ResultCount } from "@/components/listing/ListingToolbar";
import { PillButton } from "@/components/ui/PillButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import {
  isSearchIntent,
  intentLabel,
  searchProjects,
} from "@/lib/catalog";
import { site } from "@/data/site";
import { getAllProjects, repoToProject } from "@/lib/repositories/projects";

export const revalidate = 0;

export const metadata: Metadata = {
  title: `Search properties | ${site.name}`,
  description:
    "Search flats, villas, plots and commercial projects by locality, configuration and budget.",
};

type SearchParams = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const one = (value: string | string[] | undefined): string =>
  Array.isArray(value) ? (value[0] ?? "") : (value ?? "");

const many = (value: string | string[] | undefined): string[] =>
  Array.isArray(value) ? value : value ? [value] : [];

export default async function SearchPage({ searchParams }: SearchParams) {
  const [params, repoProjects] = await Promise.all([
    (await searchParams) ?? {},
    getAllProjects(),
  ]);
  const projects = repoProjects.map(repoToProject);
  const query = one(params.q).trim();
  const rawIntent = one(params.intent);
  const intent = isSearchIntent(rawIntent) ? rawIntent : "buy";
  const chips = many(params.chip)
    .map((chip) => chip.trim())
    .filter(Boolean);

  const results = searchProjects({ query, intent, chips }, projects);

  const criteria = [
    query ? `“${query}”` : "all listings",
    intentLabel[intent],
    ...chips,
  ].join(" · ");

  const intentOptions = Object.entries(intentLabel);

  const clearHref = `/search?intent=${intent}${query ? `&q=${encodeURIComponent(query)}` : ""}`;

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Search"
          title={
            query
              ? `Results for “${query}”`
              : `Browsing ${intentLabel[intent]} listings`
          }
          description={`${results.length} ${results.length === 1 ? "match" : "matches"} · ${criteria}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
            <Link
              href="/search"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-ink-900 transition-colors duration-300 hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300 sm:min-h-0 sm:py-2 sm:text-xs"
            >
              Clear search
            </Link>
          </div>
        </PageHero>

        <section className="bg-white pb-20 pt-8 lg:pb-32 lg:pt-12">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <ListingToolbar>
              <ListingFilters
                label="Search intent"
                items={intentOptions.map(([id, text]) => ({
                  label: text,
                  href: `/search?intent=${id}${query ? `&q=${encodeURIComponent(query)}` : ""}`,
                  active: id === intent,
                }))}
              />
            </ListingToolbar>

            <div className="mt-10">
              {intent === "rent" ? (
                <Reveal y={32}>
                  <div className="rounded-[2.5rem] border border-ink-800/10 bg-cream-200 p-8 sm:p-12">
                    <Eyebrow>Rentals</Eyebrow>
                    <h2 className="mt-5 max-w-2xl font-head text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink-950">
                      Rental inventory is
                      <br />
                      <span className="text-bronze-500">shared directly.</span>
                    </h2>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
                      Rental homes, floors and commercial spaces turn over quickly, so
                      we send them to people who ask rather than publishing them here.
                      Tell us your locality, budget and configuration and our team
                      replies with shortlists the same working day.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <PillButton href="/rent">Share your requirement</PillButton>
                      <PillButton href="/buy" variant="outline">
                        Or browse homes for sale
                      </PillButton>
                    </div>
                  </div>
                </Reveal>
              ) : results.length > 0 ? (
                <>
                  <div className="mb-6">
                    <ResultCount
                      count={results.length}
                      noun="match"
                      plural="matches"
                      suffix={<> found</>}
                    />
                  </div>
                  <ProjectGrid projects={results} />
                </>
              ) : (
                <EmptyInventory
                  title="No projects match that search"
                  body="Try a different locality or configuration, or tell us what you are after and we will send options as they open."
                  primaryHref={clearHref}
                  primaryLabel="Clear filters"
                />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
