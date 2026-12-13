import type { Metadata } from "next";

import { dataScienceDomain } from "./data/dataScienceDomain";
import DSHeroSection from "./sections/DSHeroSection";
import DSOverviewSection from "./sections/DSOverviewSection";
import DSFieldsSection from "./sections/DSFieldsSection";
import DSToolsSection from "./sections/DSToolsSection";
import DSProcessSection from "./sections/DSProcessSection";
import DSLearningSection from "./sections/DSLearningSection";
import DSWorkshopSection from "./sections/DSWorkshopSection";
import DSApplicationsSection from "./sections/DSApplicationsSection";
import DSAudienceSection from "./sections/DSAudienceSection";
import DSFAQSection from "./sections/DSFAQSection";
import DSFinalCTASection from "./sections/DSFinalCTASection";

export const metadata: Metadata = {
  title: "Data Science & Analytics Workshops | Skills Bridge Labs",
  description:
    "Explore data science, data analysis, visualization, statistics and machine learning fundamentals through engaging, practical learning workshops at Skills Bridge Labs.",
  alternates: {
    canonical: "/technology-domains/data-science-analytics",
  },
};

export default function DataScienceAnalyticsPage() {
  return (
    <main className="overflow-hidden bg-[#101B2D] text-white">
      <DSHeroSection/>
      <DSOverviewSection data={dataScienceDomain.overview} />
      <DSFieldsSection data={dataScienceDomain.fields} />
      <DSToolsSection data={dataScienceDomain.tools} />
      <DSProcessSection data={dataScienceDomain.process} />
      <DSLearningSection data={dataScienceDomain.learning} />
      <DSWorkshopSection data={dataScienceDomain.workshop} />
      <DSApplicationsSection data={dataScienceDomain.applications} />
      <DSAudienceSection/>
      <DSFAQSection data={dataScienceDomain.faqs} />
      <DSFinalCTASection/>
    </main>
  );
}
