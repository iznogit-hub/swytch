"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";

export function paintTheme(theme: "light" | "dark") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-comic-theme", theme);
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
    localStorage.setItem("ls-theme", theme);
    localStorage.setItem("ls-comic-theme", theme);
  } catch {
    /* private browsing */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#080504" : "#fbf9f4");
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { play } = useSfx();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const active = (resolvedTheme || theme || "dark") as "light" | "dark";
    paintTheme(active);
  }, [resolvedTheme, theme]);

  const current = (resolvedTheme || theme || "dark") as "light" | "dark";
  const isDark = current === "dark";

  const toggleTheme = () => {
    play("click");
    const next = isDark ? "light" : "dark";
    setTheme(next);
    paintTheme(next);
  };

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className={`w-9 h-9 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-[#120c0a]/85 border border-black/10 dark:border-white/15 ${className || ""}`}
      >
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Heaven Light Mode" : "Switch to Hell Dark Mode"}
      title={isDark ? "Switch to Heaven (Light Mode)" : "Switch to Hell (Dark Mode)"}
      className={`w-9 h-9 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-[#120c0a]/85 border border-black/10 dark:border-white/15 text-slate-700 dark:text-amber-400 hover:bg-amber-500/15 dark:hover:bg-amber-500/20 hover:text-amber-600 dark:hover:text-[#ff9b21] hover:border-amber-500/50 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.6)] hover:shadow-[0_0_16px_rgba(255,106,0,0.4)] transition-all cursor-pointer ${className || ""}`}
    >
      <Sun className="h-[1.15rem] w-[1.15rem] rotate-0 scale-100 transition-all text-amber-600 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.15rem] w-[1.15rem] rotate-90 scale-0 transition-all text-[#ff9b21] dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
