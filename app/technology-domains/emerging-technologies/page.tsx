import type { Metadata } from "next";

import { emergingTechDomain } from "./data/emergingTechDomain";
import EmergingHeroSection from "./sections/EmergingHeroSection";
import EmergingOverviewSection from "./sections/EmergingOverviewSection";
import EmergingFieldsSection from "./sections/EmergingFieldsSection";
import EmergingToolsSection from "./sections/EmergingToolsSection";
import EmergingLearningSection from "./sections/EmergingLearningSection";
import EmergingWorkshopSection from "./sections/EmergingWorkshopSection";
import EmergingApplicationsSection from "./sections/EmergingApplicationsSection";
import EmergingOutcomesSection from "./sections/EmergingOutcomesSection";
import EmergingAudienceSection from "./sections/EmergingAudienceSection";
import EmergingFAQSection from "./sections/EmergingFAQSection";
import EmergingFinalCTASection from "./sections/EmergingFinalCTASection";

export const metadata: Metadata = {
  title: "Emerging Technologies Workshops | Skills Bridge Labs",
  description:
    "Explore emerging technologies including robotics, Internet of Things, augmented and virtual reality, blockchain and quantum computing through engaging learning workshops at Skills Bridge Labs.",
  alternates: {
    canonical: "/technology-domains/emerging-technologies",
  },
};

export default function EmergingTechnologiesPage() {
  return (
    <main className="overflow-hidden bg-[#101B2D] text-white">
      <EmergingHeroSection data={emergingTechDomain.hero} />
      <EmergingOverviewSection data={emergingTechDomain.overview} />
      <EmergingFieldsSection data={emergingTechDomain.fields} />
      <EmergingToolsSection data={emergingTechDomain.tools} />
      <EmergingLearningSection data={emergingTechDomain.learning} />
      <EmergingWorkshopSection data={emergingTechDomain.workshop} />
      <EmergingApplicationsSection data={emergingTechDomain.applications} />
      <EmergingOutcomesSection data={emergingTechDomain.outcomes} />
      <EmergingAudienceSection data={emergingTechDomain.audience} />
      <EmergingFAQSection data={emergingTechDomain.faqs} />
      <EmergingFinalCTASection />
    </main>
  );
}
