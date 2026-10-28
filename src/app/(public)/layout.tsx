import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Bangers, Cinzel, Literata } from "next/font/google";
import { StorefrontShell } from "@/components/storefront/shell";
import { getLocale } from "@/lib/i18n";
import "@/styles/gothic.css";
import "@/styles/comic.css";

const display = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--nz-display", display: "swap" });
const text = Literata({ subsets: ["latin"], weight: ["400", "600"], variable: "--nz-text", display: "swap" });
const fx = Bangers({ subsets: ["latin"], weight: "400", variable: "--cb-fx", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "loyalties.space",
    template: "%s · loyalties.space",
  },
  description:
    "loyalties.space is the marketing agency for book authors. Letters, delivery, the retail desk, and the launch.",
  keywords: ["loyalties.space", "book marketing", "author launch", "MailerLite", "BookFunnel", "Kindle", "ARC teams"],
  authors: [{ name: "loyalties.space" }],
  creator: "loyalties.space",
  openGraph: {
    title: "loyalties.space",
    description: "The marketing agency for book authors.",
    url: "https://www.loyalties.space",
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "loyalties.space",
    description: "The marketing agency for book authors.",
  },
};

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return (
    <div className={`${display.variable} ${text.variable} ${fx.variable}`}>
      {children && <StorefrontShell locale={locale}>{children}</StorefrontShell>}
    </div>
  );
}
