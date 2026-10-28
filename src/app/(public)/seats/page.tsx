import type { Metadata } from "next";
import { SeatsIssue } from "@/components/comic/seats-issue";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Seats",
  description: "Founding seats: Initiate $199, Ascendant $999, Sovereign $1,999. Razorpay checkout opens when it is connected. The founding cohort is 10 authors.",
  alternates: { canonical: absoluteUrl("/seats") },
};

export default function SeatsPage() {
  return <SeatsIssue />;
}
