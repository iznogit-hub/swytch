import type { Metadata } from "next";
import { DualSagasExperience } from "@/components/reader/dual-sagas-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Sagas · Dual Comic & Book Experience",
  description: "Seven sagas of author sovereignty, available in both interactive cinema comic and clean book format.",
  alternates: { canonical: absoluteUrl("/sagas") },
};

export default function SagasPage() {
  return <DualSagasExperience />;
}
