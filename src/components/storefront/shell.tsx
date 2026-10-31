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
import { PlayerProvider } from "@/components/player/player-provider";
import { NowPlayingBar } from "@/components/player/now-playing-bar";
import { AppSidebar, type ShellLink } from "@/components/shell/app-sidebar";
import { ListeningMode } from "@/components/shell/listening-mode";
import { MobileTabBar } from "@/components/shell/mobile-tab-bar";
import { FooterNav, HouseByline, PenSeparationProvider } from "@/components/shell/pen-separation";

export { Frame, Rule };

export function StorefrontShell({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const showFestivals = festivalsEnabled();
  const showBookBank = bookBankEnabled();
  const showDirectory = directoryEnabled();
  const showLinker = linkerEnabled();

  const navItems = [
    { href: "/", label: "7 Sagas Comic" },
    { href: "/premiere", label: "Daily Premiere" },
    { href: "/search", label: "Search" },
    ...(showFestivals ? [{ href: "/festivals", label: "Live · Events" }] : []),
    ...(showDirectory ? [{ href: "/directory", label: "Directory" }] : []),
    ...(showLinker ? [{ href: "/linker", label: "Linker AI" }] : []),
    { href: "/catalog", label: "Bookstore" },
    { href: "/library", label: showBookBank ? "Your Library" : "Library" },
    { href: "/read/netherfiend", label: "Read Netherfiend Free" },
  ];

  const links = navItems.map((link) => {
    if (link.href === "/library" && showBookBank) {
      return { href: link.href, label: t(locale, "nav.yourLibrary") };
    }
    if (link.href === "/search") {
      return { href: link.href, label: t(locale, "nav.search") };
    }
    return { href: link.href, label: navLabel(locale, link.href, link.label) };
  });

  const shellLinks: ShellLink[] = [
    { href: "/", label: navLabel(locale, "/", "Home"), group: "primary" },
    { href: "/search", label: t(locale, "nav.search"), group: "primary" },
    { href: "/library", label: showBookBank ? t(locale, "nav.yourLibrary") : navLabel(locale, "/library", "Library"), group: "primary" },
    ...(showFestivals ? [{ href: "/festivals", label: navLabel(locale, "/festivals", "Live · Events"), group: "secondary" as const }] : []),
    ...(showDirectory ? [{ href: "/directory", label: navLabel(locale, "/directory", "Authors"), group: "secondary" as const }] : []),
    ...(showLinker ? [{ href: "/linker", label: navLabel(locale, "/linker", "Linker"), group: "secondary" as const }] : []),
    { href: "/catalog", label: navLabel(locale, "/catalog", "Bookstore"), group: "tertiary" },
    { href: "/premiere", label: navLabel(locale, "/premiere", "Premiere"), group: "tertiary" },
    { href: "/read/netherfiend", label: "Read Netherfiend Free", group: "tertiary" },
  ];

  return (
    <CartProvider>
    <PenSeparationProvider>
    <PlayerProvider>
    <div className="ls">
      <ListeningMode />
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
      <div className="ls-stage-row">
        <AppSidebar links={shellLinks} houseName={HOUSE_NAME} />
        <main id="content" className="ls-main">
          {children}
        </main>
      </div>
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
              <HouseByline houseName={HOUSE_NAME} houseLine={HOUSE_LINE} brandName={BRAND_NAME} />
            </div>

            <div className="dc-code-seal">
              <span className="seal-top">APPROVED BY THE</span>
              <span className="seal-star">★ ★ ★</span>
              <span className="seal-bot">LOYALTIES COMICS CODE</span>
            </div>
          </div>

          <nav aria-label="House footer" style={{ borderTop: "2px solid #090d16", paddingTop: 18 }}>
            <FooterNav links={links} />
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
      <NowPlayingBar />
      <MobileTabBar links={shellLinks} />
    </div>
    </PlayerProvider>
    </PenSeparationProvider>
    </CartProvider>
  );
}
