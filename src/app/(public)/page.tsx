import type { Metadata } from "next";
import { ComicExperience } from "@/components/storefront/comic-experience";

export const metadata: Metadata = {
  title: "The Sagas of Author Sovereignty · loyalties.space",
  description:
    "An interactive comic book graphic novel from beginning to end: how book authors and our autonomous multi-agent swarm solve endless publishing problems hand-in-hand.",
};

export default function HousePage() {
  return <ComicExperience />;
}
