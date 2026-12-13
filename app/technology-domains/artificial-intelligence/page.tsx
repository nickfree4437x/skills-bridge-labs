import type { Metadata } from "next";

import AIHeroSection from "./sections/AIHeroSection";
import AIOverviewSection from "./sections/AIOverviewSection";
import AIToolsSection from "./sections/AIToolsSection";
import AIApplicationsSection from "./sections/AIApplicationsSection";
import AILearningSection from "./sections/AILearningSection";
import AIWorkshopSection from "./sections/AIWorkshopSection";
import AIOutcomesSection from "./sections/AIOutcomesSection";
import AIAudienceSection from "./sections/AIAudienceSection";
import AIFAQSection from "./sections/AIFAQSection";
import AIFinalCTASection from "./sections/AIFinalCTASection";

export const metadata: Metadata = {
  title: "Artificial Intelligence & Machine Learning Workshops | Skills Bridge Labs",
  description:
    "Explore Artificial Intelligence and Machine Learning through interactive workshops, AI tools, practical demonstrations and technology learning sessions for students and educational institutions.",
  alternates: {
    canonical: "/technology-domains/artificial-intelligence",
  },
};

export default function ArtificialIntelligencePage() {
  return (
    <main>
      <AIHeroSection />
      <AIOverviewSection />
      <AIToolsSection />
      <AIApplicationsSection />
      <AILearningSection />
      <AIWorkshopSection />
      <AIOutcomesSection />
      <AIAudienceSection />
      <AIFAQSection />
      <AIFinalCTASection />
    </main>
  );
}
