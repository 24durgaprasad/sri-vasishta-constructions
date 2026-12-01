"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { useLenis } from "@/components/providers/SmoothScroll";
import { BrandMark } from "@/components/ui/BrandMark";
import { PillButton } from "@/components/ui/PillButton";
import { mainLinks, mobileExtraLinks } from "@/data/mainNav";
import { site } from "@/data/site";

function NavLink({
  href,
  label,
  className,
  onPhoto,
}: {
  href: string;
  label: string;
  className?: string;
  /** Rendered over the hero photo: white text instead of charcoal. */
  onPhoto?: boolean;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative py-1 text-[0.8125rem] font-medium transition-colors",
        onPhoto
          ? "text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)] hover:text-bronze-300"
          : "text-ink-900 hover:text-bronze-500",
        className,
      )}
    >
      {label}
      <span
        className={cn(
          "absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-500",
          onPhoto ? "bg-bronze-300" : "bg-bronze-500",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

export function SiteNav({ mode = "hero" }: { mode?: "hero" | "page" }) {
  const [open, setOpen] = useState(false);
  const [scrolledPast, setScrolledPast] = useState(false);
  // On inner pages the pill is always present; on the home hero it appears after scrolling.
  const floating = mode === "page" || scrolledPast;
  const overlayRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Floating pill appears once the hero has scrolled away.
  useEffect(() => {
    const onScroll = () => setScrolledPast(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Menu open/close choreography + scroll lock (Lenis-aware).
  const first = useRef(true);
  useGSAP(
    () => {
      const el = overlayRef.current;
      if (!el) return;
      const links = el.querySelectorAll("[data-mlink]");

      if (first.current) {
        first.current = false;
        gsap.set(el, { display: "none" });
        return;
      }

      if (open) {
        lenis?.stop();
        document.documentElement.style.overflow = "hidden";
        el.removeAttribute("inert");
        gsap.set(el, { display: "flex" });
        gsap
          .timeline()
          .fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0% round 0px 0px 48px 48px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 0.9, ease: "expo.inOut" },
          )
          .fromTo(
            links,
            { yPercent: 110 },
            { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.06 },
            "-=0.45",
          );
      } else {
        lenis?.start();
        document.documentElement.style.overflow = "";
        el.setAttribute("inert", "");
        gsap.to(el, {
          clipPath: "inset(0% 0% 100% 0% round 0px 0px 48px 48px)",
          duration: 0.7,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(el, { display: "none" });
          },
        });
      }
    },
    { dependencies: [open], scope: overlayRef, revertOnUpdate: false },
  );

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  return (
    <>
      {/* ── Hero header (sits over the notched hero frame) ── */}
      {mode === "hero" ? (
      <header className="relative z-40 h-16 lg:absolute lg:left-5 lg:right-5 lg:top-5">
        <div className="flex h-full items-center justify-between px-1 lg:grid lg:grid-cols-[17.5rem_1fr_17.5rem] lg:px-0">
          <Link
            href="/"
            aria-label={site.name}
            className="flex h-full items-center bg-cream-100 pl-2 lg:rounded-br-[1.75rem] lg:pl-6"
          >
            <BrandMark imageClassName="h-11 sm:h-13 max-w-[13.75rem]" />
          </Link>

          <nav aria-label="Main" data-intro className="hidden items-center justify-center gap-7 lg:flex">
            {mainLinks.map((l) => (
              <NavLink key={l.href} {...l} onPhoto />
            ))}
          </nav>

          <div className="hidden h-full items-center justify-end gap-2 bg-cream-100 pr-4 lg:flex lg:rounded-bl-[1.75rem]">
            <PillButton href="/contact" plain size="md" className="px-6 py-3">
              Contact Us
            </PillButton>
            <Link
              href="/contact"
              aria-label="Book a site visit"
              className="grid size-11 place-items-center rounded-full bg-bronze-500 text-white transition-transform duration-500 hover:rotate-45"
            >
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full bg-bronze-500 text-white lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </header>
      ) : null}

      {/* ── Floating pill after hero ── */}
      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          floating ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0",
        )}
        aria-hidden={!floating}
      >
        <div
          className={cn(
            "flex w-full max-w-[57.5rem] items-center justify-between gap-6 rounded-full border border-ink-800/10",
            "bg-cream-50/80 py-2 pl-5 pr-2 shadow-[0_10px_40px_-12px_rgba(36,35,26,0.25)] backdrop-blur-xl",
            floating && "pointer-events-auto",
          )}
        >
          <Link href="/" aria-label={site.name} tabIndex={floating ? 0 : -1}>
            <BrandMark imageClassName="h-8 sm:h-9 max-w-[9.375rem]" />
          </Link>
          <nav aria-label="Main (floating)" className="hidden items-center gap-6 lg:flex">
            {mainLinks.map((l) => (
              <NavLink key={l.href} {...l} />
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              tabIndex={floating ? 0 : -1}
              className="hidden size-10 place-items-center rounded-full border border-ink-800/15 text-ink-800 transition hover:bg-bronze-500 hover:text-white sm:grid"
            >
              <Phone className="size-4" aria-hidden="true" />
            </a>
            <PillButton href="/contact" size="md" className="hidden sm:inline-flex">
              Book a visit
            </PillButton>
            <button
              type="button"
              aria-label="Open menu"
              tabIndex={floating ? 0 : -1}
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full bg-bronze-500 text-white lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Full-screen menu ── */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert
        className="fixed inset-0 z-[70] hidden flex-col bg-ink-900 px-6 pb-10 pt-5 text-cream-50 sm:px-10"
      >
        <div className="flex items-center justify-between">
          <BrandMark tone="light" imageClassName="h-11 sm:h-12 max-w-[12.5rem]" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full bg-cream-50 text-ink-900"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Menu" className="my-auto flex flex-col gap-1 py-10">
          {[...mainLinks, { label: "Contact", href: "/contact" }].map((l, i) => (
            <span key={l.href} className="block overflow-hidden">
              <Link
                href={l.href}
                data-mlink
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-1 font-head text-[clamp(2.25rem,9vw,4.5rem)] font-semibold leading-[1.05] tracking-tight transition-colors hover:text-glow"
              >
                <span className="text-sm font-medium text-bronze-300">0{i + 1}</span>
                {l.label}
              </Link>
            </span>
          ))}
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-cream-50/15 pt-6 text-sm text-cream-300">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {mobileExtraLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="hover:text-cream-50">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="text-right">
            <a href={site.phoneHref} className="block text-lg font-semibold text-cream-50">
              {site.phone}
            </a>
            <span>RERA {site.rera}</span>
          </div>
        </div>
      </div>
    </>
  );
}
