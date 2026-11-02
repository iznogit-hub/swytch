"use client";

import React from "react";
import { Sparkles, Mic, Palette } from "lucide-react";

export function PremiumPlaceholder() {
  return (
    <div className="my-10 p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl text-center select-none shadow-sm">
      <div className="cyber-chip mb-3 inline-block">
        // IN THE VAULT · FUTURE ADDITIONS
      </div>

      <h3
        className="text-lg font-bold text-[var(--color-text)] mb-1.5"
        style={{ fontFamily: "var(--font-display, var(--st-font))" }}
      >
        Pinky covers and house narration — later
      </h3>

      <p className="text-xs text-[var(--st-muted)] max-w-lg mx-auto leading-relaxed mb-4">
        Variant covers, character plates, and house narration are still on the bench.
        All reading and LibriVox listening on the Book Bank desk remain 100% free with zero paywalls.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[var(--st-muted)]">
        <span className="flex items-center gap-1">
          <Palette className="w-3.5 h-3.5 text-sky-400" /> Variant covers
        </span>
        <span>·</span>
        <span className="flex items-center gap-1">
          <Mic className="w-3.5 h-3.5 text-sky-400" /> Synthetic Voice Cast
        </span>
        <span>·</span>
        <span className="font-bold text-[var(--color-text)]">Free Public Domain Always</span>
      </div>
    </div>
  );
}
