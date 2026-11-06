import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProjectSection } from "@/components/project/ProjectSection";
import { HighlightsGrid } from "@/components/project/HighlightsGrid";
import { ProjectHero } from "@/components/project/ProjectHero";
import { AnchorNav, type AnchorSection } from "@/components/project/AnchorNav";
import { KeyFacts } from "@/components/project/KeyFacts";
import { PriceTable } from "@/components/project/PriceTable";
import { FloorPlanExplorer } from "@/components/project/FloorPlanExplorer";
import { AmenityGrid } from "@/components/project/AmenityGrid";
import { LocalityBlock } from "@/components/project/LocalityBlock";
import { FaqList } from "@/components/project/FaqList";
import { EnquiryForm } from "@/components/project/EnquiryForm";
import { NearbyProjects } from "@/components/project/NearbyProjects";
import { PhotoGallery } from "@/components/project/PhotoGallery";
import { BrochureCard } from "@/components/project/BrochureCard";
import { SpecsAccordion } from "@/components/project/SpecsAccordion";
import { RatingsReviews } from "@/components/project/RatingsReviews";
import { QaSection } from "@/components/project/QaSection";
import { site } from "@/data/site";
import { EmiCalculator } from "@/components/project/EmiCalculator";
import { priceRangeLabel, slugify } from "@/lib/format";
import {
  getAllProjects,
  getProjectBySlug,
  repoToProject,
  repoToDetail,
} from "@/lib/repositories/projects";

