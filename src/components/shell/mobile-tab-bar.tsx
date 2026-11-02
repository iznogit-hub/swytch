"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { ChevronRight, Clapperboard, Home, Library, Link2, Menu, Search, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ShellLink } from "./nav-model";
import { GROUP_ICON, GROUP_LABEL, LINK_ICONS, activeGroup, isCurrent, isTopLevel, type NavGroup } from "./nav-model";
import { useNavOpen } from "./nav-state";
import { useHideOtherHouse } from "./pen-separation";
import { useSfx } from "@/hooks/use-sfx";

const TABS = ["/", "/sagas", "/linker", "/library"] as const;
const PROMOTED = ["/modules", "/search", "/authors", "/festivals", "/directory"] as const;

const TAB_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/sagas": Clapperboard,
  "/linker": Link2,
  "/library": Library,
};

export function MobileTabBar({ links }: { links: ShellLink[] }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const uid = useId();
  const { play } = useSfx();
  const [sheet, setSheet] = useState(false);
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;
  const tabs = TABS.map((href) => visible.find((link) => link.href === href)).filter((link): link is ShellLink => Boolean(link));
  const more = visible.filter((link) => !TABS.includes(link.href as (typeof TABS)[number]));
  const promoted = PROMOTED.map((href) => more.find((link) => link.href === href)).filter((link): link is ShellLink => Boolean(link));
  const rest = more.filter((link) => !isTopLevel(link.href));
  const groups = (["house", "discover", "desk"] as const).filter((group) => rest.some((link) => link.group === group));
  const active = activeGroup(visible, path);
  const { open, toggle } = useNavOpen(active);

  return (
    <div className="st-tabs">
      {sheet ? (
        <div className="st-more" role="dialog" aria-label="More">
          {promoted.map((link) => (
            <MoreLink key={link.href} link={link} path={path} onNavigate={() => setSheet(false)} />
          ))}
          {groups.map((group) => (
            <MoreGroup
              key={group}
              group={group}
              uid={uid}
              open={open[group]}
              current={active === group}
              links={rest.filter((link) => link.group === group)}
              path={path}
              onToggle={() => toggle(group)}
              onNavigate={() => setSheet(false)}
            />
          ))}
        </div>
      ) : null}
      <nav aria-label="Primary">
        {tabs.map((link) => {
          const current = isCurrent(link.href, path);
          const Icon = TAB_ICONS[link.href] ?? Library;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current ? "page" : undefined}
              onClick={() => play("click")}
              className="relative flex flex-col items-center justify-center"
            >
              <Icon aria-hidden="true" className="w-5 h-5 transition-transform active:scale-90" />
              <span className="text-[11px] font-medium tracking-tight mt-0.5">
                {link.href === "/sagas" ? "Cinema" : link.href === "/linker" ? "Linker" : link.label}
              </span>
              {current && (
                <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(217,119,6,0.6)] dark:bg-[#ff9b21] dark:shadow-[0_0_10px_rgba(255,106,0,0.8)]"></span>
              )}
            </Link>
          );
        })}
        <button
          type="button"
          aria-expanded={sheet}
          onClick={() => {
            play("click");
            setSheet((value) => !value);
          }}
          className="flex flex-col items-center justify-center"
        >
          <Menu aria-hidden="true" className="w-5 h-5 transition-transform active:scale-90" />
          <span className="text-[11px] font-medium tracking-tight mt-0.5">More</span>
        </button>
      </nav>
    </div>
  );
}

function MoreLink({ link, path, onNavigate }: { link: ShellLink; path: string; onNavigate: () => void }) {
  const Icon = LINK_ICONS[link.href] ?? Library;
  return (
    <Link href={link.href} aria-current={isCurrent(link.href, path) ? "page" : undefined} onClick={onNavigate}>
      <Icon aria-hidden="true" className="w-4 h-4" />
      <span>{link.label}</span>
    </Link>
  );
}

function MoreGroup({
  group,
  uid,
  open,
  current,
  links,
  path,
  onToggle,
  onNavigate,
}: {
  group: NavGroup;
  uid: string;
  open: boolean;
  current: boolean;
  links: ShellLink[];
  path: string;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const label = GROUP_LABEL[group];
  const Icon = GROUP_ICON[group];
  const panelId = `${uid}-more-${group}`;
  return (
    <div className="st-side-group">
      <button
        type="button"
        className="st-side-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        data-current={current ? "true" : undefined}
        onClick={onToggle}
      >
        <Icon aria-hidden="true" className="w-4 h-4" />
        <span className="st-side-name">{label}</span>
        <ChevronRight aria-hidden="true" className="st-chevron" />
      </button>
      <div id={panelId} className="st-disclose" data-open={open ? "true" : "false"} inert={!open}>
        <div className="st-disclose-clip">
          <nav aria-label={label}>
            {links.map((link) => (
              <MoreLink key={link.href} link={link} path={path} onNavigate={onNavigate} />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
