import PageHeading from "@/components/layout/PageHeading";
import SkillCategory from "@/components/skills/SkillCategory";
import { SKILL_GROUPS } from "@/data/skills";
import Section from "./Section";

export default function SkillsSection() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <PageHeading id="skills-heading" title="skills" />
      <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
        <div className="max-w-[1060px] w-full flex flex-col gap-10">
          {SKILL_GROUPS.map((group) => (
            <SkillCategory key={group.title} {...group} />
          ))}
        </div>
      </div>
    </Section>
  );
}
