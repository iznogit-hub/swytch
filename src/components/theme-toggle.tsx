"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { play } = useSfx();

  const toggleTheme = () => {
    play("click");
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="w-9 h-9 rounded-full backdrop-blur-2xl bg-white/80 dark:bg-[#09090b]/85 border border-black/10 dark:border-white/15 text-slate-700 dark:text-sky-300 hover:bg-sky-400/20 dark:hover:bg-sky-400/20 hover:text-sky-600 dark:hover:text-white hover:border-sky-400/50 shadow-sm dark:shadow-[0_4px_16px_rgba(0,0,0,0.6)] hover:shadow-[0_0_16px_rgba(56,189,248,0.4)] transition-all cursor-pointer"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all text-amber-600 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all text-sky-300 dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}