export const revalidate = 0;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const repo = await getProjectBySlug(slug);
  if (!repo) {
    return { title: "Project not found" };
  }

  const project = repoToProject(repo);
  const detail = repoToDetail(repo);

  return {
    title: `${project.name} in ${project.locality}, ${project.city} | Price, Floor Plan & Amenities`,
    description: `${project.name} by ${detail.developer} in ${project.locality}. ${project.bhks.join(", ")} from ${priceRangeLabel(project.priceMin, project.priceMax)}, ${detail.carpetMin} to ${detail.carpetMax} sq.ft. RERA ${detail.reraId}.`,
    openGraph: {
      title: `${project.name} | ${project.locality}`,
      description: `${project.bhks.join(", ")} from ${priceRangeLabel(project.priceMin, project.priceMax)}. RERA approved.`,
      images: [{ url: project.images[0] }],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const [repo, allRepo] = await Promise.all([
    getProjectBySlug(slug),
    getAllProjects(),
  ]);

  if (!repo) {
    notFound();
  }

  const project = repoToProject(repo);
  const detail = repoToDetail(repo);
  const projects = allRepo.map(repoToProject);
  const hasGallery = (detail.gallery ?? []).length >= 2;
  const hasSpecs = (detail.specifications ?? []).length > 0;
  const hasRatings =
    Boolean(detail.ratings) || (detail.reviews ?? []).length > 0;
  const hasBrochure = Boolean(detail.brochureUrl);

  const navSections: AnchorSection[] = [
    { id: "overview", label: "Overview" },
    ...(hasGallery ? [{ id: "photos", label: "Photos" }] : []),
    { id: "highlights", label: "Highlights" },
    { id: "configurations", label: "Price" },
    { id: "floor-plans", label: "Floor Plans" },
    ...(hasSpecs ? [{ id: "specifications", label: "Specs" }] : []),
    { id: "amenities", label: "Amenities" },
    { id: "locality", label: "Locality" },
    ...(hasRatings ? [{ id: "ratings", label: "Reviews" }] : []),
    ...(hasBrochure ? [{ id: "brochure", label: "Brochure" }] : []),
    { id: "calculator", label: "Calculator" },
    { id: "qa", label: "Q&A" },
    { id: "faq", label: "FAQs" },
    { id: "enquiry", label: "Enquire" },
  ];

  const sameLocality = projects.filter(
    (item) => item.id !== project.id && item.locality === project.locality,
  );
  const nearby = (
    sameLocality.length > 0
      ? sameLocality
      : projects.filter(
          (item) => item.id !== project.id && item.city === project.city,
        )
  ).slice(0, 3);

  // Alternate white / soft section backgrounds in render order, whatever
  // optional sections are present.
  let sectionIndex = 0;
  const nextTone = (): "white" | "soft" =>
    sectionIndex++ % 2 === 0 ? "white" : "soft";

  return (
    <>
      <Header forceSolid />
      <main>
        <ProjectHero project={project} detail={detail} />
        <AnchorNav sections={navSections} />

        <ProjectSection
          id="overview"
          tone={nextTone()}
          eyebrow="Overview"
          title="More about"
          accent={project.name}
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
            <p className="text-lg leading-relaxed text-ink-700 sm:text-xl">
              {detail.about}
            </p>
            <KeyFacts project={project} detail={detail} />
          </div>
        </ProjectSection>

        {hasGallery ? (
          <ProjectSection
            id="photos"
            tone={nextTone()}
            eyebrow="Photos"
            title={project.name}
            accent="photos"
          >
            <PhotoGallery
              projectName={project.name}
              locality={project.locality}
              images={detail.gallery ?? []}
            />
          </ProjectSection>
        ) : null}

        <ProjectSection
          id="highlights"
          tone={nextTone()}
          eyebrow="Highlights"
          title="What sets it"
          accent="apart."
        >
          <HighlightsGrid items={detail.highlights} />
        </ProjectSection>

        <ProjectSection
          id="configurations"
          tone={nextTone()}
          eyebrow="Price & Configuration"
          title="Available"
          accent="configurations"
        >
          <PriceTable configurations={detail.configurations} />
        </ProjectSection>

        <ProjectSection
          id="floor-plans"
          tone={nextTone()}
          eyebrow="Floor Plans"
          title="Indicative layout for"
          accent="each configuration"
          description="Schematic room layouts derived from configuration and typical proportions. Select a configuration to change the plan."
        >
          <FloorPlanExplorer floorPlans={detail.floorPlans} />
        </ProjectSection>

        {hasSpecs ? (
          <ProjectSection
            id="specifications"
            tone={nextTone()}
            eyebrow="Specifications"
            title={project.name}
            accent="specifications"
            description="Materials and finishes used across the home."
          >
            <SpecsAccordion groups={detail.specifications ?? []} />
          </ProjectSection>
        ) : null}

        <ProjectSection
          id="amenities"
          tone={nextTone()}
          eyebrow="Amenities"
          title="Amenities at"
          accent={project.name}
        >
          <AmenityGrid amenities={detail.amenities} />
        </ProjectSection>

        <ProjectSection
          id="locality"
          tone={nextTone()}
          eyebrow="Locality"
          title={project.locality}
          accent="rates and connectivity"
        >
          <LocalityBlock project={project} detail={detail} />
        </ProjectSection>

        {hasRatings ? (
          <ProjectSection
            id="ratings"
            tone={nextTone()}
            eyebrow="Ratings & Reviews"
            title={project.name}
            accent="ratings and reviews"
          >
            <RatingsReviews
              projectName={project.name}
              locality={project.locality}
              ratings={detail.ratings}
              reviews={detail.reviews}
            />
          </ProjectSection>
        ) : null}

        {hasBrochure ? (
          <ProjectSection
            id="brochure"
            tone={nextTone()}
            eyebrow="Brochure"
            title={project.name}
            accent="official brochure"
          >
            <BrochureCard
              projectName={project.name}
              brochureUrl={detail.brochureUrl}
              brochurePreview={detail.brochurePreview}
            />
          </ProjectSection>
        ) : null}

        <ProjectSection
          id="calculator"
          tone={nextTone()}
          eyebrow="Calculator"
          title="Home loan"
          accent="EMI calculator"
          description="Adjust the loan amount, interest rate and tenure to estimate your monthly EMI."
        >
          <EmiCalculator project={project} />
        </ProjectSection>

        <ProjectSection
          id="qa"
          tone={nextTone()}
          eyebrow="Q&A"
          title="Questions about"
          accent={project.name}
        >
          <QaSection project={project} items={detail.qa} />
        </ProjectSection>

        <ProjectSection
          id="faq"
          tone={nextTone()}
          eyebrow="FAQs"
          title="Frequently asked"
          accent="questions"
        >
          <FaqList items={detail.faq} />
        </ProjectSection>

        <section
          id="enquiry"
          aria-labelledby="enquiry-heading"
          className="scroll-mt-36 bg-white px-3 pb-6 pt-6 sm:px-5 lg:pt-10"
        >
          <EnquiryForm project={project} />
        </section>

        {nearby.length > 0 ? (
          <ProjectSection
            id="more-projects"
            tone="soft"
            eyebrow="More projects"
            title={
              sameLocality.length > 0
                ? "Also available in"
                : "More projects in"
            }
            accent={sameLocality.length > 0 ? project.locality : project.city}
          >
            <NearbyProjects projects={nearby} />
          </ProjectSection>
        ) : null}
      </main>

      <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-full border border-ink-800/10 bg-white/90 p-1.5 shadow-[0_16px_50px_-12px_rgba(28,25,23,0.35)] backdrop-blur-xl lg:hidden">
        <div className="flex gap-1.5">
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ink-800/15 bg-white text-sm font-semibold text-ink-900 transition-colors hover:bg-cream-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500"
          >
            <Phone className="size-4 text-bronze-500" aria-hidden="true" />
            Call sales
          </a>
          <a
            href="#enquiry"
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-bronze-500 text-sm font-semibold text-white transition-colors hover:bg-bronze-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500"
          >
            Contact Developer
          </a>
        </div>
      </div>
      <div className="h-24 lg:hidden" aria-hidden="true" />
      <Footer />
    </>
  );
}
