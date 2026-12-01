import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Rent a home in ${site.city} | ${site.name}`,
  description:
    "Tell us your rental requirement and our team will share verified rental homes, floors and commercial spaces across Visakhapatnam.",
};

const points = [
  {
    title: "Verified listings only",
    body: "Every rental option is checked with the owner or society before it reaches you.",
  },
  {
    title: "Matches within a day",
    body: "Share budget, locality and configuration and we send shortlists that actually fit.",
  },
  {
    title: "Help with paperwork",
    body: "Rental agreement, deposit norms and police verification guidance included.",
  },
];

export default function RentPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="For tenants"
          title="Rent a home in Visakhapatnam"
          description="Rental inventory moves fast and is shared directly with people who ask. Tell us what you need and our team sends matching homes, floors and commercial spaces."
        />

        <section className="bg-white py-20 lg:py-32">
          <div className="mx-auto max-w-[87.5rem] px-6 sm:px-10">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <div>
                <Reveal>
                  <Eyebrow>Rental shortlists</Eyebrow>
                  <h2 className="mt-5 font-head text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950">
                    How rental shortlists
                    <br />
                    <span className="text-bronze-500">work.</span>
                  </h2>
                </Reveal>

                <Reveal stagger={0.1} className="mt-10 space-y-4">
                  {points.map((point, index) => (
                    <div
                      key={point.title}
                      className="flex gap-5 rounded-[2rem] border border-ink-800/10 bg-white p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
                    >
                      <span className="font-head text-4xl font-extrabold leading-none tracking-[-0.04em] text-bronze-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-head text-lg font-bold tracking-tight text-ink-950">
                          {point.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-700">{point.body}</p>
                      </div>
                    </div>
                  ))}
                </Reveal>

                <Reveal y={40} className="mt-8">
                  <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink-900 p-8 sm:p-10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-bronze-500/30 blur-3xl"
                    />
                    <p className="font-head text-xl font-bold tracking-tight text-white">
                      Prefer to talk first?
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">
                      Call{" "}
                      {site.phones.map((phone, index) => (
                        <span key={phone}>
                          {index > 0 ? " or " : ""}
                          <a
                            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                            className="font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-glow"
                          >
                            {phone}
                          </a>
                        </span>
                      ))}{" "}
                      between 9:30 am and 7:00 pm, or chat on WhatsApp, and we
                      will note your requirement.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {site.phones.map((phone) => (
                        <PillButton key={phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                          Call {phone}
                        </PillButton>
                      ))}
                      <PillButton
                        href={site.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        variant="light"
                      >
                        WhatsApp
                      </PillButton>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <ContactForm
                  topic="rent"
                  title="Tell us your rental requirement"
                  description="Locality, budget and configuration — we reply with shortlists on the same working day."
                  submitLabel="Send requirement"
                />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
