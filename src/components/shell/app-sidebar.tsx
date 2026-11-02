"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Library, PanelLeft, PanelLeftClose } from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";
import { useHideOtherHouse } from "./pen-separation";
import { GROUP_ICON, GROUP_LABEL, LINK_ICONS, activeGroup, isCurrent, isTopLevel, type NavGroup, type ShellLink } from "./nav-model";
import { useCompactSidebar, useNavOpen } from "./nav-state";

export type { ShellLink };

const COLLAPSIBLE: NavGroup[] = ["house", "discover", "desk"];

export function AppSidebar({ links, houseName }: { links: ShellLink[]; houseName: string }) {
  const path = usePathname() || "/";
  const hideOther = useHideOtherHouse();
  const uid = useId();
  const visible = hideOther
    ? links.filter((link) => !/netherfiend/i.test(link.href) && !/netherfiend/i.test(link.label))
    : links;
  const browse = visible.filter((link) => link.group === "listen");
  const promoted = (["/authors", "/festivals", "/directory", "/linker"] as const)
    .map((href) => visible.find((link) => link.href === href))
    .filter((link): link is ShellLink => Boolean(link));
  const groups = COLLAPSIBLE.filter((group) => visible.some((link) => link.group === group && !isTopLevel(link.href)));
  const active = activeGroup(visible, path);
  const { open, toggle } = useNavOpen(active);
  const { compact, toggleCompact } = useCompactSidebar();
  const [flyout, setFlyout] = useState<NavGroup | null>(null);
  const [pinned, setPinned] = useState(false);
  const pinnedRef = useRef(false);
  const [pos, setPos] = useState({ top: 8, left: 84 });
  const [mounted, setMounted] = useState(false);
  const buttons = useRef<Partial<Record<NavGroup, HTMLButtonElement | null>>>({});
  const closeTimer = useRef<number | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!compact) {
      setFlyout(null);
      setPinnedOpen(false);
    }
  }, [compact]);

  function cancelClose() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function setPinnedOpen(value: boolean) {
    pinnedRef.current = value;
    setPinned(value);
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      if (pinnedRef.current) return;
      setFlyout(null);
    }, 140);
  }

  useLayoutEffect(() => {
    if (!flyout) return;
    const el = buttons.current[flyout];
    if (!el) return;
    function place() {
      const node = buttons.current[flyout!];
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const width = 240;
      setPos({
        top: Math.min(Math.max(8, rect.top), window.innerHeight - 88),
        left: Math.min(rect.right + 8, window.innerWidth - width - 12),
      });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [flyout, compact]);

  useEffect(() => {
    if (!flyout) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setFlyout(null);
        setPinnedOpen(false);
      }
    }
    function onPointer(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (document.getElementById(`${uid}-fly`)?.contains(target)) return;
      const button = flyout ? buttons.current[flyout] : null;
      if (button?.contains(target)) return;
      setFlyout(null);
      setPinnedOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [flyout, uid]);

  function itemsFor(group: NavGroup) {
    return visible.filter((link) => link.group === group && !isTopLevel(link.href));
  }

  function focusFirst(panelId: string) {
    window.requestAnimationFrame(() => {
      const link = document.getElementById(panelId)?.querySelector("a");
      if (link instanceof HTMLElement) link.focus();
    });
  }

  const flyoutLinks = flyout ? itemsFor(flyout) : [];

  return (
    <aside className="st-side" aria-label="Primary">
      <div className="st-side-head">
        <Link href="/" className="st-brand" aria-label={houseName}>
          <Library aria-hidden="true" className="st-brand-mark" />
          <strong>{houseName}</strong>
          <span>Books, letters, and modules</span>
        </Link>
        <button
          type="button"
          className="st-side-compact"
          aria-pressed={compact}
          aria-label={compact ? "Expand the sidebar" : "Compact sidebar"}
          onClick={toggleCompact}
        >
          {compact ? <PanelLeft aria-hidden="true" className="w-4 h-4" /> : <PanelLeftClose aria-hidden="true" className="w-4 h-4" />}
        </button>
      </div>
      {browse.length > 0 ? (
        <nav aria-label={GROUP_LABEL.listen}>
          <p className="st-side-label">{GROUP_LABEL.listen}</p>
          {browse.map((link) => (
            <SideLink key={link.href} link={link} path={path} />
          ))}
        </nav>
      ) : null}
      {promoted.length > 0 ? (
        <nav className="st-side-promoted" aria-label="Features">
          {promoted.map((link) => (
            <SideLink key={link.href} link={link} path={path} />
          ))}
        </nav>
      ) : null}
      {groups.map((group) => {
        const label = GROUP_LABEL[group];
        const Icon = GROUP_ICON[group];
        const inlineOpen = !compact && open[group];
        const flyoutOpen = compact && flyout === group;
        const expanded = inlineOpen || flyoutOpen;
        const panelId = inlineOpen ? `${uid}-${group}` : `${uid}-fly`;
        const current = active === group;
        const rows = itemsFor(group);
        return (
          <div key={group} className="st-side-group">
            <button
              type="button"
              className="st-side-toggle"
              ref={(node) => {
                buttons.current[group] = node;
              }}
              aria-expanded={expanded}
              aria-controls={expanded ? panelId : undefined}
              data-current={current ? "true" : undefined}
              onMouseEnter={() => {
                if (!compact) return;
                cancelClose();
                if (pinned && flyout && flyout !== group) return;
                setFlyout(group);
              }}
              onMouseLeave={() => {
                if (!compact || pinned) return;
                scheduleClose();
              }}
              onClick={() => {
                if (!compact) {
                  toggle(group);
                  return;
                }
                if (flyout === group && pinned) {
                  setFlyout(null);
                  setPinnedOpen(false);
                  return;
                }
                setFlyout(group);
                setPinnedOpen(true);
              }}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                if (compact) {
                  setFlyout(group);
                  setPinnedOpen(true);
                  focusFirst(`${uid}-fly`);
                  return;
                }
                if (!open[group]) toggle(group);
                focusFirst(`${uid}-${group}`);
              }}
            >
              <Icon aria-hidden="true" className="w-4 h-4" />
              <span className="st-side-name">{label}</span>
              <ChevronRight aria-hidden="true" className="st-chevron" />
            </button>
            <div id={`${uid}-${group}`} className="st-disclose" data-open={inlineOpen ? "true" : "false"} inert={!inlineOpen}>
              <div className="st-disclose-clip">
                <nav aria-label={label}>
                  {rows.map((link) => (
                    <SideLink key={link.href} link={link} path={path} />
                  ))}
                </nav>
              </div>
            </div>
          </div>
        );
      })}
      {mounted && flyout
        ? createPortal(
            <div
              id={`${uid}-fly`}
              className="st-flyout"
              role="region"
              aria-label={GROUP_LABEL[flyout]}
              style={{ top: pos.top, left: pos.left }}
              onMouseEnter={cancelClose}
              onMouseLeave={() => {
                if (!pinned) scheduleClose();
              }}
            >
              <p className="st-side-label">{GROUP_LABEL[flyout]}</p>
              <nav aria-label={GROUP_LABEL[flyout]}>
                {flyoutLinks.map((link) => (
                  <SideLink key={link.href} link={link} path={path} />
                ))}
              </nav>
            </div>,
            document.body,
          )
        : null}
    </aside>
  );
}

