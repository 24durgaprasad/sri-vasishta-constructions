import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { PromiseSection } from "@/components/home/PromiseSection";
import { Localities } from "@/components/home/Localities";
import { FeaturedStack } from "@/components/home/FeaturedStack";
import { Numbers } from "@/components/home/Numbers";
import { TrustTimeline } from "@/components/home/TrustTimeline";
import { Bento } from "@/components/home/Bento";
import { EmiTeaser } from "@/components/home/EmiTeaser";
import { Partners } from "@/components/home/Partners";
import { VisitCta } from "@/components/home/VisitCta";
import { site } from "@/data/site";
import { getAllProjects, repoToProject } from "@/lib/repositories/projects";
import { getAllPartners, repoToPartner } from "@/lib/repositories/partners";

export const revalidate = 0;

export const metadata: Metadata = {
  title: `${site.name} | Flats, Luxury Villas, Plots & Commercial Properties in Visakhapatnam`,
  description:
    "Explore RERA-approved gated communities, apartments, luxury villas, approved plots and commercial spaces from Sri Vasishta Constructions across Visakhapatnam.",
};

export default async function Home() {
  const [repoProjects, repoPartners] = await Promise.all([getAllProjects(), getAllPartners()]);

  const allProjects = repoProjects.map(repoToProject);
  const byCollection = (c: string) => allProjects.filter((p) => p.collection === c);

  const topPicks = byCollection("topPicks");
  const featured = topPicks.length > 0 ? topPicks : allProjects;

  // Bento: high-demand first, then highlighted, then anything else, with no duplicates.
  const bentoSeen = new Set<string>();
  const bento = [...byCollection("highDemand"), ...byCollection("highlighted"), ...allProjects].filter(
    (p) => !bentoSeen.has(p.id) && bentoSeen.add(p.id),
  );

  const banks = repoPartners.filter((p) => p.category === "bank").map(repoToPartner);
  const interiors = repoPartners.filter((p) => p.category === "interiors").map(repoToPartner);

  const promiseImages = [featured[0]?.images[3], featured[1]?.images[2] ?? featured[0]?.images[5]].filter(
    (x): x is string => Boolean(x),
  );

  return (
    <>
      <main>
        <Hero />
        <PromiseSection images={promiseImages} />
        <Localities projects={allProjects} />
        <FeaturedStack projects={featured} />
        <Numbers />
        <TrustTimeline image={allProjects[2]?.images[0] ?? featured[0]?.images[0]} />
        <Bento projects={bento} />
        <EmiTeaser />
        <Partners banks={banks} interiorPartners={interiors} />
        <VisitCta />
      </main>
      <Footer />
    </>
  );
}
