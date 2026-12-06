export type ProjectLinkKind = "github" | "live" | "other";

export type ProjectLink = {
  kind: ProjectLinkKind;
  href: string;
  /** Overrides the default label ("github" / "live site"). Required for kind "other". */
  label?: string;
};

export type Project = {
  id: string;
  /** Shown on the card header and modal top bar, e.g. "Fall 2024 - Present". */
  date: string;
  title: string;
  /** One-line description shown on the card. */
  shortDesc: string;
  /** Tag shown under the modal title. */
  category: string;
  /** Long description shown in the modal. */
  fullDesc: string;
  /** Path under /public. */
  image: string;
  /** Static Tailwind class for the coloured offset rectangle, e.g. "bg-card-orbit". */
  accentClass: string;
  links: ProjectLink[];
};
