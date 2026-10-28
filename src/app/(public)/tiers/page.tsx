import type { Metadata } from "next";
import { SeatsIssue } from "@/components/comic/seats-issue";

export const metadata: Metadata = {
  title: "Seats",
  description: "Founding seats: Initiate $199, Ascendant $999, Sovereign $1,999. Razorpay checkout opens when it is connected. The founding cohort is 10 authors.",
  alternates: { canonical: "https://www.loyalties.space/seats" },
};

export default function TiersPage() {
  return <SeatsIssue />;
}
