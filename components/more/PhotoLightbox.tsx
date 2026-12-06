"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export type LightboxPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type PhotoLightboxProps = {
  photos: readonly LightboxPhoto[];
  /** Index into `photos` of the photo being shown. */
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Full-size view of a photo. Esc or a click outside closes it; ←/→ move between photos. */
export default function PhotoLightbox({ photos, index, onClose, onChange }: PhotoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];
  const count = photos.length;

  // Always call the latest handlers from the single key listener.
  const latest = useRef({ index, count, onClose, onChange });
  useEffect(() => {
    latest.current = { index, count, onClose, onChange };
  });

  // Lock page scroll, move focus into the dialog, give it back on close.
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const { index, count, onClose, onChange } = latest.current;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      else if (e.key === "ArrowRight") onChange((index + 1) % count);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const step = "px-4 py-2 font-body text-body-sm text-white hover:bg-white/15 transition-colors duration-120 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo"
      className="fixed inset-0 z-50 bg-ink-black/85 flex flex-col items-center justify-center p-4 md:p-8 gap-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center text-white hover:bg-white/15 transition-colors duration-120 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <X size={22} aria-hidden="true" />
      </button>

      <div
        className="flex-1 min-h-0 w-full flex items-center justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="100vw"
          className="max-w-full max-h-full w-auto h-auto object-contain shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
        />
      </div>

      {count > 1 && (
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => onChange((index - 1 + count) % count)} aria-label="Previous photo" className={step}>
            ←
          </button>
          <span className="font-body text-body-sm text-white/80 tabular-nums" aria-live="polite">
            {pad(index + 1)} / {pad(count)}
          </span>
          <button type="button" onClick={() => onChange((index + 1) % count)} aria-label="Next photo" className={step}>
            →
          </button>
        </div>
      )}
    </div>
  );
}
