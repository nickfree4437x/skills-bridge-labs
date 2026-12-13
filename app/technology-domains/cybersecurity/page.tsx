import type { Metadata } from "next";

import { cyberSecurityDomain } from "./data/cyberSecurityDomain";
import CyberHeroSection from "./sections/CyberHeroSection";
import CyberOverviewSection from "./sections/CyberOverviewSection";
import CyberTopicsSection from "./sections/CyberTopicsSection";
import CyberToolsSection from "./sections/CyberToolsSection";
import CyberThreatsSection from "./sections/CyberThreatsSection";
import CyberLearningSection from "./sections/CyberLearningSection";
import CyberWorkshopSection from "./sections/CyberWorkshopSection";
import CyberOutcomesSection from "./sections/CyberOutcomesSection";
import CyberAudienceSection from "./sections/CyberAudienceSection";
import CyberFAQSection from "./sections/CyberFAQSection";
import CyberFinalCTASection from "./sections/CyberFinalCTASection";

export const metadata: Metadata = {
  title: "Cybersecurity Workshops | Skills Bridge Labs",
  description:
    "Explore cybersecurity fundamentals, online safety, ethical hacking concepts, digital privacy and practical security awareness through interactive workshops at Skills Bridge Labs.",
  alternates: {
    canonical: "/technology-domains/cybersecurity",
  },
};

export default function CybersecurityPage() {
  return (
    <main className="overflow-hidden bg-[#101B2D] text-white">
      <CyberHeroSection/>
      <CyberOverviewSection data={cyberSecurityDomain.overview} />
      <CyberTopicsSection data={cyberSecurityDomain.topics} />
      <CyberToolsSection data={cyberSecurityDomain.tools} />
      <CyberThreatsSection data={cyberSecurityDomain.threats} />
      <CyberLearningSection data={cyberSecurityDomain.learning} />
      <CyberWorkshopSection data={cyberSecurityDomain.workshop} />
      <CyberOutcomesSection data={cyberSecurityDomain.outcomes} />
      <CyberAudienceSection data={cyberSecurityDomain.audience} />
      <CyberFAQSection data={cyberSecurityDomain.faqs} />
      <CyberFinalCTASection/>
    </main>
  );
}
