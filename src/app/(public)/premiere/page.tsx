import type { Metadata } from "next";
import { FestivalExperience } from "@/components/festival/festival-experience";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "The Daily Premiere: Netflix for Indie Authors · loyalties.space",
  description:
    "A new premiere every night: Monday Thrillers, Tuesday Dark Fantasy, Wednesday Debut, Thursday Horror, Friday Romance, Saturday Worldbuilders, and Sunday Story Circle.",
  alternates: { canonical: absoluteUrl("/premiere") },
};

export default function PremierePage() {
  return <FestivalExperience />;
}
