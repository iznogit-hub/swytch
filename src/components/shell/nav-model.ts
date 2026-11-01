import {
  BookMarked,
  BookOpen,
  Boxes,
  Briefcase,
  CalendarDays,
  CircleHelp,
  Clapperboard,
  Compass,
  FilePen,
  HandHeart,
  House,
  Images,
  Library,
  Link2,
  ListChecks,
  Mail,
  PenLine,
  ScrollText,
  Search,
  Sparkles,
  Ticket,
  Users,
  Wrench,
  Home,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ShellLink {
  href: string;
  label: string;
  group: "listen" | "house" | "discover" | "desk";
}

export type NavGroup = "house" | "discover" | "desk";

export const TOP_LEVEL_HREFS = ["/authors", "/festivals", "/directory", "/linker"] as const;

export const GROUP_LABEL: Record<ShellLink["group"], string> = {
  listen: "Browse",
  house: "House",
  discover: "Discover",
  desk: "Desk",
};

export const GROUP_ICON: Record<NavGroup, LucideIcon> = {
  house: House,
  discover: Compass,
  desk: Briefcase,
};

export const LINK_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/search": Search,
  "/library": Library,
  "/story": House,
  "/sagas": Clapperboard,
  "/netherfiend": BookOpen,
  "/seats": Ticket,
  "/letters": Mail,
  "/gallery": Images,
  "/directory": Users,
  "/festivals": CalendarDays,
  "/linker": Link2,
  "/authors": PenLine,
  "/read": BookMarked,
  "/services": Wrench,
  "/modules": Boxes,
  "/netherfiend/how-it-works": ListChecks,
  "/netherfiend/welcome": HandHeart,
  "/netherfiend/faq": CircleHelp,
  "/netherfiend/authors/apply": FilePen,
};

export function isTopLevel(href: string): boolean {
  return (TOP_LEVEL_HREFS as readonly string[]).includes(href);
}

export function isCurrent(href: string, path: string): boolean {
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}

export function activeGroup(links: ShellLink[], path: string): NavGroup | null {
  let best: { group: NavGroup; length: number } | null = null;
  for (const link of links) {
    if (link.group === "listen" || isTopLevel(link.href)) continue;
    if (!isCurrent(link.href, path)) continue;
    if (!best || link.href.length > best.length) best = { group: link.group, length: link.href.length };
  }
  return best?.group ?? null;
}
