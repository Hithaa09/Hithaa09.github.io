"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import SparkleIcon from "@/components/ui/SparkleIcon";
import { SITE, SOCIAL_LINKS } from "@/data/site";

const FOOTER_LINK =
  "font-body text-body-sm text-light-on-surface hover:text-light-primary transition-colors duration-120";

export default function Footer() {
  const onContact = useActiveSection() === "contact";

  return (
    <footer className="w-full border-t border-light-outline bg-light-surface mt-auto">
      <div className="w-full px-6 md:px-10 min-h-14 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="font-body text-body-sm text-light-on-surface">
          {SITE.copyright}
        </span>
        <div className="flex items-center gap-4 sm:gap-5 md:gap-6">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={FOOTER_LINK}
          >
            linkedin
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className={FOOTER_LINK}
          >
            github
          </a>
          <a
            href="#contact"
            aria-current={onContact ? "location" : undefined}
            className={`${FOOTER_LINK} ${onContact ? "border-b border-light-outline pb-0.5" : ""}`}
          >
            mail
          </a>
          <SparkleIcon />
        </div>
      </div>
    </footer>
  );
}
