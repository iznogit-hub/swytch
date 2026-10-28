import type { ReactNode } from "react";
import Link from "next/link";
import { BOOK_HREF, BRAND_NAME, HOUSE_EMAIL, HOUSE_LINE, HOUSE_NAME, NAV, POSTAL_ADDRESS } from "@/config/storefront";
import { navLabel, t, type Locale } from "@/lib/i18n";
import { HouseMark } from "./art";
import { CartLink, CartProvider } from "./cart";
import { Frame, Rule } from "./frame";
import { LanguageSwitcher } from "./language-switcher";
import { StoreNav } from "./nav";

export { Frame, Rule };

export function StorefrontShell({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const links = NAV.map((link) => ({ href: link.href, label: navLabel(locale, link.href, link.label) }));
  return (
    <CartProvider>
    <div className="ls">
      <a className="ls-skip" href="#content">
        Skip to content
      </a>
      <header className="ls-top">
        <Link href="/" className="ls-brand">
          <HouseMark />
          <span className="ls-brand-lockup">
            <strong>{HOUSE_NAME}</strong>
            <span className="ls-brand-by">Author Ecoverse & Swarm</span>
          </span>
        </Link>
        <div className="ls-tools">
          <LanguageSwitcher locale={locale} />
          <CartLink />
          <nav className="ls-nav" aria-label="House">
            <StoreNav links={links} />
          </nav>
          <details className="ls-menu">
            <summary>{t(locale, "nav.menu")}</summary>
            <nav aria-label="House">
              <StoreNav links={links} />
            </nav>
          </details>
        </div>
      </header>
      <main id="content" className="ls-main">
        {children}
      </main>
      <footer className="ls-foot">
        <div className="ls-wrap">
          <nav aria-label="House footer">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href={`${BOOK_HREF}/authors/apply`}>Book a strategy call</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/unsubscribe">Unsubscribe</Link>
            <Link href="/data-deletion">Data deletion</Link>
          </nav>
          <p>
            {HOUSE_NAME} is {HOUSE_LINE}. Izno writes {BRAND_NAME}. Reviews are never bought.
            Lists are never rented.
          </p>
          <address>
            {POSTAL_ADDRESS}
            {" · "}
            <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a>
          </address>
        </div>
      </footer>
    </div>
    </CartProvider>
  );
}
