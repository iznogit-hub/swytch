import type { Metadata } from "next";
import { Plans } from "@/components/studio/plans";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Seats",
  description: "Free reading, and the founding seats: Initiate $199, Ascendant $999, Sovereign $1,999.",
  alternates: { canonical: absoluteUrl("/seats") },
};

export default function SeatsPage() {
  return <Plans />;
}
