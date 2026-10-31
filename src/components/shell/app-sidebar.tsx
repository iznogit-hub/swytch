"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarDays, Home, Library, Mail, Search, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useHideOtherHouse } from "./pen-separation";

export interface ShellLink {
  href: string;
  label: string;
  group: "primary" | "secondary" | "tertiary";
}

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/search": Search,
  "/library": Library,
  "/directory": BookOpen,
  "/festivals": CalendarDays,
  "/letters": Mail,
  "/seats": Ticket,
};

export function AppSidebar({ links, houseName }: { links: ShellLink[]; houseName: string }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;

  return (
    <aside className="st-side" aria-label="Primary">
      <Link href="/" className="st-brand">
        <strong>{houseName}</strong>
        <span>Books, letters, and seats</span>
      </Link>
      <nav>
        {visible.map((link) => {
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
    </aside>
  );
}
