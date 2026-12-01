import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, ArrowUpRight, Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact ${site.name} | Visakhapatnam`,
  description:
    `Call, WhatsApp or write to ${site.name} in ${site.address} for flats, villas, plots and commercial properties.`,
};

const channels = [
  ...site.phones.map((phone, index) => ({
    label: index === 0 ? "Phone" : "Phone (alternate)",
    value: phone,
    href: `tel:${phone.replace(/[^\d+]/g, "")}`,
    note: "9:30 am – 7:00 pm, all days",
    icon: Phone,
  })),
  {
    label: "WhatsApp",
    value: "Chat with our sales team",
    href: site.whatsapp,
    note: "Replies during office hours",
    icon: MessageCircle,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "For documentation and approvals",
    icon: Mail,
  },
];

const offices = [
  {
    title: "Sales office",
    lines: [...site.officeAddress, "RERA No. " + site.rera],
    icon: MapPin,
  },
  {
    title: "Site visits",
    lines: [
      "Every project, by appointment",
      "Weekdays 10 am – 6 pm · Weekends 10 am – 7 pm",
    ],
    icon: Clock,
  },
];

const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.officeAddress.join(" ")}`,
)}`;

const prepare = [
  "Carry a photo ID for site entry registration.",
  "Rate sheet, approval copies and RERA certificate are shown on request.",
  "EMI and eligibility estimates are available on the spot.",
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Talk to our team"
          description="Questions about pricing, availability, loans or a site visit — reach us on any channel below and we will get back the same working day."
        />

        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[87.5rem] items-start gap-8 px-6 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
            <Reveal y={40}>
              <ContactForm
                topic="contact"
                title="Send us a message"
                description="Tell us the project, configuration and budget you have in mind and we will send current availability."
              />
            </Reveal>

            <Reveal y={40} delay={0.1} className="space-y-6">
              <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-6 text-cream-50 sm:p-10 lg:rounded-[2.5rem]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-bronze-500/25 blur-3xl"
                />
                <div className="relative">
                  <Eyebrow tone="light">Reach us</Eyebrow>
                  <h2 className="mt-4 font-head text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                    Prefer to talk?
                    <br />
                    <span className="text-glow">We&apos;re one call away.</span>
                  </h2>

                  <ul className="mt-8 space-y-2">
                    {channels.map((channel) => {
                      const external = channel.href.startsWith("http");
                      return (
                        <li key={channel.label}>
                          <a
                            href={channel.href}
                            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                            className="group flex min-h-11 items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-cream-50/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-300"
                          >
                            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream-50/10 text-glow transition-colors duration-300 group-hover:bg-bronze-500 group-hover:text-white">
                              <channel.icon className="size-5" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream-300">
                                {channel.label}
                              </span>
                              <span className="mt-0.5 block break-words font-head text-base font-bold">
                                {channel.value}
                              </span>
                              <span className="block text-xs text-cream-300/80">{channel.note}</span>
                            </span>
                            <ArrowUpRight
                              className="size-5 shrink-0 text-cream-300 opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-8 space-y-6 border-t border-cream-50/15 pt-8">
                    {offices.map((office) => (
                      <div key={office.title} className="flex gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream-50/10 text-glow">
                          <office.icon className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream-300">
                            {office.title}
                          </p>
                          <ul className="mt-1.5 space-y-0.5">
                            {office.lines.map((line) => (
                              <li key={line} className="text-sm leading-relaxed text-cream-100">
                                {line}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <PillButton href={mapHref} target="_blank" rel="noreferrer" variant="light">
                      Open in Maps
                    </PillButton>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-ink-800/10 bg-cream-200 p-6 sm:p-8">
                <h2 className="font-head text-lg font-bold tracking-tight text-ink-950">
                  Before you visit
                </h2>
                <ul className="mt-4 space-y-3">
                  {prepare.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-700">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-bronze-500 text-white">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
