import type { Metadata } from "next";
import { SagaIssue } from "@/components/comic/saga-issue";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Sagas",
  description: "Netherfiend, told in comic pages. The free EPUB and PDF stay on the book issue.",
  alternates: { canonical: absoluteUrl("/sagas") },
};

export default function SagasPage() {
  return <SagaIssue />;
}
