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
      className={`relative inline-flex items-center p-1.5 rounded-full bg-slate-900/80 border border-sky-500/30 backdrop-blur-xl shadow-[0_4px_24px_rgba(2,132,199,0.25)] ${className}`}
    >
      {/* Comic Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "comic"}
        onClick={() => selectMode("comic")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
          mode === "comic"
            ? "text-white shadow-[0_0_16px_rgba(56,189,248,0.5)]"
            : "text-slate-400 hover:text-sky-300"
        }`}
      >
        <Clapperboard className="w-3.5 h-3.5" />
        <span>Cinema Comic</span>
        {mode === "comic" && (
          <span className="flex h-1.5 w-1.5 rounded-full bg-sky-300 animate-pulse" />
        )}
      </button>

      {/* Book Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "book"}
        onClick={() => selectMode("book")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
          mode === "book"
            ? "text-white shadow-[0_0_16px_rgba(56,189,248,0.5)]"
            : "text-slate-400 hover:text-sky-300"
        }`}
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span>Clean Book</span>
        {mode === "book" && (
          <span className="flex h-1.5 w-1.5 rounded-full bg-sky-300 animate-pulse" />
        )}
      </button>

      {/* Sliding Active Pill Indicator */}
      <div
        className={`absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300 ease-out border border-sky-300/40 pointer-events-none ${
          mode === "comic"
            ? "left-1.5 w-[calc(50%-6px)]"
            : "left-[calc(50%+3px)] w-[calc(50%-6px)]"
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
