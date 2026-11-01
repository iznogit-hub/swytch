import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { BRAND_NAME, HOUSE_EMAIL, HOUSE_LINE, HOUSE_NAME, POSTAL_ADDRESS } from "@/config/storefront";
import { navLabel, t, type Locale } from "@/lib/i18n";
import { CartLink, CartProvider } from "./cart";
import { LanguageSwitcher } from "./language-switcher";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";
import { PlayerProvider } from "@/components/player/player-provider";
import { NowPlayingBar } from "@/components/player/now-playing-bar";
import { AppSidebar, type ShellLink } from "@/components/shell/app-sidebar";
import { MobileTabBar } from "@/components/shell/mobile-tab-bar";
import { HouseByline, PenSeparationProvider } from "@/components/shell/pen-separation";
import { AccountMenu } from "@/components/studio/account-menu";
import { ShellSearch } from "@/components/studio/shell-search";
import { directoryEnabled, festivalsEnabled, linkerEnabled } from "@/lib/flags";

export function Frame({
  children,
  className = "",
  id,
  style,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <div id={id} style={style} className={`st-card ${className}`}>
      {children}
    </div>
  );
}

export function Rule() {
  return null;
}

export function StorefrontShell({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const showFestivals = festivalsEnabled();
  const showDirectory = directoryEnabled();
  const showLinker = linkerEnabled();

  const shellLinks: ShellLink[] = [
    { href: "/", label: "Home", group: "listen" },
    { href: "/search", label: t(locale, "nav.search"), group: "listen" },
    { href: "/library", label: navLabel(locale, "/library", "Library"), group: "listen" },
    { href: "/story", label: "House", group: "house" },
    { href: "/sagas", label: navLabel(locale, "/sagas", "Sagas"), group: "house" },
    { href: "/netherfiend", label: navLabel(locale, "/netherfiend", "Netherfiend"), group: "house" },
    { href: "/seats", label: navLabel(locale, "/seats", "Seats"), group: "house" },
    { href: "/letters", label: navLabel(locale, "/letters", "Letters"), group: "house" },
    { href: "/gallery", label: "Gallery", group: "house" },
    ...(showDirectory ? [{ href: "/directory", label: navLabel(locale, "/directory", "Directory"), group: "discover" as const }] : []),
    ...(showFestivals ? [{ href: "/festivals", label: "Festivals", group: "discover" as const }] : []),
    ...(showLinker ? [{ href: "/linker", label: navLabel(locale, "/linker", "Linker"), group: "discover" as const }] : []),
    { href: "/authors", label: "Authors", group: "discover" },
    { href: "/read", label: "Read", group: "discover" },
    { href: "/services", label: "Services", group: "desk" },
    { href: "/modules", label: "Modules", group: "desk" },
    { href: "/netherfiend/how-it-works", label: "How it works", group: "desk" },
    { href: "/netherfiend/welcome", label: "Welcome", group: "desk" },
    { href: "/netherfiend/faq", label: "Questions", group: "desk" },
    { href: "/netherfiend/authors/apply", label: "Apply", group: "desk" },
  ];

  return (
    <CartProvider>
      <PenSeparationProvider>
        <PlayerProvider>
          <div className="app ls">
            <a className="st-skip" href="#content">
              Skip to content
            </a>
            <div className="app-row">
              <AppSidebar links={shellLinks} houseName={HOUSE_NAME} />
              <div className="app-column">
                <header className="st-top flex items-center justify-between gap-3 px-4 md:px-6 py-3 sticky top-0 z-40 bg-slate-950/70 backdrop-blur-2xl border-b border-sky-500/20 shadow-sm">
                  <Link href="/" className="st-brand st-brand-mobile flex items-center gap-2 text-white font-black tracking-tight text-base hover:opacity-90 transition-opacity">
                    <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                    <strong>{HOUSE_NAME}</strong>
                  </Link>
                  <div className="flex-1 max-w-lg min-w-0">
                    <Suspense fallback={<div className="st-search" />}>
                      <ShellSearch />
                    </Suspense>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ComicThemeToggle />
                    <LanguageSwitcher locale={locale} />
                    <AccountMenu />
                    <CartLink />
                  </div>
                </header>
                <main id="content" className="app-main">
                  {children}
                </main>
                <footer className="st-foot">
                  <HouseByline houseName={HOUSE_NAME} houseLine={HOUSE_LINE} brandName={BRAND_NAME} />
                  <nav aria-label="Legal">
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
                </footer>
              </div>
            </div>
            <NowPlayingBar />
            <MobileTabBar links={shellLinks} />
          </div>
        </PlayerProvider>
      </PenSeparationProvider>
    </CartProvider>
  );
}
