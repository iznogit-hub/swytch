"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ICONS } from "@/components/storefront/nav";
import type { ShellLink } from "./app-sidebar";
import { isListeningPath } from "./listening-paths";
import { useHideOtherHouse } from "./pen-separation";

export function MobileTabBar({ links }: { links: ShellLink[] }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const [moreOpen, setMoreOpen] = useState(false);
  if (!isListeningPath(path)) return null;

  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;
  const primary = visible.filter((link) => link.group === "primary" || link.href === "/festivals");
  const more = visible.filter((link) => !primary.some((item) => item.href === link.href));

  return (
    <div className="ls-tabs">
      {moreOpen ? (
        <div className="ls-tabs-more">
          {more.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMoreOpen(false)}>
              {NAV_ICONS[link.href] ? `${NAV_ICONS[link.href]} ` : ""}
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
      <nav aria-label="Sections">
        {primary.map((link) => {
          const current = path === link.href || path.startsWith(`${link.href}/`);
          return (
            <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
              <span aria-hidden="true">{NAV_ICONS[link.href] ?? "•"}</span>
              {link.href === "/library" ? "Library" : link.href === "/festivals" ? "Live" : link.label}
            </Link>
          );
        })}
        {more.length > 0 ? (
          <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)}>
            <span aria-hidden="true">✦</span>
            More
          </button>
        ) : null}
      </nav>
    </div>
  );
}
