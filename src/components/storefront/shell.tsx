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
import { DESKS } from "@/components/studio/desk-catalog";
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

const DESK_LABELS: Record<string, string> = {
  "/dashboard": "Overview",
  "/facebook": "Pages",
  "/instagram": "Instagram",
  "/whatsapp": "WhatsApp",
  "/mailerlite": "Letter desk",
  "/growth": "Growth",
  "/bookclicker": "Book desk",
  "/analytics": "Analytics",
  "/outreach": "Outreach",
  "/playbooks": "Playbooks",
  "/pr-distribution": "Press",
  "/telegram": "Reader hall",
  "/ugc": "Reader posts",
  "/team": "Team",
  "/clients": "Clients",
  "/events": "Events",
  "/system": "System",
  "/onboarding": "Onboarding",
  "/advisor": "Advisor",
  "/overseer": "Overseer",
  "/leads": "Leads",
  "/explorer": "Explorer",
  "/publishing": "Publishing",
  "/telemetry": "Telemetry",
  "/pseo": "Page desk",
};

function deskLabel(href: string): string {
  return DESK_LABELS[href] ?? href.replace(/^\//, "");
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
    { href: "/premiere", label: "Premiere", group: "discover" },
    { href: "/catalog", label: navLabel(locale, "/catalog", "Catalog"), group: "discover" },
    { href: "/books", label: "Books", group: "discover" },
    { href: "/read", label: "Read", group: "discover" },
    { href: "/authors", label: "Authors", group: "discover" },
    { href: "/services", label: "Services", group: "desk" },
    { href: "/modules", label: "Modules", group: "desk" },
    { href: "/netherfiend/how-it-works", label: "How it works", group: "desk" },
    { href: "/netherfiend/welcome", label: "Welcome", group: "desk" },
    { href: "/netherfiend/halloween", label: "Seat ledger", group: "desk" },
    { href: "/netherfiend/faq", label: "Questions", group: "desk" },
    { href: "/netherfiend/authors/apply", label: "Apply", group: "desk" },
    { href: "/arc", label: "Advance readers", group: "desk" },
    ...Object.keys(DESKS)
      .filter((href) => !href.includes("[") && href.split("/").filter(Boolean).length === 1)
      .map((href) => ({ href, label: deskLabel(href), group: "desk" as const })),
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
                <header className="st-top">
                  <Link href="/" className="st-brand st-brand-mobile">
                    <strong>{HOUSE_NAME}</strong>
                  </Link>
                  <Suspense fallback={<div className="st-search" />}>
                    <ShellSearch />
                  </Suspense>
                  <ComicThemeToggle />
                  <LanguageSwitcher locale={locale} />
                  <AccountMenu />
                  <CartLink />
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
