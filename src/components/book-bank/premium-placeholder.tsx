"use client";

import React from "react";
import { Sparkles, Mic, Palette } from "lucide-react";

export function PremiumPlaceholder() {
  return (
    <div className="my-10 p-6 rounded-2xl border-2 border-dashed border-[var(--cb-line)] bg-[var(--cb-panel)]/60 text-center select-none">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono font-bold uppercase tracking-widest text-[var(--cb-ink-soft)] mb-3">
        <Sparkles className="w-3.5 h-3.5 text-[var(--cb-gold)]" />
        In The Vault · Future Additions
      </div>

      <h4
        className="text-lg font-bold text-[var(--cb-ink)] mb-1"
        style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
      >
        Pinky Covers & AI Narration — Coming Later
      </h4>

      <p className="text-xs text-[var(--cb-ink-soft)] max-w-lg mx-auto leading-relaxed mb-4">
        Custom variant comic covers, illustrated character plates, and AI voice narration models are in development.
        All reading and LibriVox listening on the Book Bank desk remain 100% free with zero paywalls.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[var(--cb-ink-soft)]">
        <span className="flex items-center gap-1">
          <Palette className="w-3.5 h-3.5 text-[var(--cb-gold)]" /> Variant Comic Covers
        </span>
        <span>·</span>
        <span className="flex items-center gap-1">
          <Mic className="w-3.5 h-3.5 text-[var(--cb-crimson)]" /> Synthetic Voice Cast
        </span>
        <span>·</span>
        <span className="font-bold text-[var(--cb-ink)]">Free Public Domain Always</span>
      </div>
    </div>
  );
}
