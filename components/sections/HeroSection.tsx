import AnimatedIllustration, { type SwayMask } from "@/components/hero/AnimatedIllustration";
import Section from "./Section";

// Measured from public/images/home-illustration.png (fractions of the image).
const ILLUSTRATION_MASK: SwayMask = {
  face: { cx: 0.508, cy: 0.302, rx: 0.13, ry: 0.19 },
  top: { cx: 0.51, cy: 0.76, rx: 0.26, ry: 0.15 },
};

export default function HeroSection() {
  return (
    <Section id="home">
      <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 items-center gap-12">
          <div className="md:col-span-6 flex flex-col items-start gap-6 md:pl-8">
            <h1 className="font-body font-normal tracking-normal text-display-lg-mobile lg:text-[40px] lg:leading-[48px] xl:text-[48px] xl:leading-[56px] lg:whitespace-nowrap text-light-on-surface">
              Srihitha Komatineni
            </h1>
            <p className="font-body text-base leading-7 text-light-on-surface max-w-lg text-pretty">
              a final year student at VIT Chennai, passionate about technology, design and
              problem solving. i love exploring new ideas, working on projects, and learning
              always.
            </p>
            <a
              href="#work"
              className="inline-flex items-center gap-4 font-body text-base leading-7 text-light-on-surface border-b border-light-primary pb-1 pt-2 hover:text-light-primary transition-colors duration-120"
            >
              <span>view my work</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="md:col-span-6 flex justify-center md:justify-end">
            {/* Hand-drawn illustration, with a gentle sway through the hair.
                The file has an opaque white background, so it is multiplied onto
                the ivory page colour. */}
            <AnimatedIllustration
              src="/images/home-illustration.png"
              alt="Hand-drawn illustration of Srihitha with long black hair and a dark green top"
              width={868}
              height={846}
              mask={ILLUSTRATION_MASK}
              className="w-full max-w-[400px]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
