import type { Metadata } from "next";
import { BadgeCheck, FileText, HardHat, Handshake } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Careers at ${site.name} | Visakhapatnam`,
  description:
    "Open roles and applications at Sri Vasishta Constructions — sales, approvals, site engineering and customer experience.",
};

const tracks = [
  {
    title: "Sales and advisory",
    body: "Site visits, customer follow-up and honest advice on configurations. Comfort with data and a steady follow-through matter more than years in real estate.",
    icon: Handshake,
  },
  {
    title: "Site engineering",
    body: "Day-to-day execution with our contractors, quality checks and progress reporting from the site office.",
    icon: HardHat,
  },
  {
    title: "Approvals and documentation",
    body: "RERA filings, municipal approvals and buyer documentation — detail-oriented work that keeps projects on schedule.",
    icon: FileText,
  },
  {
    title: "Customer experience",
    body: "Handover coordination, snag tracking and post-possession support for owners who buy from us.",
    icon: BadgeCheck,
  },
];

const process = [
  "Send an application with a short note on what you have worked on.",
  "A call with the team lead for the track you applied to.",
  "A work sample or site walk-through, depending on the role.",
  "Offer, with location, timings and CTC confirmed in writing.",
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Careers"
          title="Work with us in Visakhapatnam"
          description="We hire in small teams and promote from within. There are no open roles listed at the moment — send an application and we will keep it on file."
        >
          <PillButton href="#apply" size="lg">
            Send an application
          </PillButton>
        </PageHero>

        <section aria-labelledby="tracks-heading" className="bg-white py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <Reveal className="max-w-3xl">
              <Eyebrow>Where we hire</Eyebrow>
              <h2
                id="tracks-heading"
                className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950"
              >
                Four teams,
                <br />
                <span className="text-bronze-500">one standard of work.</span>
              </h2>
            </Reveal>

            <Reveal stagger={0.1} y={40} className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
              {tracks.map((track, index) => (
                <article
                  key={track.title}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-ink-800/10 bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-bronze-500/0 blur-3xl transition-colors duration-700 group-hover:bg-bronze-500/15"
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-full bg-cream-200 text-ink-800 transition-colors duration-500 group-hover:bg-bronze-500 group-hover:text-white">
                      <track.icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="font-head text-sm font-semibold text-bronze-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-7 font-head text-2xl font-bold tracking-tight text-ink-950">
                    {track.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-700">
                    {track.body}
                  </p>
                  <div className="relative mt-7">
                    <PillButton href="#apply" variant="outline">
                      Apply
                    </PillButton>
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="apply" className="scroll-mt-28 bg-cream-200 py-20 lg:py-32">
          <div className="mx-auto grid max-w-[87.5rem] items-start gap-10 px-6 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28">
              <Eyebrow>How hiring works</Eyebrow>
              <h2 className="mt-5 font-head text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink-950">
                Four simple steps,
                <br />
                <span className="text-bronze-500">no surprises.</span>
              </h2>

              <ol className="relative mt-10 space-y-6">
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-[1.1rem] top-4 w-px bg-ink-800/15"
                />
                {process.map((step, index) => (
                  <li key={step} className="relative flex gap-5">
                    <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-ink-900 font-head text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="pt-1.5 text-[0.95rem] leading-relaxed text-ink-700">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-10 rounded-[2rem] bg-ink-900 p-6 text-cream-50 sm:p-7">
                <p className="text-sm leading-relaxed text-cream-300">
                  Questions about a role? Write to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="break-words font-semibold text-glow underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>{" "}
                  or call{" "}
                  {site.phones.map((phone, index) => (
                    <span key={phone}>
                      {index > 0 ? " or " : " "}
                      <a
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className="font-semibold text-glow underline-offset-4 hover:underline"
                      >
                        {phone}
                      </a>
                    </span>
                  ))}.
                </p>
              </div>
            </Reveal>

            <Reveal y={40} delay={0.1}>
              <ContactForm
                topic="career"
                title="Send an application"
                description="Tell us which track interests you and what you have worked on before. We reply to every serious application."
                submitLabel="Apply"
                messageLabel="About you"
                messagePlaceholder="The track you want, what you have worked on, and how to reach you."
              />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
