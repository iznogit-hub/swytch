import type { Metadata } from "next";
import { SeatsIssue } from "@/components/comic/seats-issue";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Seats",
  description: "Saga II and the three founding seats: Initiate $199, Ascendant $999, Sovereign $1,999. The house is seating the first three authors now.",
  alternates: { canonical: absoluteUrl("/seats") },
};

export default function SeatsPage() {
  return <SeatsIssue />;
}
