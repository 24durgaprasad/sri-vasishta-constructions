import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/listing/ProjectGrid";
import { EmptyInventory } from "@/components/listing/EmptyInventory";
import { FilterSelect } from "@/components/listing/FilterSelect";
import { CategoryTiles } from "@/components/listing/CategoryTiles";
import { ResultCount } from "@/components/listing/ListingToolbar";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { propertyCategories } from "@/lib/catalog";
import { localities } from "@/data/localities";
import { site } from "@/data/site";
import { getAllProjects, repoToProject } from "@/lib/repositories/projects";

export const revalidate = 0;

export const metadata: Metadata = {
  title: `Properties in ${site.city} | ${site.name}`,
  description:
    "Browse flats, houses, villas, plots and commercial properties by type and locality from Sri Vasishta Constructions.",
};

type SearchParams = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const first = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

export default async function PropertiesPage({ searchParams }: SearchParams) {
  const [params, repoProjects] = await Promise.all([
    (await searchParams) ?? {},
    getAllProjects(),
  ]);
  const projects = repoProjects.map(repoToProject);
  const locality = first(params.locality);

  const results = locality
    ? projects.filter((project) => project.locality === locality)
    : [];

  const cities = Array.from(new Set(localities.map((item) => item.city)));

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Properties"
          title={locality ? `Properties in ${locality}` : "Find your property type"}
          description={
            locality
              ? `Current inventory in ${locality}${cities[0] ? `, ${cities[0]}` : ""}. Switch locality or property type below.`
              : "Start with the kind of home or investment you want, then narrow it down by locality."
          }
        >
          <div className="grid max-w-2xl gap-3 sm:grid-cols-2 sm:gap-4">
            <FilterSelect
              variant="onDark"
              label="Filter by property type"
              items={[
                { label: "All", href: "/properties", active: false },
                ...propertyCategories.map((item) => ({
                  label: item.label,
                  href: item.href,
                  active: false,
                })),
              ]}
              extraParams={{}}
            />
            <FilterSelect
              variant="onDark"
              label="Filter by locality"
              items={[
                {
                  label: "All localities",
                  href: "/properties",
                  active: !locality,
                  params: { locality: undefined },
                },
                ...localities.map((item) => ({
                  label: item.name,
                  href: "/properties",
                  active: locality === item.name,
                  params: { locality: item.name },
                })),
              ]}
              extraParams={{}}
            />
          </div>
        </PageHero>

        {locality ? (
          <section className="bg-white pb-20 pt-10 lg:pb-32 lg:pt-14">
            <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
              <div className="mb-6">
                <ResultCount
                  count={results.length}
                  suffix={
                    <>
                      {" "}in {locality}
                    </>
                  }
                />
              </div>
              {results.length > 0 ? (
                <ProjectGrid projects={results} />
              ) : (
                <EmptyInventory
                  title={`Nothing listed in ${locality} right now`}
                  body="Share your budget and requirement and our team will alert you when inventory opens in this locality."
                />
              )}
            </div>
          </section>
        ) : (
          <section className="bg-white py-20 lg:py-32">
            <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
              <Reveal className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <Eyebrow>Property types</Eyebrow>
                  <h2 className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                    Start with the kind
                    <br />
                    <span className="text-bronze-500">of home you want.</span>
                  </h2>
                </div>
                <PillButton href="/projects" variant="outline">
                  All projects
                </PillButton>
              </Reveal>

              <CategoryTiles categories={propertyCategories} />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
