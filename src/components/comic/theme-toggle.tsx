"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { paintTheme } from "@/components/theme-toggle";

export function ComicThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const active = (resolvedTheme || theme || "dark") as "light" | "dark";
    paintTheme(active);
  }, [resolvedTheme, theme]);

  const activeTheme = (resolvedTheme || theme || "dark") as "light" | "dark";
  const isDark = activeTheme === "dark";

  function toggle() {
    const next = isDark ? "light" : "dark";
    setTheme(next);
    paintTheme(next);
  }

  if (!mounted) {
    return <span className={`st-icon-btn ${className || ""}`} aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`st-icon-btn ${className || ""}`}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to Heaven Light theme" : "Switch to Hell Dark theme"}
      title={isDark ? "Heaven (Celestial Light)" : "Hell (Volcanic Dark)"}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 text-slate-700" />
      )}
    </button>
  );
}
