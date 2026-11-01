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
      className={`relative inline-flex items-center p-1.5 rounded-full bg-black/90 border border-[#00f0ff]/35 backdrop-blur-xl shadow-[0_0_25px_rgba(0,240,255,0.25)] ${className}`}
    >
      {/* Comic Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "comic"}
        onClick={() => selectMode("comic")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
          mode === "comic"
            ? "text-black"
            : "text-slate-400 hover:text-[#00f0ff]"
        }`}
      >
        <Clapperboard className="w-3.5 h-3.5" />
        <span>Cinema Comic</span>
        {mode === "comic" && (
          <span className="flex h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        )}
      </button>

      {/* Book Mode Button */}
      <button
        type="button"
        role="radio"
        aria-checked={mode === "book"}
        onClick={() => selectMode("book")}
        onMouseEnter={() => play("hover")}
        className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
          mode === "book"
            ? "text-black"
            : "text-slate-400 hover:text-[#ffaa44]"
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
            ? "left-1.5 w-[calc(50%-6px)] bg-gradient-to-r from-[#00f0ff] to-[#0284c7] border border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.8)]"
            : "left-[calc(50%+3px)] w-[calc(50%-6px)] bg-gradient-to-r from-[#ffaa00] to-[#ff5500] border border-[#ff8800] shadow-[0_0_20px_rgba(255,136,0,0.8)]"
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
