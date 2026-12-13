import type { Metadata } from "next";

import { cloudDevOpsDomain } from "./data/cloudDevOpsDomain";
import CloudHeroSection from "./sections/CloudHeroSection";
import CloudOverviewSection from "./sections/CloudOverviewSection";
import CloudConceptsSection from "./sections/CloudConceptsSection";
import CloudPlatformsSection from "./sections/CloudPlatformsSection";
import CloudDevOpsSection from "./sections/CloudDevOpsSection";
import CloudLifecycleSection from "./sections/CloudLifecycleSection";
import CloudLearningSection from "./sections/CloudLearningSection";
import CloudWorkshopSection from "./sections/CloudWorkshopSection";
import CloudApplicationsSection from "./sections/CloudApplicationsSection";
import CloudAudienceSection from "./sections/CloudAudienceSection";
import CloudFAQSection from "./sections/CloudFAQSection";
import CloudFinalCTASection from "./sections/CloudFinalCTASection";

export const metadata: Metadata = {
  title: "Cloud Computing & DevOps Workshops | Skills Bridge Labs",
  description:
    "Explore cloud computing, cloud platforms, DevOps fundamentals, automation, CI/CD and modern deployment workflows through engaging technology workshops at Skills Bridge Labs.",
  alternates: {
    canonical: "/technology-domains/cloud-computing-devops",
  },
};

export default function CloudComputingDevOpsPage() {
  return (
    <main className="overflow-hidden bg-[#101B2D] text-white">
      <CloudHeroSection data={cloudDevOpsDomain.hero} />
      <CloudOverviewSection data={cloudDevOpsDomain.overview} />
      <CloudConceptsSection data={cloudDevOpsDomain.concepts} />
      <CloudPlatformsSection data={cloudDevOpsDomain.platforms} />
      <CloudDevOpsSection data={cloudDevOpsDomain.devops} />
      <CloudLifecycleSection data={cloudDevOpsDomain.lifecycle} />
      <CloudLearningSection data={cloudDevOpsDomain.learning} />
      <CloudWorkshopSection data={cloudDevOpsDomain.workshop} />
      <CloudApplicationsSection data={cloudDevOpsDomain.applications} />
      <CloudAudienceSection/>
      <CloudFAQSection data={cloudDevOpsDomain.faqs} />
      <CloudFinalCTASection/>
    </main>
  );
}
