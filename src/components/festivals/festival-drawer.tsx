"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ExternalLink, MapPin, Calendar, Globe2, Tag, ShieldCheck, Film } from "lucide-react";
import type { Festival } from "@/lib/festivals/load";

interface FestivalDrawerProps {
  festival: Festival | null;
  onClose: () => void;
}

export function FestivalDrawer({ festival, onClose }: FestivalDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!festival) return null;

  // Determine Daily Premiere night tie-in
  const lowerGenres = festival.genres.map((g) => g.toLowerCase());
  let premiereTieIn: { night: string; day: string; color: string } | null = null;
  if (lowerGenres.some((g) => g.includes("thriller"))) {
    premiereTieIn = { night: "Monday Thrillers", day: "Mon", color: "var(--cb-crimson)" };
  } else if (lowerGenres.some((g) => g.includes("dark fantasy"))) {
    premiereTieIn = { night: "Tuesday Dark Fantasy", day: "Tue", color: "#8a6424" };
  } else if (lowerGenres.some((g) => g.includes("horror"))) {
    premiereTieIn = { night: "Thursday Horror", day: "Thu", color: "#9d1c2f" };
  } else if (lowerGenres.some((g) => g.includes("general lit") || g.includes("trade"))) {
    premiereTieIn = { night: "Sunday Story Circle", day: "Sun", color: "#2563eb" };
  }

  const tierColors: Record<string, { bg: string; text: string; border: string }> = {
    T1: { bg: "rgba(157, 28, 47, 0.12)", text: "var(--cb-crimson)", border: "var(--cb-crimson)" },
    T2: { bg: "rgba(138, 100, 36, 0.15)", text: "var(--cb-gold)", border: "var(--cb-gold)" },
    T3: { bg: "rgba(124, 58, 237, 0.12)", text: "#7c3aed", border: "#7c3aed" },
    T4: { bg: "rgba(75, 85, 99, 0.15)", text: "#4b5563", border: "#4b5563" },
  };

  const currentTierStyle = tierColors[festival.tier] || tierColors.T1;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="festival-drawer-title"
    >
      <div
        ref={drawerRef}
        className="relative w-full max-w-lg h-full overflow-y-auto bg-[var(--cb-paper)] text-[var(--cb-ink)] border-l-4 border-[var(--cb-line)] shadow-2xl p-6 flex flex-col justify-between"
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b-2 border-[var(--cb-line)]">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider rounded border"
                  style={{
                    backgroundColor: currentTierStyle.bg,
                    color: currentTierStyle.text,
                    borderColor: currentTierStyle.border,
                  }}
                >
                  {festival.tier_label}
                </span>
                <span className="text-xs font-mono text-[var(--cb-ink-soft)] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {festival.country}
                </span>
              </div>
              <h2
                id="festival-drawer-title"
                className="text-2xl font-bold leading-tight"
                style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
              >
                {festival.name}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] hover:bg-[var(--cb-crimson)] hover:text-white transition-colors rounded"
              aria-label="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-xs">
            <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded">
              <div className="text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5" />
                DATES
              </div>
              <div className="font-bold">{festival.dates}</div>
            </div>

            <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded">
              <div className="text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5" />
                CITY / LOCATION
              </div>
              <div className="font-bold truncate">{festival.city}</div>
            </div>

            <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded">
              <div className="text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-1">
                <Globe2 className="w-3.5 h-3.5" />
                LANGUAGE
              </div>
              <div className="font-bold">{festival.language}</div>
            </div>

            <div className="p-3 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded">
              <div className="text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                COORDINATES
              </div>
              <div className="font-bold font-mono">
                {festival.lat.toFixed(2)}°, {festival.lng.toFixed(2)}°
              </div>
            </div>
          </div>

          {/* Genres Chips */}
          <div className="mb-6">
            <div className="text-xs font-mono text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-2 uppercase tracking-wider">
              <Tag className="w-3.5 h-3.5" />
              Focus Genres
            </div>
            <div className="flex flex-wrap gap-2">
              {festival.genres.map((g) => (
                <span
                  key={g}
                  className="px-2.5 py-1 text-xs border border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-full uppercase tracking-wider font-semibold"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          {/* Intel / Description */}
          <div className="mb-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[var(--cb-crimson)] font-bold mb-2">
              Author Submission & Floor Intel
            </h3>
            <div className="p-4 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded text-sm leading-relaxed text-[var(--cb-ink)]">
              {festival.description}
            </div>
          </div>

          {/* Daily Premiere Connection */}
          {premiereTieIn && (
            <div className="mb-6 p-3 border-2 border-dashed border-[var(--cb-gold)] bg-[var(--cb-caption)] rounded-lg">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1 text-[var(--cb-gold)]">
                <Film className="w-4 h-4" />
                Daily Premiere Synergy
              </div>
              <p className="text-xs text-[var(--cb-ink-soft)]">
                This festival's spotlight directly pairs with <strong>{premiereTieIn.night}</strong> on the house streaming stage.
              </p>
              <Link
                href="/premiere"
                className="inline-block mt-2 text-xs font-bold underline text-[var(--cb-crimson)] hover:opacity-80"
              >
                View Daily Premiere Schedule →
              </Link>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t-2 border-[var(--cb-line)] flex items-center gap-3">
          {festival.url.startsWith("http") ? (
            <a
              href={festival.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[var(--cb-crimson)] text-[var(--cb-bone)] font-bold rounded border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform text-sm uppercase tracking-wider"
            >
              <span>Visit Official Site</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div className="flex-1 py-2 text-xs text-center text-[var(--cb-ink-soft)] italic">
              {festival.url}
            </div>
          )}
          <button
            onClick={onClose}
            className="py-3 px-4 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] text-sm font-bold uppercase tracking-wider rounded hover:bg-stone-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
