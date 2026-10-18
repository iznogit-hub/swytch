"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_LINE, PARENT_NAME, PRODUCT_NAME } from "@/lib/nazarick/site";
import { Crest } from "./crest";
import { UtmCapture } from "./utm";

const MENU = [
  { href: "/nazarick/how-it-works", label: "How it works" },
  { href: "/nazarick/faq", label: "FAQ" },
  { href: "/nazarick/studio", label: "Live studios" },
  { href: "/nazarick/contact", label: "Contact" },
  { href: "/nazarick/privacy", label: "Privacy draft" },
  { href: "/nazarick/terms", label: "Terms draft" },
  { href: "/nazarick/refund", label: "Refund draft" },
];

export function NazarickShell({ children, telegramHref }: { children: ReactNode; telegramHref?: string | null }) {
  const pathname = usePathname();
  if (pathname === "/nazarick") {
    return (
      <div className="nz-root nz-root--book">
        <UtmCapture />
        {children}
      </div>
    );
  }
  const hideCta = pathname.startsWith("/nazarick/authors") || pathname.startsWith("/nazarick/portal");
  return (
    <div className="nz-root">
      <UtmCapture />
      <header className="nz-top">
        <Link href="/nazarick" className="nz-brand">
          <strong>{PRODUCT_NAME}</strong>
          <span>{PARENT_NAME} presents</span>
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
        <Link href="/nazarick/authors/apply" className="nz-cta">
          Claim a place
        </Link>
      )}
      <nav className="nz-dock" aria-label="Hall">
        <Link href="/nazarick">Hall</Link>
        <Link href="/nazarick/services">Floors</Link>
        <Link href="/nazarick/pricing">Tiers</Link>
        <Link href="/nazarick/portal">Portal</Link>
      </nav>
    </div>
  );
}
