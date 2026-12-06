import PageHeading from "@/components/layout/PageHeading";
import PrintLines from "@/components/more/PrintLines";
import { MORE } from "@/data/more";
import Section from "./Section";

export default function MoreSection() {
  return (
    <Section id="more" labelledBy="more-heading">
      <PageHeading id="more-heading" title="more" />
      <div className="w-full max-w-[1260px] mx-auto px-6 md:px-10">
        <div className="pt-14 md:pt-20 pb-12 md:pb-16">
          <span className="more-label">hello</span>
          <h3 className="font-headline font-bold text-[32px] leading-[1.1] md:text-[44px] mt-2.5 text-light-on-surface">
            {MORE.heading}
          </h3>
        </div>
        <PrintLines />
      </div>
    </Section>
  );
}
