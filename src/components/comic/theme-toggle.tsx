"use client";

import { useEffect, useState } from "react";
import { useSfx } from "@/hooks/use-sfx";

const STORAGE_KEY = "ls-comic-theme";

export function ComicThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const { play } = useSfx();

  useEffect(() => {
    // Default to light unless explicitly saved as dark
    let currentTheme: "light" | "dark" = "light";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark") {
        currentTheme = "dark";
      }
    } catch {
      // safe fallback
    }

    setTheme(currentTheme);
    document.documentElement.setAttribute("data-comic-theme", currentTheme);
    setMounted(true);
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-comic-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // safe fallback
    }
    play("click");
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        type="button"
        className={`dc-theme-toggle ${className || ""}`}
        style={{
          fontFamily: "var(--font-comic-title)",
          fontSize: "0.95rem",
          letterSpacing: "0.04em",
          padding: "6px 14px",
          borderRadius: 8,
          border: "2px solid var(--border-ink)",
          backgroundColor: "var(--dc-yellow)",
          color: "var(--ink-primary)",
          boxShadow: "var(--shadow-comic-sm)",
          cursor: "pointer",
        }}
      >
        ☀️ DAY PRINT (LIGHT)
      </button>
    );
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      className={`dc-theme-toggle ${className || ""}`}
      title={isLight ? "Switch to Midnight Gotham Noir Theme" : "Switch to Day Print Light Comic Theme"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-comic-title)",
        fontSize: "0.95rem",
        letterSpacing: "0.04em",
        padding: "6px 14px",
        borderRadius: 8,
        border: "2px solid var(--border-ink)",
        backgroundColor: isLight ? "var(--dc-yellow)" : "#0f172a",
        color: isLight ? "#090d16" : "#facc15",
        boxShadow: "var(--shadow-comic-sm)",
        cursor: "pointer",
        transition: "transform 0.1s ease, background-color 0.15s ease",
      }}
    >
      <span>{isLight ? "☀️ DAY PRINT" : "🌙 GOTHAM NOIR"}</span>
    </button>
  );
}
