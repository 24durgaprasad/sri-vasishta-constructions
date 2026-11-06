"use client";

import { useRef } from "react";
import type { Project } from "@/data/types";
import { ProjectCard } from "@/components/home/ProjectCard";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null);
  const key = projects.map((project) => project.id).join("|");

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-grid-item]", el);
        if (items.length === 0) return;
        gsap.set(items, { opacity: 0, y: 56 });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.09,
              overwrite: true,
              clearProps: "opacity,transform",
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [key], revertOnUpdate: true },
  );

  if (projects.length === 0) {
    return null;
  }

  return (
    <div
      ref={root}
      className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-7"
    >
      {projects.map((project) => (
        <div key={project.id} data-grid-item className="min-w-0">
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
