"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Home, Library, Menu, Search, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ShellLink } from "./app-sidebar";
import { useHideOtherHouse } from "./pen-separation";

const TABS = ["/", "/search", "/library", "/seats"] as const;

const ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/search": Search,
  "/library": Library,
  "/seats": Ticket,
};

const GROUP_LABEL = {
  listen: "Browse",
  house: "House",
  discover: "Discover",
  desk: "Desk",
} as const;

export function MobileTabBar({ links }: { links: ShellLink[] }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const [open, setOpen] = useState(false);
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;
  const tabs = TABS.map((href) => visible.find((link) => link.href === href)).filter((link): link is ShellLink => Boolean(link));
  const more = visible.filter((link) => !TABS.includes(link.href as (typeof TABS)[number]));
  const groups = (["listen", "house", "discover", "desk"] as const).filter((group) => more.some((link) => link.group === group));

  return (
    <div className="st-tabs">
      {open ? (
        <div className="st-more" role="dialog" aria-label="More">
          {groups.map((group) => (
            <div key={group}>
              <p className="st-side-label">{GROUP_LABEL[group]}</p>
              {more
                .filter((link) => link.group === group)
                .map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                ))}
            </div>
          ))}
        </div>
      ) : null}
      <nav aria-label="Primary">
        {tabs.map((link) => {
          const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
          const Icon = ICONS[link.href] ?? Library;
          return (
            <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
              <Icon aria-hidden="true" className="w-5 h-5" />
              {link.href === "/seats" ? "Seats" : link.label}
            </Link>
          );
        })}
        <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <Menu aria-hidden="true" className="w-5 h-5" />
          More
        </button>
      </nav>
    </div>
  );
}
