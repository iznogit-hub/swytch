"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ICONS } from "@/components/storefront/nav";
import { isListeningPath } from "./listening-paths";
import { useHideOtherHouse } from "./pen-separation";

export interface ShellLink {
  href: string;
  label: string;
  group: "primary" | "secondary" | "tertiary";
}

const GROUP_LABEL: Record<ShellLink["group"], string> = {
  primary: "Listen",
  secondary: "Live & authors",
  tertiary: "House",
};

export function AppSidebar({ links, houseName }: { links: ShellLink[]; houseName: string }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  if (!isListeningPath(path)) return null;

  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;

  const groups = (["primary", "secondary", "tertiary"] as const).filter((group) => visible.some((link) => link.group === group));

  return (
    <aside className="ls-sidebar" aria-label="Library">
      <p className="ls-sidebar-mark">{houseName}</p>
      {groups.map((group) => (
        <div key={group} className="ls-sidebar-group">
          <p>{GROUP_LABEL[group]}</p>
          <nav>
            {visible
              .filter((link) => link.group === group)
              .map((link) => {
                const current = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
                return (
                  <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
                    <span aria-hidden="true">{NAV_ICONS[link.href] ?? "•"}</span>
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
