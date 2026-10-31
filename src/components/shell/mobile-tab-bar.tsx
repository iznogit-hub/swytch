"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarDays, Home, Library, Mail, Search, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ShellLink } from "./app-sidebar";
import { useHideOtherHouse } from "./pen-separation";

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/search": Search,
  "/library": Library,
  "/directory": BookOpen,
  "/festivals": CalendarDays,
  "/letters": Mail,
  "/seats": Ticket,
};

const SHORT: Record<string, string> = {
  "/": "Home",
  "/search": "Search",
  "/library": "Library",
  "/directory": "Directory",
  "/festivals": "Festivals",
  "/letters": "Letters",
  "/seats": "Seats",
};

export function MobileTabBar({ links }: { links: ShellLink[] }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;

  return (
    <div className="st-tabs">
      <nav aria-label="Primary">
        {visible.map((link) => {
          const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
          const Icon = ICONS[link.href] ?? Library;
          return (
            <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
              <Icon aria-hidden="true" className="w-5 h-5" />
              {SHORT[link.href] ?? link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
