/**
 * Site-wide content. Everything personal / configurable lives here so that
 * no component hard-codes it.
 *
 * Values marked PLACEHOLDER were taken verbatim from the Stitch export and
 * still need to be replaced with real ones.
 */

export type NavItem = {
  label: string;
  href: string;
};

export const SITE = {
  /** Wordmark shown in the header. */
  name: "srihitha",
  title: "srihitha — portfolio",
  description: "portfolio of srihitha — projects, skills and ways to get in touch.",
  copyright: "© 2026 Srihitha Komatineni",
} as const;

/** The page is one long scroll; each section has this id. */
export const SECTION_IDS = ["home", "work", "skills", "about", "more", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "work", href: "#work" },
  { label: "skills", href: "#skills" },
  { label: "about", href: "#about" },
  { label: "more", href: "#more" },
  { label: "resume", href: "/resume.pdf" },
  { label: "contact", href: "#contact" },
];

/** Served from /public. Drop a file here to activate the "resume" link. */
export const RESUME_FILE = "resume.pdf";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/srihitha-komatineni/",
  github: "https://github.com/Hithaa09?tab=repositories",
} as const;

export const CONTACT = {
  // From the Stitch contact page. Confirm this is the address you want public.
  email: "srihithakomatineni@gmail.com",
  location: "chennai, india (ist)",
} as const;
