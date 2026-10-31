import type { Metadata } from "next";
import { SeriesIndex } from "@/components/studio/series-page";
import { absoluteUrl } from "@/lib/nazarick/site";

export const metadata: Metadata = {
  title: "Series",
  description: "Seven series from the house record, written as plain chapters.",
  alternates: { canonical: absoluteUrl("/sagas") },
};

export default function SagasPage() {
  return <SeriesIndex />;
}
