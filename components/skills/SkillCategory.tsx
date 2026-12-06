import SkillTag from "./SkillTag";
import type { SkillGroup } from "@/data/skills";

export default function SkillCategory({ title, skills }: SkillGroup) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] items-start md:items-center gap-4 md:gap-8">
      <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
      <ul className="flex flex-wrap items-center gap-3.5">
        {skills.map((skill) => (
          <SkillTag key={skill} name={skill} />
        ))}
      </ul>
    </section>
  );
}
