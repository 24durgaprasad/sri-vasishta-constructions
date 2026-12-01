import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { banks, interiorPartners } from "@/data/partners";
import type { Partner } from "@/data/types";
import { site } from "@/data/site";
import { getAllPartners, repoToPartner } from "@/lib/repositories/partners";

export const revalidate = 0;

type Page = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  intro: string;
  benefits: { title: string; body: string }[];
  partners: Partner[];
  ctaTitle: string;
  ctaBody: string;
  ctaHref: string;
  ctaLabel: string;
};

const pages: Page[] = [
  {
    slug: "banks",
    eyebrow: "Partners",
    title: "Home loan partners",
    description: `Compare offers from ${banks.length} banks and housing finance companies we work with in Visakhapatnam.`,
    intro: `We file loan applications with multiple lenders so you can compare sanctioned offers rather than taking the first one. Your credit assessment, fee sheet and pre-payment terms are shared in writing before you commit.`,
    benefits: [
      {
        title: "Faster file movement",
        body: "Our team already knows what each lender needs, so paperwork goes in complete the first time.",
      },
      {
        title: "Rate comparison",
        body: "Interest rate, processing fee, pre-payment charges and insurance are compared side by side.",
      },
      {
        title: "Tie-up on the project",
        body: "Approved projects are pre-verified by the lender, which shortens sanction timelines for buyers.",
      },
    ],
    partners: banks,
    ctaTitle: "Need a loan estimate?",
    ctaBody: "Run your numbers first, then we will connect you with the lender that fits.",
    ctaHref: "/tools/eligibility",
    ctaLabel: "Check eligibility",
  },
  {
    slug: "interiors",
    eyebrow: "Partners",
    title: "Interior design partners",
    description: `${interiorPartners.length} interior brands we work with for turn-key interiors, from modular kitchens to full fit-outs.`,
    intro: `Handover does not have to mean a second construction cycle. These brands supply our projects regularly, so layouts, service lines and society rules are already known before they quote.`,
    benefits: [
      {
        title: "Familiar with our plans",
        body: "They have worked in these buildings, so measurements and services are already known.",
      },
      {
        title: "Scoped quotations",
        body: "Material brands, work warranty and timelines are written into the quote, not promised verbally.",
      },
      {
        title: "Coordinated handover",
        body: "Fit-out work can be scheduled with possession so you are not paying rent and EMI together.",
      },
    ],
    partners: interiorPartners,
    ctaTitle: "Planning interiors for a new flat?",
    ctaBody: "Share your configuration and budget and we will connect you with two brands.",
    ctaHref: "/contact",
    ctaLabel: "Get introductions",
  },
];

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((item) => item.slug === slug);
  if (!page) return { title: "Partner page not found" };

  return {
    title: `${page.title} | ${site.name}`,
    description: page.description,
  };
}

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, repoPartners] = await Promise.all([
    params,
    getAllPartners(),
  ]);

  const liveBanks = repoPartners.filter((p) => p.category === "bank").map(repoToPartner);
  const liveInteriors = repoPartners.filter((p) => p.category === "interiors").map(repoToPartner);

  const basePage = pages.find((item) => item.slug === slug);
  if (!basePage) notFound();

  const page: Page = {
    ...basePage,
    partners:
      slug === "banks"
        ? (liveBanks.length > 0 ? liveBanks : basePage.partners)
        : (liveInteriors.length > 0 ? liveInteriors : basePage.partners),
  };

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={page.eyebrow}
          title={page.title}
          description={page.description}
          parent={{ label: "Partners", href: "/partners/banks" }}
        >
          <nav aria-label="Partner categories" className="flex flex-wrap gap-2">
            {pages.map((item) => {
              const active = item.slug === page.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/partners/${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300",
                    active
                      ? "border-bronze-500 bg-bronze-500 text-white"
                      : "border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-ink-900",
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </PageHero>

        <section className="bg-white py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <div>
                <Eyebrow>How it works</Eyebrow>
                <h2 className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                  {page.slug === "banks" ? (
                    <>
                      One application,
                      <br />
                      <span className="text-bronze-500">several offers.</span>
                    </>
                  ) : (
                    <>
                      Move in to a home,
                      <br />
                      <span className="text-bronze-500">not a building site.</span>
                    </>
                  )}
                </h2>
              </div>
              <p className="max-w-2xl text-lg leading-relaxed text-ink-700 lg:pt-10">{page.intro}</p>
            </Reveal>

            <Reveal stagger={0.1} y={40} className="mt-14 grid gap-5 sm:grid-cols-3 lg:mt-20">
              {page.benefits.map((benefit, index) => (
                <article
                  key={benefit.title}
                  className="rounded-[2rem] border border-ink-800/10 bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <p className="font-head text-sm font-semibold text-bronze-500">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-head text-xl font-bold tracking-tight text-ink-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-700">{benefit.body}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="partner-list-heading" className="bg-cream-200 py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal>
              <Eyebrow>{page.slug === "banks" ? "Lending partners" : "Interior partners"}</Eyebrow>
              <h2
                id="partner-list-heading"
                className="mt-5 font-head text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink-950"
              >
                {page.slug === "banks" ? (
                  <>
                    Banks we <span className="text-bronze-500">file with.</span>
                  </>
                ) : (
                  <>
                    Interior brands we <span className="text-bronze-500">work with.</span>
                  </>
                )}
              </h2>
            </Reveal>
            <Reveal stagger={0.05} y={28} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.partners.map((partner) => (
                <div
                  key={partner.id}
                  id={partner.id}
                  className="group flex scroll-mt-28 items-center gap-4 rounded-[2rem] border border-ink-800/10 bg-white p-5 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover target:border-bronze-500 target:ring-4 target:ring-bronze-500/15"
                >
                  {partner.logoSrc ? (
                    <span className="grid h-14 w-28 shrink-0 place-items-center rounded-2xl bg-cream-200 p-2 grayscale transition duration-500 group-hover:grayscale-0">
                      <Image
                        src={partner.logoSrc}
                        alt={`${partner.name} logo`}
                        width={96}
                        height={40}
                        className="h-9 w-auto max-w-[88px] object-contain mix-blend-multiply"
                      />
                    </span>
                  ) : (
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink-900 text-xs font-bold tracking-wide text-glow">
                      {partner.logo}
                    </span>
                  )}
                  <span className="text-sm font-semibold text-ink-900">{partner.name}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="bg-white px-3 py-3 sm:px-5 sm:py-5">
          <div className="relative mx-auto max-w-[87.5rem] overflow-hidden rounded-[2.5rem] bg-ink-800 px-6 py-16 text-cream-50 sm:px-12 lg:rounded-[3.5rem] lg:px-20 lg:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-bronze-500/25 blur-3xl"
            />
            <Reveal className="relative max-w-3xl">
              <Eyebrow tone="light">Next step</Eyebrow>
              <h2 className="mt-5 font-head text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
                {page.ctaTitle}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-300">{page.ctaBody}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <PillButton href={page.ctaHref} size="lg">
                  {page.ctaLabel}
                </PillButton>
                <PillButton href="/contact" variant="light" size="lg">
                  Talk to us
                </PillButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
