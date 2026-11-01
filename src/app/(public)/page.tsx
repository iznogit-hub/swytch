import type { Metadata } from "next";
import { DualSagasExperience } from "@/components/reader/dual-sagas-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "loyalties.space · The Sagas of Author Sovereignty" },
  description: "An interactive graphic novel and sovereign bookstore: the sagas of author sovereignty.",
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return <DualSagasExperience />;
}
