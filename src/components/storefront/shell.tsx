import type { ReactNode } from "react";
import Link from "next/link";
import { BOOK_HREF, BRAND_NAME, HOUSE_EMAIL, HOUSE_LINE, HOUSE_NAME, NAV, POSTAL_ADDRESS } from "@/config/storefront";
import { navLabel, t, type Locale } from "@/lib/i18n";
import { HouseMark } from "./art";
import { CartLink, CartProvider } from "./cart";
import { Frame, Rule } from "./frame";
import { LanguageSwitcher } from "./language-switcher";
import { StoreNav } from "./nav";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { SystemContextMenu } from "@/components/ui/system-context-menu";
import { festivalsEnabled, bookBankEnabled, directoryEnabled, linkerEnabled } from "@/lib/flags";

export { Frame, Rule };

export function StorefrontShell({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const showFestivals = festivalsEnabled();
  const showBookBank = bookBankEnabled();
  const showDirectory = directoryEnabled();
  const showLinker = linkerEnabled();

  const navItems = [
    { href: "/", label: "7 Sagas Comic" },
    { href: "/premiere", label: "Daily Premiere" },
    ...(showFestivals ? [{ href: "/festivals", label: "Festivals" }] : []),
    ...(showDirectory ? [{ href: "/directory", label: "Directory" }] : []),
    ...(showLinker ? [{ href: "/linker", label: "Linker AI" }] : []),
    { href: "/catalog", label: "Bookstore" },
    { href: "/library", label: showBookBank ? "Book Bank" : "Library" },
    { href: "/read/netherfiend", label: "Read Netherfiend Free" },
  ];

  const links = navItems.map((link) => {
    if (link.href === "/library" && showBookBank) {
      return { href: link.href, label: navLabel(locale, link.href, "Book Bank") };
    }
    return { href: link.href, label: navLabel(locale, link.href, link.label) };
  });
  return (
    <CartProvider>
    <div className="ls">
      <SystemContextMenu />
      <a className="ls-skip" href="#content">
        Skip to content
      </a>
      <header className="ls-top">
        <Link href="/" className="ls-brand">
          <HouseMark />
          <span className="ls-brand-lockup">
            <strong>{HOUSE_NAME}</strong>
            <span className="ls-brand-by">Letters, Seats & the Tomb</span>
          </span>
        </Link>
        <div className="ls-tools">
          <ComicThemeToggle />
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20, marginBottom: 24 }}>
            <div style={{ maxWidth: "60ch" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <HouseMark />
                <strong style={{ fontFamily: "var(--font-comic-title)", fontSize: "1.4rem" }}>
                  LOYALTIES COMICS GROUP · AUTHOR SOVEREIGNTY
                </strong>
              </div>
              <p style={{ fontWeight: 700 }}>
                {HOUSE_NAME} is {HOUSE_LINE}. President Izno writes {BRAND_NAME}. Reviews are never bought.
                Lists are never rented. The house keeps the letters, the library, and the launch desk.
              </p>
            </div>

            <div className="dc-code-seal">
              <span className="seal-top">APPROVED BY THE</span>
              <span className="seal-star">★ ★ ★</span>
              <span className="seal-bot">LOYALTIES COMICS CODE</span>
            </div>
          </div>

          <nav aria-label="House footer" style={{ borderTop: "2px solid #090d16", paddingTop: 18 }}>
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
