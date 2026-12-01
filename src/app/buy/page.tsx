import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/listing/ProjectGrid";
import { FilterSelect } from "@/components/listing/FilterSelect";
import { ResultCount } from "@/components/listing/ListingToolbar";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { isCommercial, projects, propertyCategories } from "@/lib/catalog";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Buy flats, villas and plots in ${site.city} | ${site.name}`,
  description:
    "Buy RERA-approved flats, villas, plots and houses from Sri Vasishta Constructions with transparent pricing and clean handover.",
};

const steps = [
  {
    title: "Tell us your budget",
    body: "Share your budget, configuration and preferred locality so we only show what fits.",
  },
  {
    title: "Shortlist and visit",
    body: "We arrange site visits on weekdays and weekends, with the actual rate sheet in hand.",
  },
  {
    title: "Book with clear paperwork",
    body: "RERA IDs, approval copies and the agreement draft are shared before any payment.",
  },
];

export default function BuyPage() {
  const residential = projects.filter((project) => !isCommercial(project));

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="For buyers"
          title="Buy a home in Visakhapatnam"
          description="RERA-approved apartments, houses, villas and plots from Sri Vasishta Constructions, with honest pricing and no surprise charges at handover."
        >
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href="/projects">Browse all projects</PillButton>
            <PillButton href="/contact" variant="light">
              Book a site visit
            </PillButton>
          </div>
        </PageHero>

        <section className="bg-white py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Ready to move in and under construction</Eyebrow>
                <h2 className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                  Homes you can
                  <br />
                  <span className="text-bronze-500">buy today.</span>
                </h2>
              </div>
              <div className="w-full max-w-sm">
                <FilterSelect
                  label="Property type"
                  items={[
                    { label: "All homes", href: "/buy", active: true },
                    ...propertyCategories
                      .filter((item) => item.id !== "commercial")
                      .map((item) => ({ label: item.label, href: item.href })),
                  ]}
                />
              </div>
            </Reveal>

            <div className="mt-12">
              <div className="mb-6">
                <ResultCount count={residential.length} suffix={<> listed</>} />
              </div>
              <ProjectGrid projects={residential} />
            </div>
          </div>
        </section>

        <section className="bg-cream-200 py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal>
              <Eyebrow>The process</Eyebrow>
              <h2 className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                How buying
                <br />
                <span className="text-bronze-500">with us works.</span>
              </h2>
            </Reveal>

            <Reveal stagger={0.1} className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-[2rem] border border-ink-800/10 bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className="font-head text-5xl font-extrabold tracking-[-0.04em] text-bronze-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-head text-xl font-bold tracking-tight text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-700">{step.body}</p>
                </div>
              ))}
            </Reveal>

            <Reveal y={40} className="mt-16">
              <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink-900 p-8 sm:p-12 lg:p-16">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-32 -z-10 size-96 rounded-full bg-bronze-500/30 blur-3xl"
                />
                <Eyebrow tone="light">Home loans</Eyebrow>
                <h2 className="mt-5 max-w-2xl font-head text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                  Buying with a home loan?
                  <br />
                  <span className="text-glow">Check your numbers first.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  We work with major banks and housing finance companies, so your
                  loan file moves faster. Check your numbers before you shortlist.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PillButton href="/tools/emi-calculator">EMI calculator</PillButton>
                  <PillButton href="/tools/eligibility" variant="light">
                    Loan eligibility
                  </PillButton>
                  <PillButton href="/partners/banks" variant="light">
                    Our lending partners
                  </PillButton>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
