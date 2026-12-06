import PageHeading from "@/components/layout/PageHeading";
import JourneyCard from "@/components/about/JourneyCard";
import Button from "@/components/ui/Button";
import { ABOUT, CLUBS, JOURNEY } from "@/data/about";
import Section from "./Section";

const TITLE = "font-headline text-[18px] leading-[1.25] font-bold text-light-on-surface";
const MUTED = "font-body text-body-sm text-light-on-surface-variant";

// Colours from the project cards (yellow and lilac are stronger versions of the Cura and
// Polyglot card colours), written out in full so Tailwind can see them.
const OPEN_TO_BLOCKS = [
  "shadow-[-6px_-6px_0_0_var(--color-card-smartqr)]",
  "shadow-[-6px_-6px_0_0_var(--color-card-orbit)]",
  "shadow-[-6px_-6px_0_0_var(--color-card-medintel)]",
  "shadow-[-6px_-6px_0_0_#f2d45c]",
  "shadow-[-6px_-6px_0_0_#d6b3ee]",
];

export default function AboutSection() {
  return (
    <Section id="about" labelledBy="about-heading">
      <PageHeading id="about-heading" title="about" />

      <div className="w-full max-w-[1040px] mx-auto px-6 md:px-10 pt-12 md:pt-14 pb-16 md:pb-20">
        {/* intro */}
        <span className="font-body text-label-sm uppercase tracking-widest text-light-on-surface-variant">
          {ABOUT.eyebrow}
        </span>
        <h3 className="font-headline font-bold text-[26px] leading-[1.1] md:text-[28px] mt-2 text-light-on-surface">
          {ABOUT.heading}
        </h3>
        <p className="font-headline text-[19px] leading-[1.5] md:text-[22px] max-w-[680px] mt-6 text-light-on-surface text-pretty">
          {ABOUT.intro}
        </p>

        <div className="mt-6">
          <span className="flex items-start gap-3 font-body text-body-sm font-semibold uppercase tracking-widest text-light-on-surface mb-3">
            <span aria-hidden="true" className="mt-[0.6em] h-0.5 w-6 shrink-0 bg-light-primary" />
            {ABOUT.openToLabel}
          </span>
          {/* Same device as the project cards: a flat colour block offset up and to the left
              of a plain black-bordered box. */}
          <ul className="flex flex-wrap gap-x-5 gap-y-4 pl-1.5 pt-1.5">
            {ABOUT.openTo.map((field, i) => (
              <li
                key={field}
                className={`border border-ink-black bg-white px-4 py-2 font-body text-body-sm text-ink-black ${OPEN_TO_BLOCKS[i % OPEN_TO_BLOCKS.length]}`}
              >
                {field}
              </li>
            ))}
          </ul>
        </div>

        {/* timeline + clubs */}
        <div className="mt-11 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14 items-start">
          <ol className="ml-[5px] border-l border-light-outline flex flex-col gap-7">
            {JOURNEY.map((step) => (
              <li
                key={step.id}
                className={`relative pl-5 sm:pl-7 before:content-[''] before:absolute before:-left-[6px] before:top-[11px] before:w-2.5 before:h-2.5 before:border ${
                  step.ongoing
                    ? "before:bg-light-primary before:border-light-primary"
                    : "before:bg-light-surface before:border-light-outline"
                } after:content-[''] after:absolute after:left-1 after:top-4 after:h-px after:w-4 sm:after:w-6 after:bg-light-outline`}
              >
                <JourneyCard kind={step.kind} when={step.when} accentClass={step.accentClass}>
                  {step.entries.length > 1 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-0">
                      {step.entries.map((entry, i) => (
                        <div
                          key={entry.title}
                          className={
                            i > 0
                              ? "border-t border-light-outline-variant pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-6"
                              : "sm:pr-6"
                          }
                        >
                          <h4 className={TITLE}>{entry.title}</h4>
                          {entry.detail && <p className={MUTED}>{entry.detail}</p>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <h4 className={TITLE}>
                        {step.entries[0].title}
                        {step.role && (
                          <span className={`${MUTED} font-normal ml-2`}>· {step.role}</span>
                        )}
                      </h4>
                      {step.entries[0].detail && <p className={MUTED}>{step.entries[0].detail}</p>}
                      {step.points && (
                        <ul className="mt-2 ml-4 list-disc font-body text-body-sm text-light-on-surface flex flex-col gap-1 max-w-[640px]">
                          {step.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </JourneyCard>
              </li>
            ))}
          </ol>

          <div className="lg:ml-1.5">
            <JourneyCard kind={CLUBS.kind} when={CLUBS.when} accentClass={CLUBS.accentClass}>
              <div className="flex flex-col">
                {CLUBS.orgs.map((org, i) => (
                  <div
                    key={org.name}
                    className={i > 0 ? "border-t border-light-outline-variant mt-2.5 pt-2.5" : ""}
                  >
                    <h4 className="font-headline text-base leading-[1.3] font-bold text-light-on-surface mb-1">
                      {org.name}
                    </h4>
                    {org.roles.map((r) => (
                      <p
                        key={r.year}
                        className="grid grid-cols-[34px_1fr] gap-1.5 mt-0.5 font-body text-body-sm text-light-on-surface"
                      >
                        <span className="text-light-on-surface-variant">{r.year}</span>
                        <span>{r.role}</span>
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              <p className={`${MUTED} mt-2`}>{CLUBS.note}</p>
            </JourneyCard>
          </div>
        </div>

        {/* next steps */}
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="#work" variant="solid" size="lg">
            <span>See my work</span>
            <span aria-hidden="true">→</span>
          </Button>
          <Button href="#contact" size="lg">
            <span>Get in touch</span>
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </Section>
  );
}
