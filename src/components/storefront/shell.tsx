import type { ReactNode } from "react";
import Link from "next/link";
import { HOUSE_NAME, NAV, PRESENTED_BY } from "@/config/storefront";
import { HouseMark } from "./art";
import { StoreNav } from "./nav";

export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`ls-frame ${className}`}>
      <span className="ls-paint" aria-hidden="true" />
      <span className="ls-corner nw" aria-hidden="true" />
      <span className="ls-corner ne" aria-hidden="true" />
      <span className="ls-corner sw" aria-hidden="true" />
      <span className="ls-corner se" aria-hidden="true" />
      {children}
    </div>
  );
}

export function Rule() {
  return <div className="ls-rule" aria-hidden="true" />;
}

export function StorefrontShell({ children }: { children: ReactNode }) {
  return (
    <div className="ls">
      <a className="ls-skip" href="#content">
        Skip to content
      </a>
      <header className="ls-top">
        <Link href="/" className="ls-brand">
          <HouseMark />
          <span className="ls-brand-lockup">
            <strong>{HOUSE_NAME}</strong>
            <span className="ls-brand-by">Presented by {PRESENTED_BY}</span>
          </span>
        </Link>
        <nav className="ls-nav" aria-label="House">
          <StoreNav links={NAV} />
        </nav>
        <details className="ls-menu">
          <summary>Menu</summary>
          <nav aria-label="House">
            <StoreNav links={NAV} />
          </nav>
        </details>
      </header>
      <main id="content" className="ls-main">
        {children}
      </main>
      <footer className="ls-foot">
        <div className="ls-wrap">
          <nav aria-label="House footer">
            {NAV.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/nazarick/contact">Write to the house</Link>
          </nav>
          <p>
            {HOUSE_NAME} is a book-author marketing house, presented by {PRESENTED_BY}. Reviews are never bought.
            Lists are never rented.
          </p>
        </div>
      </footer>
    </div>
  );
}
