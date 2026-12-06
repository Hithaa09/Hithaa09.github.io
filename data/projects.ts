import type { Project } from "@/types/project";

/*
 * Colours and layout come from the Stitch export. GitHub links and the
 * descriptions for cura, fact and orbit come from the READMEs of the public repos at
 * https://github.com/Hithaa09, as do the live links. MedIntel, Polyglot Minutes and Lango
 * match the resume. Ravi's copy and live link come from its PROJECT_STATUS.md and the repo's
 * website field. SmartQR matches the resume (July - September 2026). Years are as in the
 * Stitch design (seasons removed) except fact, which follows its repo.
 * To add another link type, push `{ kind: "other", label: "...", href: "..." }`.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: "smartqr",
    date: "2026",
    title: "SmartQR – Internship",
    shortDesc: "Reads handwritten prescriptions and lab reports.",
    category: "Internship",
    fullDesc:
      "an ai/ml internship (july – september 2026). built a four-stage python pipeline that reads handwritten prescriptions: yolov8s detection, preprocessing, a qlora fine-tuned qwen2.5-vl-7b (4-bit) that returns structured json, and a drug-normalisation layer with brand-to-generic mapping and fuzzy matching. it reached 0.832 micro-f1 and normalises 70+ brand-name and abbreviation variants to generic drug names. deployed for ingene's rural maharashtra cardiac screening program, replacing manual transcription of iccu medication orders.\n\nalso fine-tuned qwen2.5-vl-7b (lora/qlora) to extract structured json from lab report images across four report categories, building the full pipeline from data labelling (200+ images) through training and evaluation. it reached 0.95 f1 on held-out data, with a name-canonicalisation layer that maps 400+ real-world test-name variants to 155 standard names. the architecture keeps gpu inference, cpu post-processing and training as separate modules that deploy independently, with schema-validated output.",
    image: "/images/preview-smartqr.png",
    accentClass: "bg-card-smartqr",
    links: [],
  },
  {
    id: "medintel",
    date: "2024",
    title: "MedIntel",
    shortDesc: "Healthcare claims analytics.",
    category: "Healthcare claims analytics",
    fullDesc:
      "a full-stack healthcare analytics platform. an etl pipeline ingests 1,000 medicare inpatient claims into postgresql, which a jwt-authenticated python fastapi rest api serves to an interactive dashboard.\n\ntrained a random forest classifier to predict patient spending risk, using a temporal train-test split so the evaluation is realistic and doesn't leak data. an isolation forest anomaly detector flags 20 potentially high-risk providers out of 544 records. containerised with docker and deployed on render.",
    image: "/images/preview-medintel.png",
    accentClass: "bg-card-medintel",
    links: [
      { kind: "github", href: "https://github.com/Hithaa09/MedIntel" },
      { kind: "live", href: "https://medintel-frontend.onrender.com" },
    ],
  },
  {
    id: "ravi",
    date: "2026",
    title: "Ravi Programming Academy",
    shortDesc: "Coding education platform with auto-graded problems.",
    category: "Coding education platform",
    fullDesc:
      "a coding education platform sized for a few hundred students. students solve programming and sql problems that are graded automatically, sign in with supabase auth or google, and an admin side manages problems and students. payments run through razorpay. built with next.js, typescript, prisma and postgresql.",
    image: "/images/preview-ravi.png",
    accentClass: "bg-card-ravi",
    links: [
      { kind: "github", href: "https://github.com/Hithaa09/Ravi-Programming-Academy" },
      { kind: "live", href: "https://ravi-programming-academy.vercel.app" },
    ],
  },
  {
    id: "orbit",
    date: "2025",
    title: "Orbit",
    shortDesc: "Save links, notes and ideas in one place.",
    category: "Full-stack web app",
    fullDesc:
      "a full-stack web app to save links, notes, images and instagram embeds, organised into collections, tagged, favourited and searchable. built with next.js, prisma, postgresql, nextauth and tailwind.",
    image: "/images/preview-orbit.png",
    accentClass: "bg-card-orbit",
    links: [
      { kind: "github", href: "https://github.com/Hithaa09/Orbit-app" },
      { kind: "live", href: "https://orbit-app-xi.vercel.app" },
    ],
  },
  {
    id: "cura",
    date: "2024",
    title: "Cura",
    shortDesc: "Healthcare appointment manager.",
    category: "Healthcare appointment & follow-up manager",
    fullDesc:
      "a clinic appointment platform with separate patient, doctor and admin portals. patients book a slot and describe their symptoms in advance, and an llm writes a pre-visit summary with an urgency level for the doctor. after the visit, the doctor's notes become a patient-friendly summary with a medication schedule. both sides get email confirmations and google calendar events.\n\nbuilt with next.js, typescript, prisma and postgresql, with role-based jwt auth. double booking is prevented by a postgres unique index rather than application-level locking, and a slot is held for five minutes while a patient confirms. when a doctor takes leave, the affected appointments are cancelled and the patients notified. the llm, email and calendar integrations each fall back gracefully when they aren't configured.",
    image: "/images/preview-cura.png",
    accentClass: "bg-card-cura",
    links: [{ kind: "github", href: "https://github.com/Hithaa09/cura" }],
  },
  {
    id: "fact",
    date: "2026",
    title: "Fact Knowledge Layer",
    shortDesc: "PDF fact extraction layer.",
    category: "Document intelligence layer",
    fullDesc:
      "built for the superjoin vit 2026 engineering intern assignment. it extracts checkable facts from pdfs, grounds every one in the exact source quote, and works out whether facts across documents corroborate, contradict, or can be reconciled by context such as period, scope, units or currency. the hard part is deciding whether two figures are comparable at all, not just spotting that they differ.\n\nan eight-stage pipeline: pdf ingest, a code-only prefilter, structured table parsing, llm extraction, verification, canonicalisation, cohorting and a ten-rung reconciliation ladder. a claim whose quote isn't a literal match for the source is rejected. run on delhivery's prospectus, annual report and earnings presentation, it produced 474 claims and 356 relations, and about 81% of verdicts were decided by plain code rules with no llm. it falls back across anthropic, gemini, groq and a local ollama model, so it also runs with no paid api.",
    image: "/images/preview-fact.png",
    accentClass: "bg-card-fact",
    links: [{ kind: "github", href: "https://github.com/Hithaa09/fact-knowledge-layer" }],
  },
  {
    id: "lango",
    date: "2025",
    title: "Lango",
    shortDesc: "Real-time spoken language identification.",
    category: "Spoken language identification",
    fullDesc:
      "a full-stack app that identifies the spoken language (english, telugu, tamil or hindi) in real time from live microphone audio. it streams 16khz pcm over websocket to a fastapi backend running whisper (faster-whisper) at 200ms per chunk on cpu, with a next.js front end.\n\nreplaced an earlier mfcc + svm classifier that overfit to speaker identity with whisper, which needs no training and works across speakers. containerised with docker for reproducible deployment.",
    image: "/images/preview-lango.png",
    accentClass: "bg-card-lango",
    links: [{ kind: "github", href: "https://github.com/Hithaa09/Lango" }],
  },
  {
    id: "polyglot",
    date: "2024",
    title: "Polyglot Minutes",
    shortDesc: "Local, privacy-first meeting summarizer.",
    category: "Meeting summarizer",
    fullDesc:
      "a fully local, privacy-first meeting summarizer. it transcribes audio and video with on-device whisper, then a locally hosted llama 3.2 model (through ollama) writes a structured summary: key points, decisions and prioritised action items. no data leaves the machine and no external api keys are needed.\n\nan async fastapi pipeline has endpoints for transcription, llm-based analysis and combined processing, with markdown export and configurable model sizes to trade off speed, accuracy and ram.",
    image: "/images/preview-polyglot.png",
    accentClass: "bg-card-polyglot",
    links: [{ kind: "github", href: "https://github.com/Hithaa09/Polygot-Minutes" }],
  },
];
