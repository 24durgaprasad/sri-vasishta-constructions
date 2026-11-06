import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PillButton } from "@/components/ui/PillButton";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="bg-white px-3 pb-3 pt-3 sm:px-5 sm:pt-5">
        <section
          aria-labelledby="not-found-heading"
          className="relative isolate flex min-h-[80svh] items-center justify-center overflow-hidden rounded-[2rem] bg-cream-200 px-6 pb-16 pt-32 text-center lg:rounded-[2.75rem] lg:pt-36"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-bronze-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-[26rem] rounded-full bg-bronze-300/25 blur-3xl"
          />

          <div className="mx-auto max-w-2xl">
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-2 font-head text-[clamp(6rem,24vw,13rem)] font-extrabold leading-none tracking-[-0.06em] text-ink-950 animate-[fade-up_0.9s_ease-out_both] sm:gap-4"
            >
              <span>4</span>
              <span className="grid aspect-square w-[0.8em] place-items-center rounded-full bg-bronze-500 text-white shadow-[0_24px_60px_-20px_rgb(234_88_12/0.7)]">
                <svg viewBox="0 0 24 24" fill="none" className="size-[0.38em]" strokeWidth="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 11.5 12 4l9 7.5" />
                  <path d="M5.5 10v9.5h13V10" />
                  <path d="M10 19.5v-5h4v5" />
                </svg>
              </span>
              <span>4</span>
            </div>

            <Eyebrow className="mt-8 justify-center animate-[fade-up_0.9s_0.1s_ease-out_both]">
              404 error
            </Eyebrow>
            <h1
              id="not-found-heading"
              className="mt-4 font-head text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950 animate-[fade-up_0.9s_0.18s_ease-out_both]"
            >
              This page has
              <br />
              <span className="text-bronze-500">moved out.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink-700 animate-[fade-up_0.9s_0.26s_ease-out_both]">
              The property or page you are looking for might have been moved, renamed, or is
              currently unavailable.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3 animate-[fade-up_0.9s_0.34s_ease-out_both]">
              <PillButton href="/" size="lg">
                Back to homepage
              </PillButton>
              <PillButton href="/projects" variant="outline" size="lg">
                Browse all projects
              </PillButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
