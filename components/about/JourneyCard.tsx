import type { ReactNode } from "react";

type JourneyCardProps = {
  /** Small uppercase label on the left of the card header. */
  kind: string;
  /** Dates on the right of the card header. */
  when: string;
  /** Colour of the offset backing layer, e.g. "bg-card-orbit". */
  accentClass: string;
  children: ReactNode;
};

/**
 * A card with a coloured layer offset behind it. On hover the front slides over
 * the backing layer, the same movement as the project cards.
 */
export default function JourneyCard({ kind, when, accentClass, children }: JourneyCardProps) {
  return (
    <div className="relative group">
      <div
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-1.5 -translate-y-1.5 ${accentClass}`}
      />
      <div className="relative bg-light-surface-container border border-light-outline transition-transform duration-700 ease-in-out motion-reduce:transition-none group-hover:-translate-x-1.5 group-hover:-translate-y-1.5">
        <div className="flex flex-col gap-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 px-3 py-1.5 border-b border-light-outline font-body text-label-sm">
          <span className="uppercase tracking-widest text-light-on-surface-variant">{kind}</span>
          <span className="text-light-on-surface">{when}</span>
        </div>
        <div className="px-3 pt-2.5 pb-3">{children}</div>
      </div>
    </div>
  );
}
