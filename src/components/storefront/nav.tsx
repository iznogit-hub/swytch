"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ICONS: Record<string, string> = {
  "/": "📖",
  "/premiere": "📺",
  "/festivals": "🗺️",
  "/directory": "👥",
  "/linker": "⚡",
  "/catalog": "🏛️",
  "/library": "📚",
  "/read/netherfiend": "📜",
};

export function StoreNav({ links }: { links: readonly { href: string; label: string }[] }) {
  const pathname = usePathname() || "/";
  const path = pathname === "/tiers" ? "/seats" : pathname;
  return (
    <>
      {links.map((link) => {
        const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
        const icon = ICONS[link.href];
        return (
          <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
            {icon ? `${icon} ${link.label}` : link.label}
          </Link>
        );
      })}
    </>
  );
}
