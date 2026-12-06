"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const SAG = 26; // how far the line droops in the middle
const BASE = 10; // distance from the top of a row to the line at its ends

type ClotheslineProps = {
  /** The prints. Each one must carry a `data-hang` attribute on its outer element. */
  children: ReactNode;
  className?: string;
};

/**
 * A row of prints hanging from a drooping line. When the prints wrap onto more
 * than one row (narrow screens) each row gets its own line, and every print is
 * nudged down so it hangs from the curve at its own x position.
 */
export default function Clothesline({ children, className = "" }: ClotheslineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);

  const layout = useCallback(() => {
    const box = ref.current;
    if (!box) return;
    const W = box.clientWidth;
    const items = Array.from(box.querySelectorAll<HTMLElement>("[data-hang]"));

    // Measure without the previous nudge, which would shift the rows.
    items.forEach((el) => (el.style.translate = "0 0"));

    const rows = new Map<number, HTMLElement[]>();
    for (const el of items) {
      const top = Math.round(el.offsetTop);
      rows.set(top, [...(rows.get(top) ?? []), el]);
    }

    const next: string[] = [];
    for (const [top, els] of rows) {
      for (const el of els) {
        const t = (el.offsetLeft + el.offsetWidth / 2) / W;
        el.style.translate = `0 ${BASE + 4 * SAG * t * (1 - t) - 2}px`;
      }
      const y = top + BASE;
      next.push(`M0,${y} Q${W / 2},${y + 2 * SAG} ${W},${y}`);
    }
    setPaths((prev) => (prev.join("|") === next.join("|") ? prev : next));
  }, []);

  useEffect(() => {
    layout();
    const box = ref.current;
    if (!box) return;
    const observer = new ResizeObserver(layout);
    observer.observe(box);
    // Fonts and images can change sizes after the first paint.
    document.fonts?.ready.then(layout);
    return () => observer.disconnect();
  }, [layout]);

  return (
    <div ref={ref} className={`more-line ${className}`}>
      <svg aria-hidden="true" className="more-line-svg">
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {children}
    </div>
  );
}
