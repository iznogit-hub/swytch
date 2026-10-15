import type { ReactNode } from "react";
import type { Metadata } from "next";
import { NazarickShell } from "@/components/nazarick/shell";
import { featureEnabled } from "@/lib/nazarick/flags";
import { absoluteUrl, BRAND_LINE } from "@/lib/nazarick/site";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: { absolute: BRAND_LINE },
  description:
    "Nazarick is the author marketing agency presented by Swytch. Self-serve onboarding, reader magnets, welcome email, Telegram, and ARC. Prices are published. Billing is not connected yet.",
  metadataBase: new URL("https://loyalties.space"),
  alternates: { canonical: absoluteUrl("/nazarick") },
  openGraph: {
    title: BRAND_LINE,
    description: "Author marketing on loyalties.space. Presented by Swytch.",
    url: absoluteUrl("/nazarick"),
    siteName: "Nazarick",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function NazarickLayout({ children }: { children: ReactNode }) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) notFound();
  return <NazarickShell>{children}</NazarickShell>;
}
