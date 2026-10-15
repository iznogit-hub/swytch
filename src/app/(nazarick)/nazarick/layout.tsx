import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Cinzel, Literata } from "next/font/google";
import { NazarickShell } from "@/components/nazarick/shell";
import { featureEnabled } from "@/lib/nazarick/flags";
import { absoluteUrl, BRAND_LINE } from "@/lib/nazarick/site";
import { trackedTelegramGoUrl } from "@/lib/nazarick/telegram";
import { notFound } from "next/navigation";
import "./throne.css";

export const dynamic = "force-dynamic";

const display = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--nz-display", display: "swap" });
const text = Literata({ subsets: ["latin"], weight: ["400", "600"], variable: "--nz-text", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: BRAND_LINE },
  description:
    "Swytch presents Nazarick, a mobile hall for book authors. Live studios, three tiers, and a portal the guardian bots update.",
  metadataBase: new URL("https://loyalties.space"),
  alternates: { canonical: absoluteUrl("/nazarick") },
  openGraph: {
    title: BRAND_LINE,
    description: "Author marketing on loyalties.space. Swytch presents Nazarick.",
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
