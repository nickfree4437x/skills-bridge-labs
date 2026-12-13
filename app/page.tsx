import HeroSection from "@/src/Hero/HeroSection";
import BrandIntroduction from "@/src/Brand-Intro/BrandIntroduction";
import TechnologyDomains from "@/src/tech-domain/TechnologyDomains";
import OurPrograms from "@/src/our-program/OurPrograms";
import WhoWeAre from "@/src/who-serve/WhoWeServe";
import WhySkillsBridgeLabs from "@/src/why-skillslabs/WhySkillsBridgeLabs";
import WorkshopHighlights from "@/src/work-highlight/WorkshopHighlights";
import ContactSection from "@/src/contact-us/ContactSection";
import FinalCTA from "@/src/final-cta/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101B2D]">
      <HeroSection />
      <BrandIntroduction />
      <OurPrograms/>
      <TechnologyDomains />
      <WhoWeAre />
      <WhySkillsBridgeLabs/>
      <WorkshopHighlights/>
      <ContactSection/>
      <FinalCTA/>
    </main>
  );
}
