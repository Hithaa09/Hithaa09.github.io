import PageHeading from "@/components/layout/PageHeading";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import Button from "@/components/ui/Button";
import StrokeAccent from "@/components/ui/StrokeAccent";
import { CONTACT } from "@/data/site";
import Section from "./Section";

const LABEL = "font-body text-label-sm text-light-on-surface-variant tracking-widest";

export default function ContactSection() {
  return (
    <Section id="contact" labelledBy="contact-heading">
      <PageHeading id="contact-heading" title="contact" subtitle="say hello" />
      <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
        <div className="max-w-[560px] w-full flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <span className={LABEL}>GET IN TOUCH</span>
            <h3 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              let’s talk.
            </h3>
            <p className="font-body text-body-sm text-light-on-surface leading-relaxed max-w-sm pt-2">
              questions, opportunities, or just a hello. drop me a note and i’ll write back
              as soon as i can.
            </p>
          </div>

          <div className="relative pt-5">
            <StrokeAccent className="absolute z-10 -top-3 right-1 md:-right-6" />
            <div className="relative">
              {/* dark green offset backplate */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 -translate-y-3 bg-light-primary"
              />
              <div className="relative bg-light-surface-container border border-light-outline p-6 md:p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className={LABEL}>EMAIL</span>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors duration-120 break-all"
                  >
                    {CONTACT.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button href={`mailto:${CONTACT.email}`} variant="solid" size="lg">
                    <span>email me</span>
                    <span aria-hidden="true">→</span>
                  </Button>
                  <CopyEmailButton email={CONTACT.email} />
                </div>

                <div className="flex flex-col gap-1.5 border-t border-light-outline pt-5">
                  <span className={LABEL}>LOCATION</span>
                  <span className="font-body text-body-sm text-light-on-surface">
                    {CONTACT.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
