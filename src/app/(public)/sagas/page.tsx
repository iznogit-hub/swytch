import type { Metadata } from "next";
import { ComicExperience } from "@/components/storefront/comic-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "The Sagas of Author Sovereignty · loyalties.space",
  description: "An interactive comic: the sagas of author sovereignty, from the vanishing manuscript to the tomb.",
  alternates: { canonical: absoluteUrl("/sagas") },
};

export default function SagasPage() {
  return <ComicExperience />;
}
