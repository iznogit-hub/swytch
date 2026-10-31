import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FestivalsClient } from "@/components/festivals/festivals-client";
import { loadAllFestivals, toFestivalListItem } from "@/lib/festivals/load";
import { loadVenues } from "@/lib/places/load";
import { festivalsEnabled } from "@/lib/flags";
import { getLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/nazarick/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Live · Events",
    description:
      "Live roster of lit fairs, horror gatherings, speculative cons, and indie book events worldwide.",
    alternates: { canonical: absoluteUrl("/festivals") },
  };
}

export default async function FestivalsPage() {
  if (!festivalsEnabled()) {
    notFound();
  }

  const locale = await getLocale();
  const [festivals, venues] = await Promise.all([
    loadAllFestivals().then((rows) => rows.map(toFestivalListItem)),
    loadVenues(),
  ]);

  return <FestivalsClient initialFestivals={festivals} venues={venues} locale={locale} />;
}
