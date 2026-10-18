"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_LINE, PARENT_NAME, PRODUCT_NAME } from "@/lib/nazarick/site";
import { Crest } from "./crest";
import { UtmCapture } from "./utm";

const MENU = [
  { href: "/netherfiend/how-it-works", label: "How it works" },
  { href: "/netherfiend/faq", label: "FAQ" },
  { href: "/netherfiend/studio", label: "Live studios" },
  { href: "/netherfiend/contact", label: "Contact" },
  { href: "/netherfiend/privacy", label: "Privacy draft" },
  { href: "/netherfiend/terms", label: "Terms draft" },
  { href: "/netherfiend/refund", label: "Refund draft" },
];

export function NazarickShell({ children, telegramHref }: { children: ReactNode; telegramHref?: string | null }) {
  const pathname = usePathname();
  if (pathname === "/netherfiend") {
    return (
      <div className="nz-root nz-root--book">
        <UtmCapture />
        {children}
      </div>
    );
  }
  const hideCta = pathname.startsWith("/netherfiend/authors") || pathname.startsWith("/netherfiend/portal");
  return (
    <div className="nz-root">
      <UtmCapture />
      <header className="nz-top">
        <Link href="/netherfiend" className="nz-brand">
          <strong>{PRODUCT_NAME}</strong>
          <span>presented by {PARENT_NAME}</span>
        </Link>
        <details className="nz-menu">
          <summary aria-label="Open menu">Menu</summary>
          <nav>
            {MENU.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            {telegramHref ? <a href={telegramHref}>Kazua</a> : null}
          </nav>
        </details>
      </header>
      <main className="nz-main">{children}</main>
      <footer className="nz-wrap" style={{ paddingBottom: 24 }}>
        <Crest />
        <p className="nz-lede">{BRAND_LINE}. Reviews are never bought. Scraping is not for sale.</p>
      </footer>
      {hideCta ? null : (
        <Link href="/netherfiend/authors/apply" className="nz-cta">
          Claim a place
        </Link>
      )}
      <nav className="nz-dock" aria-label="Hall">
        <Link href="/netherfiend">Hall</Link>
        <Link href="/netherfiend/services">Floors</Link>
        <Link href="/netherfiend/pricing">Tiers</Link>
        <Link href="/netherfiend/portal">Portal</Link>
      </nav>
    </div>
  );
}
