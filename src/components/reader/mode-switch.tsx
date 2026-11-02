"use client";

import { useEffect, useState } from "react";
import { BookOpen, Clapperboard, Sparkles } from "lucide-react";
import { useSfx } from "@/hooks/use-sfx";

export type ReaderMode = "comic" | "book";

interface ReaderModeSwitchProps {
  mode: ReaderMode;
  onChange: (next: ReaderMode) => void;
  className?: string;
}

export function ReaderModeSwitch({ mode, onChange, className = "" }: ReaderModeSwitchProps) {
  const { play } = useSfx();

  function selectMode(target: ReaderMode) {
    if (target === mode) return;
    play("click");
    onChange(target);
    if (typeof window !== "undefined") {
      localStorage.setItem("ls_reader_mode", target);
      const url = new URL(window.location.href);
      url.searchParams.set("mode", target);
      window.history.replaceState({}, "", url.toString());
    }
  }

  return (
    <div
      role="group"
      aria-label="Reader experience mode"
      className={`relative inline-flex items-center p-1.5 rounded-full apple-glass bg-[var(--color-bg-card)]/90 border border-[var(--color-border-glass)] shadow-[var(--card-shadow)] ${className}`}
    >
      {/* Comic Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "comic"}
        onClick={() => selectMode("comic")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
          mode === "comic"
            ? "text-sky-950 dark:text-black font-black"
            : "text-muted-foreground hover:text-sky-600 dark:hover:text-[#ffea79]"
        }`}
      >
        <Clapperboard className="w-3.5 h-3.5" />
        <span>Cinema Comic</span>
        {mode === "comic" && (
          <span className="flex h-1.5 w-1.5 rounded-full bg-white dark:bg-black animate-pulse" />
        )}
      </button>

      {/* Book Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "book"}
        onClick={() => selectMode("book")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
          mode === "book"
            ? "text-amber-950 dark:text-white font-black"
            : "text-muted-foreground hover:text-amber-600 dark:hover:text-[#ff9b21]"
        }`}
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span>Clean Book</span>
        {mode === "book" && (
          <span className="flex h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        )}
      </button>

      {/* Sliding Active Pill Indicator */}
      <div
        className={`absolute top-1.5 bottom-1.5 rounded-full transition-all duration-300 ease-out pointer-events-none ${
          mode === "comic"
            ? "left-1.5 w-[calc(50%-6px)] bg-gradient-to-r from-sky-400 to-cyan-500 dark:from-[#ff6a00] dark:via-[#ff9b21] dark:to-[#ffea79] border border-sky-300/60 dark:border-[#ffea79]/80 shadow-[0_4px_20px_rgba(56,189,248,0.5),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[0_4px_24px_rgba(255,106,0,0.65),inset_0_1px_0_rgba(255,248,133,0.6)]"
            : "left-[calc(50%+3px)] w-[calc(50%-6px)] bg-gradient-to-r from-amber-400 to-amber-600 dark:from-[#ff6a00] dark:to-[#cc2f0e] border border-amber-300/60 dark:border-[#ff9b21]/70 shadow-[0_4px_20px_rgba(217,119,6,0.4),inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[0_4px_20px_rgba(255,106,0,0.5),inset_0_1px_0_rgba(255,248,133,0.4)]"
        }`}
      />
    </div>
  );
}

/** Hook to read and listen to the saved reader mode preference */
export function useReaderMode(defaultMode: ReaderMode = "comic"): [ReaderMode, (mode: ReaderMode) => void] {
  const [mode, setMode] = useState<ReaderMode>(defaultMode);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const paramMode = params.get("mode");
    if (paramMode === "comic" || paramMode === "book") {
      setMode(paramMode);
      return;
    }
    const saved = localStorage.getItem("ls_reader_mode");
    if (saved === "comic" || saved === "book") {
      setMode(saved);
    }
  }, []);

  return [mode, setMode];
}
