import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutMilestones } from "@/components/about/AboutMilestones";
import { AboutFacts } from "@/components/about/AboutFacts";
import { AboutCta } from "@/components/about/AboutCta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { localities } from "@/data/localities";
import { site } from "@/data/site";
import { getAllProjects } from "@/lib/repositories/projects";
import { getAllPartners, type RepoPartner } from "@/lib/repositories/partners";

export const revalidate = 0;

export const metadata: Metadata = {
  title: `About ${site.name} | Build Your Dreams`,
  description: `${site.name} builds RERA-approved apartments, villas, plots and commercial spaces across Visakhapatnam.`,
};

const values = [
  {
    title: "Pricing you can verify",
    body: "The price on this site is the price in the rate sheet. No festival-discount theatre, no hidden floor-rise surprises at the last counter.",
  },
  {
    title: "Approvals before marketing",
    body: "We launch a project only after RERA registration and the approvals are in place, and we show them to you before asking for a rupee.",
  },
  {
    title: "Handover we stand behind",
    body: "Construction updates, snag lists and possession timelines are shared openly, and our team stays on the file after handover too.",
  },
];

const milestones = [
  {
    period: "Early years",
    title: "Built on referred homes",
    body: "Started with independent houses and row homes for families who came back with neighbours.",
  },
  {
    period: "Expansion",
    title: "Apartments across the city",
    body: "Gated apartment communities followed in Madhurawada, MVP Colony, Yendada and Gajuwaka.",
  },
  {
    period: "Today",
    title: "Delivering modern coastal living",
    body: "Contemporary high-rises and approved open layouts engineered for modern living.",
  },
];

function PartnerGrid({
  title,
  href,
  partners,
}: {
  title: string;
  href: string;
  partners: RepoPartner[];
}) {
  if (partners.length === 0) return null;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h3 className="font-head text-xl font-bold tracking-tight text-ink-950">{title}</h3>
        <Link
          href={href}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-bronze-600 underline-offset-4 hover:underline"
        >
          View all
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {partners.map((p) => (
          <li key={p.id}>
            <Link
              href={`${href}#${p.id}`}
              title={p.name}
              className="flex h-24 items-center justify-center rounded-3xl border border-ink-800/10 bg-white px-5 opacity-80 grayscale transition-all duration-500 hover:-translate-y-1 hover:opacity-100 hover:shadow-card-hover hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0"
            >
              {p.logoSrc ? (
                <Image
                  src={p.logoSrc}
                  alt={p.name}
                  width={160}
                  height={40}
                  className="h-9 w-auto max-w-[8.75rem] object-contain"
                />
              ) : (
                <span className="text-center text-xs font-semibold uppercase tracking-wide text-ink-700">
                  {p.name}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function AboutPage() {
  const [repoProjects, repoPartners] = await Promise.all([
    getAllProjects(),
    getAllPartners(),
  ]);

  const banks = repoPartners.filter((p) => p.category === "bank");
  const interiorPartners = repoPartners.filter((p) => p.category === "interiors");

  const facts = [
    { label: "Projects delivered and ongoing", value: repoProjects.length, suffix: "+" },
    { label: "Localities we build in", value: localities.length, suffix: "+" },
    { label: "Lending partners", value: banks.length },
    { label: "Interior partners", value: interiorPartners.length },
  ];

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="About us"
          title={`${site.name} — ${site.tagline}`}
          description="A Visakhapatnam builder that grew on referred homes: RERA-approved apartments, villas, plots and commercial spaces, delivered with paperwork in order."
        >
          <div className="flex flex-wrap gap-3">
            <PillButton href="/projects" size="lg">
              See our projects
            </PillButton>
            <PillButton href="/contact" variant="light" size="lg">
              Meet the team
            </PillButton>
          </div>
        </PageHero>

        <section aria-labelledby="how-we-work" className="bg-white py-20 lg:py-32">
          <div className="mx-auto grid max-w-[87.5rem] items-center gap-14 px-6 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
            <Reveal stagger={0.1} y={36}>
              <Eyebrow>How we work</Eyebrow>
              <h2
                id="how-we-work"
                className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
              >
                One team, from approvals
                <br />
                <span className="text-bronze-500">to the keys.</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-700">
                {site.name} is based in {site.address}. Every project listed on this site carries a
                RERA number and a rate sheet you can ask for before you visit, so the first
                conversation is about the home rather than the discount.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-700">
                Sales, approvals and construction sit in one team, which is why answers about
                possession dates and specifications come from the people actually building it.
                Buyers who need a loan are introduced to our {banks.length} lending partners, and
                owners who want interiors are connected to {interiorPartners.length} interior brands
                we work with regularly.
              </p>
            </Reveal>

            <Reveal y={48} delay={0.1}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-ink-900">
                <Image
                  src="/images/projects/villa-lawn.jpg"
                  alt="A Sri Vasishta Constructions development in Visakhapatnam"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-[1.75rem] bg-white/95 p-5 shadow-card backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
                  <p className="flex items-center gap-2 font-head text-base font-bold text-ink-950">
                    <BadgeCheck className="size-5 text-bronze-500" aria-hidden="true" />
                    RERA registered
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">
                    RERA No. {site.rera}. Approval copies, the sanctioned plan and the development
                    agreement are available at our sales office for every listed project.
                  </p>
                  <div className="mt-4">
                    <PillButton href="/contact" variant="bronze">
                      Request documents
                    </PillButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <AboutValues items={values} />
        <AboutMilestones items={milestones} />
        <AboutFacts facts={facts} />

        <section aria-labelledby="about-partners" className="bg-white py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal className="max-w-3xl">
              <Eyebrow>Our partners</Eyebrow>
              <h2
                id="about-partners"
                className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
              >
                Trusted lenders.
                <br />
                <span className="text-bronze-500">Familiar interior brands.</span>
              </h2>
            </Reveal>
            <Reveal y={36} className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
              <PartnerGrid title="Home loan partners" href="/partners/banks" partners={banks} />
              <PartnerGrid
                title="Interior design partners"
                href="/partners/interiors"
                partners={interiorPartners}
              />
            </Reveal>
          </div>
        </section>

        <AboutCta />
      </main>
      <Footer />
    </>
  );
}
