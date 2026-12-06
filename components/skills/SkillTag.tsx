export default function SkillTag({ name }: { name: string }) {
  return (
    <li className="border border-light-outline bg-light-surface-container px-3.5 py-1.5 font-body text-body-sm text-light-on-surface">
      {name}
    </li>
  );
}
