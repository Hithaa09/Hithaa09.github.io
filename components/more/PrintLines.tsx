"use client";

import { useMemo, useState } from "react";
import { MORE, PEOPLE_PRINTS, TAKEN_BY_ME_PRINTS } from "@/data/more";
import Clothesline from "./Clothesline";
import PhotoLightbox, { type LightboxPhoto } from "./PhotoLightbox";
import PrintCard from "./PrintCard";

/** Position of each "taken by me" print in the viewer's photo list (-1 = not viewable). */
const VIEW_INDEX = (() => {
  let n = 0;
  return TAKEN_BY_ME_PRINTS.map((p) => (p.full ? n++ : -1));
})();

/** The two lines of prints, plus the full-photo viewer for the second line. */
export default function PrintLines() {
  const [open, setOpen] = useState<number | null>(null);

  // Only the "taken by me" prints open a full photo.
  const viewable = useMemo(
    () =>
      TAKEN_BY_ME_PRINTS.flatMap((p) =>
        p.full ? [{ ...p.full, alt: p.alt } satisfies LightboxPhoto] : [],
      ),
    [],
  );

  return (
    <>
      <div className="more-group">
        <span className="more-label">people</span>
        <Clothesline>
          {PEOPLE_PRINTS.map((print) => (
            <PrintCard key={print.src} print={print} />
          ))}
        </Clothesline>
      </div>

      <div className="more-group">
        <span className="more-label">taken by me</span>
        <Clothesline>
          {TAKEN_BY_ME_PRINTS.map((print, i) => (
            <PrintCard
              key={print.src}
              print={print}
              onOpen={print.full ? () => setOpen(VIEW_INDEX[i]) : undefined}
            />
          ))}
          <div className="more-note">
            <p className="font-body text-body-sm text-light-on-surface">{MORE.photoNote}</p>
          </div>
        </Clothesline>
      </div>

      {open !== null && (
        <PhotoLightbox
          photos={viewable}
          index={open}
          onClose={() => setOpen(null)}
          onChange={setOpen}
        />
      )}
    </>
  );
}
