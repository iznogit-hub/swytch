import type { Metadata } from "next";
import { Plans } from "@/components/studio/plans";

export const metadata: Metadata = {
  title: "Seats",
  description: "Free reading, and the founding seats: Initiate $199, Ascendant $999, Sovereign $1,999.",
  alternates: { canonical: "https://www.loyalties.space/seats" },
};

export default function TiersPage() {
  return <Plans />;
}
