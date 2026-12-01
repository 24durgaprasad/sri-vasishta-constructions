import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href: string };

type Props = {
  title: string;
  description?: string;
  eyebrow?: string;
  parent?: Crumb;
  /** Optional background photo; defaults to the home hero. */
  image?: string;
  children?: ReactNode;
};

/** Rounded photographic banner used at the top of every inner page. */
export function PageHero({
  title,
  description,
  eyebrow,
  parent,
  image = "/images/home/hero.jpg",
  children,
}: Props) {
  return (
    <section className="bg-white px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink-900 lg:rounded-[2.75rem]">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="-z-20 object-cover object-[70%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950/85 via-ink-950/55 to-ink-950/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink-950/50 to-transparent" />

        <div className="mx-auto max-w-[87.5rem] px-6 pb-12 pt-32 sm:px-10 lg:pb-16 lg:pt-40">
          <nav aria-label="Breadcrumb" className="animate-[fade-up_0.8s_ease-out_both]">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <li>
                <Link href="/" className="flex min-h-11 items-center transition hover:text-white sm:min-h-0">
                  Home
                </Link>
              </li>
              {parent ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href={parent.href}
                      className="flex min-h-11 items-center transition hover:text-white sm:min-h-0"
                    >
                      {parent.label}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">/</li>
              <li className="min-w-0 max-w-full truncate text-white" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>

          {eyebrow ? (
            <p
              className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-bronze-300 animate-[fade-up_0.8s_0.08s_ease-out_both]"
            >
              {eyebrow}
              <span aria-hidden="true" className="h-px w-14 bg-bronze-300/50" />
            </p>
          ) : null}

          <h1
            className="mt-4 max-w-4xl break-words font-head text-[clamp(2.2rem,5.4vw,4.6rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white animate-[fade-up_0.9s_0.15s_ease-out_both]"
          >
            {title}
          </h1>

          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg animate-[fade-up_0.9s_0.25s_ease-out_both]">
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-8 animate-[fade-up_0.9s_0.35s_ease-out_both]">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
