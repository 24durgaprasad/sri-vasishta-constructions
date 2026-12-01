import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { footerColumns, site } from "@/data/site";

const socials = [
  {
    id: "facebook",
    label: "Facebook",
    path: "M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5H14V8.5A.5.5 0 0 1 14.5 8Z",
  },
  {
    id: "instagram",
    label: "Instagram",
    path: "M7.5 4h9A3.5 3.5 0 0 1 20 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5v-9A3.5 3.5 0 0 1 7.5 4Zm4.5 4.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5ZM17 7h.01",
  },
  {
    id: "youtube",
    label: "YouTube",
    path: "M21 8.5a2.5 2.5 0 0 0-1.75-1.76C17.7 6.25 12 6.25 12 6.25s-5.7 0-7.25.49A2.5 2.5 0 0 0 3 8.5c-.49 1.55-.49 3.5-.49 3.5s0 1.95.49 3.5A2.5 2.5 0 0 0 4.75 17.25c1.55.49 7.25.49 7.25.49s5.7 0 7.25-.49A2.5 2.5 0 0 0 21 15.5c.49-1.55.49-3.5.49-3.5s0-1.95-.49-3.5ZM10.25 14.75v-5.5l4.5 2.75-4.5 2.75Z",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    path: "M6.94 8.5H4V20h2.94V8.5ZM5.47 4a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM20 13.9c0-3.05-1.63-4.47-3.81-4.47-1.75 0-2.53.96-2.96 1.64V8.5H10.3V20h2.93v-6.1c0-1.55.29-3.05 2.21-3.05 1.9 0 1.92 1.77 1.92 3.15V20H20v-6.1Z",
  },
];

function Column({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-bronze-300">{title}</h3>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-cream-300 transition hover:text-cream-50">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream-100 px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[100rem] overflow-hidden rounded-[2.5rem] bg-ink-950 text-cream-300 lg:rounded-[3.5rem]">
        <div className="mx-auto max-w-[87.5rem] px-6 pb-8 pt-16 sm:px-12 lg:pt-24">
          <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
            <div>
              <BrandMark tone="light" imageClassName="h-16 w-auto" />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream-300/80">
                Over 12 years of developing RERA-approved gated communities, luxury villas, approved
                plots and commercial landmarks in Visakhapatnam.
              </p>
              <p className="mt-6 inline-flex rounded-full border border-cream-50/15 px-4 py-1.5 text-xs font-semibold text-glow">
                RERA · {site.rera}
              </p>
              <ul className="mt-6 flex gap-2.5">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#"
                      aria-label={s.label}
                      className="grid size-10 place-items-center rounded-full border border-cream-50/15 text-cream-300 transition hover:bg-cream-50 hover:text-ink-900"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {footerColumns[0] ? <Column title="Properties" links={footerColumns[0].links} /> : null}
            {footerColumns[1] ? <Column title="Tools & services" links={footerColumns[1].links} /> : null}

            <div>
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-bronze-300">
                Corporate office
              </h3>
              <ul className="mt-5 space-y-4 text-sm">
                {site.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      className="flex items-center gap-3 font-semibold text-cream-50 transition hover:text-glow"
                    >
                      <Phone className="size-4 text-bronze-300" aria-hidden="true" />
                      {phone}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 break-all transition hover:text-cream-50"
                  >
                    <Mail className="size-4 shrink-0 text-bronze-300" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3 text-xs leading-relaxed text-cream-300/80">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-bronze-300" aria-hidden="true" />
                  <span>
                    {site.officeAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
                <li>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-xs font-semibold text-ink-900 transition hover:bg-glow"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Chat with a property advisor
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none mt-16 select-none text-center font-head text-[clamp(3.5rem,17vw,16rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] text-cream-50/[0.06]"
          >
            Vasishta
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-cream-50/10 pt-6 text-xs text-cream-300/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Link href="/legal/privacy" className="hover:text-cream-50">
                Privacy Policy
              </Link>
              <Link href="/legal/terms" className="hover:text-cream-50">
                Terms of Service
              </Link>
              <span>RERA {site.rera}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
