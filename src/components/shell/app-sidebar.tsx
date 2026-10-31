"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  Clapperboard,
  Home,
  Images,
  Library,
  Mail,
  ScrollText,
  Search,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useHideOtherHouse } from "./pen-separation";

export interface ShellLink {
  href: string;
  label: string;
  group: "listen" | "house" | "discover" | "desk";
}

const GROUP_LABEL: Record<ShellLink["group"], string> = {
  listen: "Browse",
  house: "House",
  discover: "Discover",
  desk: "Desk",
};

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/search": Search,
  "/library": Library,
  "/story": Home,
  "/sagas": ScrollText,
  "/netherfiend": BookOpen,
  "/seats": Ticket,
  "/letters": Mail,
  "/gallery": Images,
  "/directory": Users,
  "/festivals": CalendarDays,
  "/linker": Sparkles,
  "/premiere": Clapperboard,
  "/catalog": Library,
};

export function AppSidebar({ links, houseName }: { links: ShellLink[]; houseName: string }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;
  const groups = (["listen", "house", "discover", "desk"] as const).filter((group) => visible.some((link) => link.group === group));

  return (
    <aside className="st-side" aria-label="Primary">
      <Link href="/" className="st-brand">
        <strong>{houseName}</strong>
        <span>Books, letters, and seats</span>
      </Link>
      {groups.map((group) => (
        <div key={group}>
          <p className="st-side-label">{GROUP_LABEL[group]}</p>
          <nav aria-label={GROUP_LABEL[group]}>
            {visible
              .filter((link) => link.group === group)
              .map((link) => {
                const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
                const Icon = ICONS[link.href] ?? Library;
                return (
                  <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
                    <Icon aria-hidden="true" className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
          </nav>
        </div>
      ))}
    </aside>
  );
}
