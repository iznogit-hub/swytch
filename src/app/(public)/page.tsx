import type { Metadata } from "next";
import { ComicExperience } from "@/components/storefront/comic-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "The Sagas of Author Sovereignty · loyalties.space" },
  description:
    "An interactive comic book graphic novel from beginning to end: the sagas of author sovereignty.",
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return <ComicExperience />;
}
