import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Cinzel, Literata } from "next/font/google";
import { StorefrontShell } from "@/components/storefront/shell";
import "@/styles/gothic.css";

const display = Cinzel({ subsets: ["latin"], weight: ["500", "700"], variable: "--nz-display", display: "swap" });
const text = Literata({ subsets: ["latin"], weight: ["400", "600"], variable: "--nz-text", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "loyalties.space",
    template: "%s · loyalties.space",
  },
  description:
    "loyalties.space is a book-author marketing house, presented by Swytch. Letters, delivery, the retail desk, and the launch.",
  keywords: ["loyalties.space", "book marketing", "author launch", "MailerLite", "BookFunnel", "Kindle", "ARC teams"],
  authors: [{ name: "Swytch" }],
  creator: "Swytch",
  openGraph: {
    title: "loyalties.space",
    description: "A book-author marketing house, presented by Swytch.",
    url: "https://loyalties.space",
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "loyalties.space",
    description: "A book-author marketing house, presented by Swytch.",
  },
};

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <div className={`${display.variable} ${text.variable}`}>{children && <StorefrontShell>{children}</StorefrontShell>}</div>;
}
