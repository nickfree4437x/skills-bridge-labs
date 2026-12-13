
import WorkshopRequestForm from "./sections/WorkshopRequestForm";

export const metadata = {
  title: "Request a Workshop | Skills Bridge Labs",
  description:
    "Request a customised AI and technology workshop for your institution with Skills Bridge Labs.",
};

export default function RequestAWorkshopPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101B2D] text-white">
      <WorkshopRequestForm />
    </main>
  );
}
