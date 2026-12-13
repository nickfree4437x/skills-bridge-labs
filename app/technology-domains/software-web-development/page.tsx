import type { Metadata } from "next";
import SWHeroSection from "./sections/SWHeroSection";
import SWOverviewSection from "./sections/SWOverviewSection";
import SWTechnologiesSection from "./sections/SWTechnologiesSection";
import SWToolsSection from "./sections/SWToolsSection";
import SWApplicationsSection from "./sections/SWApplicationsSection";
import SWLearningSection from "./sections/SWLearningSection";
import SWWorkshopSection from "./sections/SWWorkshopSection";
import SWAudienceSection from "./sections/SWAudienceSection";
import SWFAQSection from "./sections/SWFAQSection";
import SWFinalCTASection from "./sections/SWFinalCTASection";

export const metadata: Metadata = {
  title: "Software & Web Development Workshops | Skills Bridge Labs",
  description: "Explore software and web development through interactive learning sessions covering programming fundamentals, frontend and backend concepts, modern web technologies and practical activities.",
  alternates: { canonical: "/technology-domains/software-web-development" },
};

export default function SoftwareWebDevelopmentPage() {
  return (
    <main>
      <SWHeroSection />
      <SWOverviewSection />
      <SWTechnologiesSection />
      <SWToolsSection />
      <SWApplicationsSection />
      <SWLearningSection />
      <SWWorkshopSection />
      <SWAudienceSection />
      <SWFAQSection />
      <SWFinalCTASection />
    </main>
  );
}
