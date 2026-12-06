import Image from "next/image";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  onSelect: () => void;
};

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="relative group h-full">
      {/* Coloured backing layer, offset 8px up-left. On hover the front layer slides
          the same 8px (group-hover:-translate-x-2/-translate-y-2) so the two overlap exactly. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-2 -translate-y-2 ${project.accentClass}`}
      />
      <div className="relative h-full bg-light-surface-container border border-light-outline flex flex-col transition-transform duration-700 ease-in-out motion-reduce:transition-none group-hover:-translate-x-2 group-hover:-translate-y-2">
        <header className="px-3 py-2 border-b border-light-outline">
          <span className="font-body text-label-sm text-light-on-surface">
            {project.date}
          </span>
        </header>
        <div className="px-3 pt-2.5 pb-2">
          <h2 className="font-headline text-title-md text-light-on-surface">
            {/* The button's ::after stretches over the whole card, so the full card is clickable. */}
            <button
              type="button"
              onClick={onSelect}
              aria-haspopup="dialog"
              aria-label={`Open details for ${project.title}`}
              className="text-left cursor-pointer after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-light-primary"
            >
              {project.title}
            </button>
          </h2>
        </div>
        <div className="px-3 pb-2">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            width={430}
            height={208}
            sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 90vw"
            className="w-full h-24 object-cover border border-light-outline-variant block"
          />
        </div>
        <div className="px-3 pb-3 pt-1 mt-auto">
          <p className="font-body text-body-sm text-light-on-surface">
            {project.shortDesc}
          </p>
        </div>
      </div>
    </article>
  );
}
