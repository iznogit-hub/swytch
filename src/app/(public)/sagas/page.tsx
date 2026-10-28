import type { Metadata } from "next";
import { ComicExperience } from "@/components/storefront/comic-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "The Sagas of Author Sovereignty · loyalties.space",
  description: "An interactive DC comic book graphic novel: how book authors and our autonomous multi-agent swarm solve endless publishing problems hand-in-hand.",
  alternates: { canonical: absoluteUrl("/sagas") },
};

export default function SagasPage() {
  return <ComicExperience />;
}
