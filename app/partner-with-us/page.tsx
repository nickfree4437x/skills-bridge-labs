import PartnerRequestForm from "./sections/PartnerRequestForm";

export const metadata = {
  title: "Partner With Us | Skills Bridge Labs",
  description:
    "Partner with Skills Bridge Labs to bring meaningful AI and technology learning experiences to learners and institutions.",
};

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101B2D] text-white">
      <PartnerRequestForm />
    </main>
  );
}
