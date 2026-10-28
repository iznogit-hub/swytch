import type { Metadata } from "next";
import { cookies } from "next/headers";
import { HouseGate } from "@/components/comic/cover";
import { getLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { absolute: "loyalties.space — the house" },
  description: "Open the house. loyalties.space is the marketing agency for book authors.",
};

export default async function HousePage({ searchParams }: { searchParams: Promise<{ open?: string }> }) {
  const params = await searchParams;
  const jar = await cookies();
  const locale = await getLocale();
  const initialOpen = params.open === "1" || jar.get("ls_house")?.value === "open";
  return <HouseGate initialOpen={initialOpen} locale={locale} />;
}
