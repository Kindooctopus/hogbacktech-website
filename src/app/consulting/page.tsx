import type { Metadata } from "next";
import { ConsultingPage } from "@/components/ConsultingPage";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Community Risk and Emergency Services Consulting",
  description:
    "Community risk assessments, standards of cover, strategic planning, and wildfire resilience for fire departments, fire districts, and local governments—tied to the software Hogback builds for the field.",
  openGraph: {
    title: `Consulting | ${company.name}`,
    description:
      "Data-driven planning for fire and emergency services, led by an active fire service executive and backed by Hogback's own mapping and software tools.",
  },
};

export default function ConsultingRoute() {
  return <ConsultingPage />;
}
