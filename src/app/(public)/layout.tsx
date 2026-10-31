import type { ReactNode } from "react";
import type { Metadata } from "next";
import { StorefrontShell } from "@/components/storefront/shell";
import { getLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    default: "loyalties.space",
    template: "%s · loyalties.space",
  },
  description: "loyalties.space is the house for book authors: letters, the library, and the launch.",
  keywords: ["loyalties.space", "book marketing", "author launch", "MailerLite", "BookFunnel", "Kindle"],
  authors: [{ name: "loyalties.space" }],
  creator: "loyalties.space",
  openGraph: {
    title: "loyalties.space",
    description: "The house for book authors.",
    url: "https://www.loyalties.space",
    siteName: "loyalties.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "loyalties.space",
    description: "The house for book authors.",
  },
};

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return <StorefrontShell locale={locale}>{children}</StorefrontShell>;
}
