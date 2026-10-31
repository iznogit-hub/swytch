import type { Metadata } from "next";
import { HomeStage } from "@/components/studio/home-stage";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: { absolute: "loyalties.space" },
  description: "Free books, author seats, letters, and the launch desk.",
  alternates: { canonical: absoluteUrl("/") },
};

export default function HomePage() {
  return <HomeStage />;
}
