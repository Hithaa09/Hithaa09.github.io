"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import type { Project, ProjectLink } from "@/types/project";

type ProjectModalProps = {
  project: Project;
  /** Zero-based position of `project` in the list. */
  index: number;
  total: number;
  prevTitle: string;
  nextTitle: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function linkLabel(link: ProjectLink) {
  if (link.label) return link.label;
  return link.kind === "github" ? "github" : link.kind === "live" ? "live site" : "link";
}

export default function ProjectModal({
  project,
  index,
  total,
  prevTitle,
  nextTitle,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Keep the latest handlers in a ref so the key listener is attached once.
  const handlers = useRef({ onClose, onPrev, onNext });
  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext };
  });

  // Lock page scroll, move focus into the dialog, restore focus on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, []);

  // Escape closes, ←/→ navigate, Tab stays inside the dialog.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handlers.current.onClose();
      } else if (e.key === "ArrowLeft") {
        handlers.current.onPrev();
      } else if (e.key === "ArrowRight") {
        handlers.current.onNext();
      } else if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Start each project at the top if the viewport is short enough to scroll.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  return (
    <div
      ref={scrollRef}
      className="fixed inset-0 z-50 bg-light-surface/75 backdrop-blur-md overflow-y-auto overscroll-contain"
    >
      <div
        className="min-h-full flex p-4 md:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="relative max-w-[660px] w-full m-auto"
        >
          {/* coloured offset rectangle */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 -translate-x-2.5 -translate-y-2.5 ${project.accentClass}`}
          />
          <div className="relative bg-light-surface-container border border-light-outline flex flex-col">
            {/* top bar */}
            <div className="flex items-center justify-between border-b border-light-outline">
              <div className="flex-1 flex items-center justify-between px-5 py-3">
                <span className="font-body text-body-sm text-light-on-surface">
                  {project.date}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {pad(index + 1)} / {pad(total)}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-11 h-11 flex items-center justify-center border-l border-light-outline text-light-on-surface hover:bg-ink-black hover:text-on-ink-black transition-colors duration-120 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-light-primary"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* preview */}
            <div className="border-b border-light-outline px-8 pt-6 pb-0 flex items-end justify-center overflow-hidden bg-light-surface">
              <div className="w-full max-w-[400px] border-t border-l border-r border-light-outline-variant bg-light-surface-container">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={800}
                  height={352}
                  className="w-full h-44 object-cover object-top block"
                />
              </div>
            </div>

            {/* body */}
            <div className="p-6 md:p-7">
              <h2
                id="modal-title"
                className="font-headline text-headline-lg text-light-on-surface mb-3"
              >
                {project.title}
              </h2>
              <div className="mb-4">
                <span className="inline-block border border-light-outline px-2.5 py-1 font-body text-label-sm text-light-on-surface">
                  {project.category}
                </span>
              </div>
              {/* A blank line in fullDesc starts a new paragraph. */}
              <div className="flex flex-col gap-3">
                {project.fullDesc.split("\n\n").map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-body text-body-sm text-light-on-surface leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="border-t border-light-outline mt-6 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-body text-label-sm text-light-on-surface-variant tracking-widest">
                    LINKS
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {project.links.map((link) => (
                      <Button
                        key={`${link.kind}-${link.href}`}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant={link.kind === "live" ? "solid" : "outline"}
                      >
                        <span>{linkLabel(link)}</span>
                        <span aria-hidden="true">↗</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* previous / next */}
            <div className="flex items-center justify-between border-t border-light-outline">
              <button
                type="button"
                onClick={onPrev}
                className="flex-1 text-left px-5 py-3 font-body text-body-sm text-light-on-surface hover:bg-light-surface transition-colors duration-120"
              >
                ← {prevTitle.toLowerCase()}
              </button>
              <button
                type="button"
                onClick={onNext}
                className="px-5 py-3 border-l border-light-outline font-body text-body-sm text-light-on-surface hover:bg-light-surface transition-colors duration-120"
              >
                {nextTitle.toLowerCase()} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
