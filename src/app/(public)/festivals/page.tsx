import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FestivalsClient } from "@/components/festivals/festivals-client";
import { loadAllFestivals } from "@/lib/festivals/load";
import { festivalsEnabled } from "@/lib/flags";
import { getLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Festivals for Book Authors Worldwide",
    description:
      "Interactive discovery map of real lit fairs, horror gatherings, speculative cons, and indie book conventions worldwide.",
    alternates: { canonical: absoluteUrl("/festivals") },
  };
}

export default async function FestivalsPage() {
  if (!festivalsEnabled()) {
    notFound();
  }

  const locale = await getLocale();
  const festivals = await loadAllFestivals();

  return <FestivalsClient initialFestivals={festivals} locale={locale} />;
}
