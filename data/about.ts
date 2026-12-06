/**
 * Content for the About section. Everything here comes from the resume or from
 * what was confirmed directly, so nothing needs to be invented.
 */

export type JourneyEntry = {
  title: string;
  detail?: string;
};

export type JourneyStep = {
  id: "internship" | "college" | "school";
  /** Small label in the card header. */
  kind: string;
  when: string;
  /** Colour of the offset backing layer (a card-* token from globals.css). */
  accentClass: string;
  /** True for a step that is still going: its square on the line is filled. */
  ongoing?: boolean;
  entries: readonly JourneyEntry[];
  /** Optional role shown next to the first entry's title. */
  role?: string;
  points?: readonly string[];
};

/** Newest first. */
export const JOURNEY: readonly JourneyStep[] = [
  {
    id: "internship",
    kind: "internship",
    when: "July – September 2026",
    accentClass: "bg-card-orbit",
    entries: [{ title: "SmartQR Technologies" }],
    role: "AI/ML intern",
    points: [
      "Built a four-stage Python pipeline that extracts medications from handwritten prescriptions, using YOLOv8s detection, a QLoRA fine-tuned Qwen2.5-VL-7B and a drug-name normalisation layer. It reached 0.832 Micro-F1.",
      "Fine-tuned Qwen2.5-VL-7B to extract structured JSON from lab report images, from data labelling through to evaluation. It reached 0.95 F1 on held-out data.",
    ],
  },
  {
    id: "college",
    kind: "college",
    when: "2023 – Present",
    accentClass: "bg-card-medintel",
    ongoing: true,
    entries: [
      {
        title: "Vellore Institute of Technology, Chennai",
        detail: "B.Tech, Electronics & Computer Engineering",
      },
    ],
  },
  {
    id: "school",
    kind: "school",
    when: "2020 – 2023",
    accentClass: "bg-card-smartqr",
    entries: [
      { title: "Narayana Jr College", detail: "Class XII, State Board · 90.9% · Nellore" },
      { title: "Rainbow CBSE School", detail: "Class X, CBSE · 92.2% · Nellore" },
    ],
  },
];

export type ClubOrg = {
  name: string;
  /** Newest first. */
  roles: readonly { year: string; role: string }[];
};

export const CLUBS = {
  kind: "clubs & events",
  when: "2024 – 2025",
  accentClass: "bg-card-cura",
  orgs: [
    {
      name: "Photography Club, VIT",
      roles: [
        { year: "2025", role: "Head of the design department" },
        { year: "2024", role: "Design department member" },
      ],
    },
    {
      name: "Vibrance",
      roles: [
        { year: "2025", role: "Coordinator, photography committee" },
        { year: "2024", role: "Volunteer, disciplinary committee" },
      ],
    },
    {
      name: "TechnoVIT",
      roles: [
        { year: "2025", role: "Photography committee member" },
        { year: "2024", role: "Coordinator" },
      ],
    },
  ] satisfies readonly ClubOrg[],
  note: "Helped organise and run events, and managed the club's social media.",
} as const;

export const ABOUT = {
  eyebrow: "Journey",
  heading: "Where I've studied and worked.",
  intro:
    "Final year at VIT Chennai, studying electronics and computer engineering. Most of what I've built so far is AI/ML, and my favourite part is when it leaves my laptop and someone actually uses it.",
  openToLabel: "Open to entry-level roles and internships in",
  openTo: [
    "AI/ML engineering",
    "Software engineering",
    "Data analysis",
    "Backend development",
    "Full-stack development",
  ],
} as const;
