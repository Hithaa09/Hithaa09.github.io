"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/types/project";

export default function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const count = projects.length;

  // Previous / next wrap around, as in the Stitch design.
  const go = (delta: number) =>
    setActiveIndex((i) => (i === null ? i : (i + delta + count) % count));

  return (
    <>
      <div className="max-w-[1140px] w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 items-stretch">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <ProjectModal
          project={projects[activeIndex]}
          index={activeIndex}
          total={count}
          prevTitle={projects[(activeIndex - 1 + count) % count].title}
          nextTitle={projects[(activeIndex + 1) % count].title}
          onClose={() => setActiveIndex(null)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
        />
      )}
    </>
  );
}
