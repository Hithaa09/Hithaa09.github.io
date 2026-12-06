import type { ReactNode } from "react";
import type { SectionId } from "@/data/site";

type SectionProps = {
  id: SectionId;
  /** id of the heading inside, used to label the section. */
  labelledBy?: string;
  children: ReactNode;
};

/**
 * One full-viewport band of the long page. It fills the space under the sticky
 * header, and anchor jumps land with its top edge tucked under the header border.
 */
export default function Section({ id, labelledBy, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="flex flex-col min-h-[calc(100svh-var(--header-h))] scroll-mt-[calc(var(--header-h)-1px)]"
    >
      {children}
    </section>
  );
}
