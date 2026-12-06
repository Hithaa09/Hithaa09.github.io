/**
 * Photos for the "more" section. Everything personal lives here.
 *
 * Image files are in /public/images/more and have had their EXIF / location data
 * stripped. Captions are intentionally left out for now.
 */

export type Print = {
  /** File shown on the print (may be a crop). */
  src: string;
  /** Pixel size of `src`. */
  width: number;
  height: number;
  /** Plain description for screen readers, not a caption. */
  alt: string;
  /** Colour of the clothes-peg holding this print. */
  peg: string;
  /** Which part of the photo stays in frame when it is cropped to the print window. */
  objectPosition?: string;
  /** Make the print wider and show the photo uncropped (group photo). */
  wide?: boolean;
  /** If set, clicking the print opens this full photo. */
  full?: { src: string; width: number; height: number };
};

export const PEOPLE_PRINTS: readonly Print[] = [
  {
    src: "/images/more/portrait.jpg",
    width: 590,
    height: 857,
    alt: "Portrait of me sitting on the floor among colourful paper bunting",
    peg: "#fcbaa9",
  },
  {
    src: "/images/more/sarees.jpg",
    width: 700,
    height: 933,
    alt: "Two people in sarees standing under trees",
    peg: "#b0e1f7",
    objectPosition: "50% 45%",
  },
  {
    src: "/images/more/food.jpg",
    width: 900,
    height: 1351,
    alt: "Hands reaching for bowls of food laid out on the grass at night",
    peg: "#fcbaa9",
    objectPosition: "50% 52%",
  },
  {
    src: "/images/more/team.jpg",
    width: 1600,
    height: 873,
    alt: "A group photo of the club on the steps of a building",
    peg: "#c6c888",
    wide: true,
  },
];

export const TAKEN_BY_ME_PRINTS: readonly Print[] = [
  {
    src: "/images/more/cat.jpg",
    width: 1000,
    height: 1500,
    alt: "A cat curled up asleep in a patch of sunlight",
    peg: "#c6c888",
    objectPosition: "50% 78%",
    full: { src: "/images/more/cat.jpg", width: 1000, height: 1500 },
  },
  {
    src: "/images/more/hills.jpg",
    width: 1600,
    height: 1067,
    alt: "A colourful hillside town under a blue sky",
    peg: "#b0e1f7",
    objectPosition: "35% 50%",
    full: { src: "/images/more/hills.jpg", width: 1600, height: 1067 },
  },
  {
    src: "/images/more/valley.jpg",
    width: 900,
    height: 600,
    alt: "Hazy hills in warm evening light",
    peg: "#fcbaa9",
    objectPosition: "40% 50%",
    full: { src: "/images/more/valley.jpg", width: 900, height: 600 },
  },
  {
    src: "/images/more/mirror.jpg",
    width: 600,
    height: 750,
    alt: "A round traffic mirror half hidden among green leaves and orange flowers",
    peg: "#fef4c5",
    full: { src: "/images/more/mirror-full.jpg", width: 1600, height: 1067 },
  },
];

export const MORE = {
  heading: "some things i've kept.",
  /** Short note beside the "taken by me" line. */
  photoNote: "things i stopped for.",
} as const;
