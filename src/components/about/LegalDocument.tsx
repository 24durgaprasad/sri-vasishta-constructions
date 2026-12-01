
import { LegalToc } from "@/components/about/LegalToc";
import { PillButton } from "@/components/ui/PillButton";

type Section = { title: string; body: string };

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Long-form legal layout: sticky table of contents + readable sections. */
export function LegalDocument({
  sections,
  related,
}: {
  sections: Section[];
  related: { lead: string; label: string; href: string };
}) {
  const items = sections.map((section) => ({ id: slugify(section.title), title: section.title }));

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-[87.5rem] gap-10 px-6 sm:px-10 lg:grid-cols-[16.25rem_1fr] lg:gap-20">
        <LegalToc items={items} />

        <div className="max-w-3xl">
          <div className="divide-y divide-ink-800/10">
            {sections.map((section, index) => (
              <article
                key={section.title}
                id={items[index].id}
                aria-labelledby={`${items[index].id}-title`}
                className="scroll-mt-28 py-9 first:pt-0"
              >
                <p className="font-head text-sm font-semibold text-bronze-500">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2
                  id={`${items[index].id}-title`}
                  className="mt-2 font-head text-2xl font-bold tracking-[-0.02em] text-ink-950 sm:text-[1.7rem]"
                >
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-ink-700">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-cream-200 p-6 sm:flex-row sm:items-center sm:p-8">
            <p className="text-sm text-ink-700">
              {related.lead} <span className="font-semibold text-ink-950">{related.label}</span>.
            </p>
            <PillButton href={related.href} variant="bronze">
              {related.label}
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
