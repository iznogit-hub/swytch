"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Calendar, ExternalLink, ArrowRight } from "lucide-react";
import type { FestivalListItem } from "@/lib/festivals/load";

interface FestivalCardProps {
  festival: FestivalListItem;
  isSelected: boolean;
  onSelect: (festival: FestivalListItem) => void;
}

export function FestivalCard({ festival, isSelected, onSelect }: FestivalCardProps) {
  const tierBadges: Record<string, { bg: string; text: string; border: string }> = {
    T1: { bg: "rgba(157, 28, 47, 0.12)", text: "var(--cb-crimson)", border: "var(--cb-crimson)" },
    T2: { bg: "rgba(138, 100, 36, 0.15)", text: "var(--cb-gold)", border: "var(--cb-gold)" },
    T3: { bg: "rgba(124, 58, 237, 0.12)", text: "#7c3aed", border: "#7c3aed" },
    T4: { bg: "rgba(75, 85, 99, 0.15)", text: "#4b5563", border: "#4b5563" },
  };

  const currentTier = tierBadges[festival.tier] || tierBadges.T1;

  return (
    <article
      tabIndex={0}
      role="button"
      aria-label={`View dossier for ${festival.name}, ${festival.city}, ${festival.country}`}
      onClick={() => onSelect(festival)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(festival);
        }
      }}
      className={`group relative flex flex-col justify-between p-4 rounded-xl border-3 transition-all cursor-pointer ${
        isSelected
          ? "border-[var(--cb-crimson)] bg-[var(--cb-caption)] shadow-[6px_6px_0_var(--cb-gutter)] translate-y-[-2px]"
          : "border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[3px_3px_0_var(--cb-gutter)] hover:border-[var(--cb-gold)] hover:shadow-[5px_5px_0_var(--cb-gutter)] hover:translate-y-[-1px]"
      }`}
      style={{
        minHeight: 220,
      }}
    >
      <div>
        {/* Top bar: Tier & Location */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded border"
            style={{
              backgroundColor: currentTier.bg,
              color: currentTier.text,
              borderColor: currentTier.border,
            }}
          >
            {festival.tier_label}
          </span>
          <span className="text-[11px] font-mono font-semibold text-[var(--cb-ink-soft)] flex items-center gap-1 truncate max-w-[150px]">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            {festival.city}, {festival.country}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-base font-bold leading-tight line-clamp-2 mb-2 group-hover:text-[var(--cb-crimson)] transition-colors"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          {festival.name}
        </h3>

        {/* Dates */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--cb-ink-soft)] mb-3">
          <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-[var(--cb-crimson)]" />
          <span className="truncate">{festival.month ? festival.dates : festival.dates?.trim() || "Dates TBA"}</span>
          {!festival.month ? (
            <span className="px-1 py-0.5 text-[9px] font-bold uppercase bg-[var(--cb-gold)] text-black rounded">TBA</span>
          ) : null}
        </div>

        {/* Short Description */}
        <p className="text-xs text-[var(--cb-ink-soft)] line-clamp-2 leading-relaxed mb-3">
          {festival.description.trim() || "Author notes open in the dossier."}
        </p>
      </div>

      <div>
        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {festival.genres.slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold border border-[var(--cb-line)] rounded bg-[var(--cb-paper)]"
            >
              {genre}
            </span>
          ))}
          {festival.genres.length > 3 && (
            <span className="text-[10px] font-mono text-[var(--cb-ink-soft)] self-center">
              +{festival.genres.length - 3}
            </span>
          )}
        </div>

        {/* Card Action footer */}
        <div className="pt-2 border-t border-[var(--cb-line)] flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          <span className="text-[var(--cb-crimson)] group-hover:underline flex items-center gap-1">
            Dossier <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
          <Link
            href={`/festivals/${festival.id}`}
            onClick={(event) => event.stopPropagation()}
            className="underline text-[var(--cb-ink)]"
          >
            Page
          </Link>
          {festival.url.startsWith("http") && (
            <a
              href={festival.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1 hover:text-[var(--cb-crimson)] transition-colors"
              title="Open festival website in new tab"
              aria-label="Open festival website in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
