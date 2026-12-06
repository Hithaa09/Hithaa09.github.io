import HeroSection from "@/components/sections/HeroSection";
import WorkSection from "@/components/sections/WorkSection";
import SkillsSection from "@/components/sections/SkillsSection";
import AboutSection from "@/components/sections/AboutSection";
import MoreSection from "@/components/sections/MoreSection";
import ContactSection from "@/components/sections/ContactSection";

/** The whole site is one long scroll; the header links jump between these sections. */
export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WorkSection />
      <SkillsSection />
      <AboutSection />
      <MoreSection />
      <ContactSection />
    </main>
  );
}