function SideLink({ link, path }: { link: ShellLink; path: string }) {
  const Icon = LINK_ICONS[link.href] ?? Library;
  const current = isCurrent(link.href, path);
  const { play } = useSfx();
  const isLinker = link.href === "/linker";
  const isSagas = link.href === "/sagas";

  return (
    <Link
      href={link.href}
      aria-current={current ? "page" : undefined}
      title={link.label}
      onClick={() => play("click")}
      onMouseEnter={() => play("hover")}
      className="group relative flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200"
    >
      <span
        className={`relative flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200 ${
          current
            ? "bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-[0_4px_16px_rgba(56,189,248,0.35)] dark:from-sky-300 dark:to-cyan-400 dark:text-black dark:shadow-[0_0_18px_rgba(56,189,248,0.7)]"
            : "bg-slate-900/5 dark:bg-white/5 group-hover:bg-sky-500/15 group-hover:text-sky-600 dark:group-hover:text-sky-300 text-slate-600 dark:text-slate-300"
        }`}
      >
        <Icon aria-hidden="true" className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
        {isLinker && (
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff9b21] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#fff885]"></span>
          </span>
        )}
      </span>
      <span className="st-side-name flex-1 text-sm font-medium tracking-tight text-[#1c2321] dark:text-slate-200 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
        {link.label}
      </span>
      {isSagas && (
        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 border border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300 dark:border-sky-400/40 dark:shadow-[0_0_8px_rgba(56,189,248,0.3)]">
          Cinema
        </span>
      )}
      {isLinker && (
        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 border border-amber-400/30 dark:bg-[#ff9b21]/15 dark:text-[#ff9b21] dark:border-[#ff9b21]/40 dark:shadow-[0_0_8px_rgba(255,155,33,0.35)]">
          Live
        </span>
      )}
    </Link>
  );
}
