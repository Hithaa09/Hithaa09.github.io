import Image from "next/image";
import type { CSSProperties } from "react";
import type { Print } from "@/data/more";

type PrintCardProps = {
  print: Print;
  /** Called when the print is clicked. Only passed for prints that have a full photo. */
  onOpen?: () => void;
};

/** One instax-style print on a peg. Opens the full photo when `onOpen` is given. */
export default function PrintCard({ print, onOpen }: PrintCardProps) {
  const { src, width, height, alt, peg, objectPosition, wide } = print;

  const photo = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={wide ? "390px" : "190px"}
      style={{ objectPosition }}
      className={`more-photo ${wide ? "more-photo-wide" : ""}`}
    />
  );

  return (
    <div
      data-hang
      className={`more-hang ${wide ? "more-hang-wide" : ""}`}
      style={{ "--peg": peg } as CSSProperties}
    >
      <div className={`more-pola ${wide ? "more-pola-wide" : ""}`}>
        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-label={`View full photo: ${alt}`}
            className="more-win more-zoom"
          >
            {photo}
          </button>
        ) : (
          <span className="more-win">{photo}</span>
        )}
      </div>
    </div>
  );
}
