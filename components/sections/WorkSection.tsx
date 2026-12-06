import PageHeading from "@/components/layout/PageHeading";
import ProjectGrid from "@/components/work/ProjectGrid";
import { PROJECTS } from "@/data/projects";
import Section from "./Section";

export default function WorkSection() {
  return (
    <Section id="work" labelledBy="work-heading">
      <PageHeading id="work-heading" title="work" subtitle="projects / internships / experiments" />
      <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
        <ProjectGrid projects={PROJECTS} />
      </div>
    </Section>
  );
}
