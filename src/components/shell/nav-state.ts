"use client";

import { useEffect, useState } from "react";
import type { NavGroup } from "./nav-model";

const OPEN_KEY = "ls-nav-open";
const COMPACT_KEY = "ls-sidebar-compact";

const CLOSED: Record<NavGroup, boolean> = { house: false, discover: false, desk: false };

function readOpen(): Record<NavGroup, boolean> {
  try {
    const raw = localStorage.getItem(OPEN_KEY);
    if (!raw) return { ...CLOSED };
    const parsed = JSON.parse(raw) as Partial<Record<NavGroup, boolean>>;
    return {
      house: Boolean(parsed.house),
      discover: Boolean(parsed.discover),
      desk: Boolean(parsed.desk),
    };
  } catch {
    return { ...CLOSED };
  }
}

function writeOpen(value: Record<NavGroup, boolean>) {
  try {
    localStorage.setItem(OPEN_KEY, JSON.stringify(value));
  } catch {
    /* private browsing */
  }
}

export function useNavOpen(active: NavGroup | null) {
  const [open, setOpen] = useState<Record<NavGroup, boolean>>(CLOSED);

  useEffect(() => {
    const stored = readOpen();
    if (active) stored[active] = true;
    setOpen(stored);
    writeOpen(stored);
  }, [active]);

  function toggle(group: NavGroup) {
    setOpen((prev) => {
      const next = { ...prev, [group]: !prev[group] };
      writeOpen(next);
      return next;
    });
  }

  return { open, toggle };
}

export function useCompactSidebar() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    try {
      setCompact(localStorage.getItem(COMPACT_KEY) === "1");
    } catch {
      setCompact(false);
    }
  }, []);

  useEffect(() => {
    const app = document.querySelector(".app");
    app?.classList.toggle("st-compact", compact);
    return () => app?.classList.remove("st-compact");
  }, [compact]);

  function toggleCompact() {
    setCompact((value) => {
      const next = !value;
      try {
        localStorage.setItem(COMPACT_KEY, next ? "1" : "0");
      } catch {
        /* private browsing */
      }
      return next;
    });
  }

  return { compact, toggleCompact };
}
