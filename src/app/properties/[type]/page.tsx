import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/listing/ProjectGrid";
import { EmptyInventory } from "@/components/listing/EmptyInventory";
import { FilterSelect } from "@/components/listing/FilterSelect";
import { ResultCount } from "@/components/listing/ListingToolbar";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import {
  categoryMeta,
  projectsInCategory,
  propertyCategories,
  type PropertyCategory,
} from "@/lib/catalog";
import { site } from "@/data/site";
import { getAllProjects, repoToProject } from "@/lib/repositories/projects";

export const revalidate = 0;

const categories = propertyCategories.map((item) => item.id);

type Params = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return categories.map((type) => ({ type }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { type } = await params;
  if (!categories.includes(type as PropertyCategory)) {
    return { title: "Property type not found" };
  }

  const meta = categoryMeta(type as PropertyCategory);
  return {
    title: `${meta.label} in ${site.city} | ${meta.description} | ${site.name}`,
    description: `${meta.description}. Browse every ${meta.label.toLowerCase()} project from ${site.name} with current pricing.`,
  };
}

export default async function PropertyTypePage({ params }: Params) {
  const [{ type }, repoProjects] = await Promise.all([
    params,
    getAllProjects(),
  ]);
  if (!categories.includes(type as PropertyCategory)) {
    notFound();
  }

  const projects = repoProjects.map(repoToProject);
  const meta = categoryMeta(type as PropertyCategory);
  const results = projectsInCategory(meta.id, projects);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Properties"
          title={`${meta.label} in ${site.city}`}
          description={meta.description}
          parent={{ label: "Properties", href: "/properties" }}
        >
          <div className="max-w-sm">
            <FilterSelect
              variant="onDark"
              label="Switch property type"
              items={propertyCategories.map((item) => ({
                label: item.label,
                href: item.href,
                active: item.id === meta.id,
              }))}
            />
          </div>
        </PageHero>

        <section className="bg-white pb-20 pt-10 lg:pb-32 lg:pt-14">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            {results.length > 0 ? (
              <>
                <Reveal className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Eyebrow>{meta.label}</Eyebrow>
                    <h2 className="mt-4 font-head text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                      Explore our{" "}
                      <span className="text-bronze-500">{meta.label.toLowerCase()}.</span>
                    </h2>
                  </div>
                  <ResultCount count={results.length} suffix={<> available</>} />
                </Reveal>
                <ProjectGrid projects={results} />
                <div className="mt-14 flex justify-center">
                  <PillButton href="/properties" variant="outline">
                    All property types
                  </PillButton>
                </div>
              </>
            ) : (
              <EmptyInventory
                title={`No ${meta.label.toLowerCase()} listed right now`}
                body={`We do not have ${meta.label.toLowerCase()} inventory open at the moment. Register your interest and our team will call you as soon as something matching is released.`}
                primaryLabel="Register your interest"
              />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
