"use client";

import { useEffect, useRef } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_ITEMS, SITE } from "@/data/site";

const NAV_LINK_BASE = "text-light-on-surface pb-0.5";
const NAV_LINK_IDLE = "hover:text-light-primary transition-colors duration-120";
const NAV_LINK_ACTIVE = "border-b-2 border-light-primary";

type HeaderProps = {
  /** Public URL of the resume file, or null when none has been added yet. */
  resumeHref: string | null;
};

export default function Header({ resumeHref }: HeaderProps) {
  const active = useActiveSection();
  const ref = useRef<HTMLElement>(null);

  // Publish the header height so sections can size / offset themselves under it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const publish = () =>
      document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-40 w-full border-b border-light-outline bg-light-surface"
    >
      <div className="w-full px-6 md:px-10 pt-2.5 pb-2 sm:py-0 sm:h-16 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#home"
          className="font-headline text-headline-md text-light-on-surface tracking-tight hover:text-light-primary transition-colors duration-120 w-fit whitespace-pre"
        >
          {SITE.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-6 md:gap-8 font-headline text-title-md font-bold"
        >
          {NAV_ITEMS.map((item) => {
            if (item.label === "resume") {
              return resumeHref ? (
                <a
                  key={item.label}
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${NAV_LINK_BASE} ${NAV_LINK_IDLE}`}
                >
                  {item.label}
                </a>
              ) : (
                // No resume file yet: behaves like the Stitch design (inert).
                <a
                  key={item.label}
                  href="#resume"
                  aria-disabled="true"
                  onClick={(e) => e.preventDefault()}
                  className={`${NAV_LINK_BASE} ${NAV_LINK_IDLE}`}
                >
                  {item.label}
                </a>
              );
            }

            const isActive = item.href === `#${active}`;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : NAV_LINK_IDLE}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
