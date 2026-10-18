import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Cinzel, Literata } from "next/font/google";
import { NazarickShell } from "@/components/nazarick/shell";
import { featureEnabled } from "@/lib/nazarick/flags";
import { absoluteUrl, BRAND_LINE } from "@/lib/nazarick/site";
import { trackedTelegramGoUrl } from "@/lib/nazarick/telegram";
import { notFound } from "next/navigation";
import "./throne.css";
import "@/styles/gothic.css";

export const dynamic = "force-dynamic";

const display = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--nz-display", display: "swap" });
const text = Literata({ subsets: ["latin"], weight: ["400", "600"], variable: "--nz-text", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: BRAND_LINE },
  description:
    "Nazarick by Izno, and the author house presented by Swytch. A free book, tiers, and the launch pipeline.",
  keywords: ["Nazarick", "Izno", "free book", "fantasy", "loyalties.space"],
  authors: [{ name: "Izno" }],
  creator: "Swytch",
  metadataBase: new URL("https://loyalties.space"),
  alternates: { canonical: absoluteUrl("/nazarick") },
  openGraph: {
    title: BRAND_LINE,
    description: "A free book and an author house on loyalties.space. Swytch presents Nazarick.",
    url: absoluteUrl("/nazarick"),
    siteName: "Nazarick",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function NazarickLayout({ children }: { children: ReactNode }) {
  if (!featureEnabled("NAZARICK_AGENCY_ENABLED")) notFound();
  const telegramHref = featureEnabled("NAZARICK_TELEGRAM_ENABLED") ? trackedTelegramGoUrl("visit") : null;
  return (
    <div className={`${display.variable} ${text.variable}`}>
      <NazarickShell telegramHref={telegramHref}>{children}</NazarickShell>
    </div>
  );
}
