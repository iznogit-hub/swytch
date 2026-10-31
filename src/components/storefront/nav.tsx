"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHideOtherHouse } from "@/components/shell/pen-separation";

export const NAV_ICONS: Record<string, string> = {
  "/": "📖",
  "/premiere": "📺",
  "/search": "🔎",
  "/festivals": "🎙️",
  "/directory": "👥",
  "/linker": "⚡",
  "/catalog": "🏛️",
  "/library": "📚",
  "/read/netherfiend": "📜",
  "/seats": "💺",
  "/letters": "✉️",
  "/cart": "🛒",
};

export function StoreNav({ links }: { links: readonly { href: string; label: string }[] }) {
  const pathname = usePathname() || "/";
  const path = pathname === "/tiers" ? "/seats" : pathname;
  const hideOther = useHideOtherHouse();
  const shown = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label) && !/\bizno\b/i.test(link.label))
    : links;
  return (
    <>
      {shown.map((link) => {
        const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
        const icon = NAV_ICONS[link.href];
        return (
          <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
            {icon ? `${icon} ${link.label}` : link.label}
          </Link>
        );
      })}
    </>
  );
}
