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
    T1: { bg: "rgba(56, 189, 248, 0.15)", text: "#38bdf8", border: "rgba(56, 189, 248, 0.4)" },
    T2: { bg: "rgba(255, 155, 33, 0.15)", text: "var(--color-amber, #ff9b21)", border: "rgba(255, 155, 33, 0.4)" },
    T3: { bg: "rgba(168, 85, 247, 0.15)", text: "#a855f7", border: "rgba(168, 85, 247, 0.4)" },
    T4: { bg: "rgba(148, 163, 184, 0.15)", text: "#94a3b8", border: "rgba(148, 163, 184, 0.4)" },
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
      className={`group relative flex flex-col justify-between p-5 rounded-3xl border transition-all cursor-pointer backdrop-blur-2xl ${
        isSelected
          ? "border-sky-400 bg-sky-500/10 shadow-[0_12px_40px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.25)] translate-y-[-2px]"
          : "border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 shadow-[0_4px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.15)] hover:border-sky-400/40 hover:shadow-[0_8px_30px_rgba(56,189,248,0.15)] hover:translate-y-[-1px]"
      }`}
      style={{
        minHeight: 220,
      }}
    >
      <div>
        {/* Top bar: Tier & Location */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full border shadow-sm"
            style={{
              backgroundColor: currentTier.bg,
              color: currentTier.text,
              borderColor: currentTier.border,
            }}
          >
            {festival.tier_label}
          </span>
          <span className="text-[11px] font-mono font-semibold text-[var(--st-muted)] flex items-center gap-1 truncate max-w-[150px]">
            <MapPin className="w-3 h-3 flex-shrink-0 text-sky-400" />
            {festival.city}, {festival.country}
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-base font-bold leading-tight line-clamp-2 mb-2 group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors"
          style={{ fontFamily: "var(--font-display, var(--st-font))" }}
        >
          {festival.name}
        </h2>

        {/* Dates */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--st-muted)] mb-3">
          <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-sky-400" />
          <span className="truncate">{festival.month ? festival.dates : festival.dates?.trim() || "Dates TBA"}</span>
          {!festival.month ? (
            <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase bg-[var(--color-amber,#ff9b21)] text-black rounded-full">TBA</span>
          ) : null}
        </div>

        {/* Short Description */}
        <p className="text-xs text-[var(--st-muted)] line-clamp-2 leading-relaxed mb-3">
          {festival.description.trim() || "Author notes open in the dossier."}
        </p>
      </div>

      <div>
        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {festival.genres.slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold border border-black/5 dark:border-white/10 rounded-full bg-white/50 dark:bg-white/5 text-[var(--color-text)]"
            >
              {genre}
            </span>
          ))}
          {festival.genres.length > 3 && (
            <span className="text-[10px] font-mono text-[var(--st-muted)] self-center">
              +{festival.genres.length - 3}
            </span>
          )}
        </div>

        {/* Card Action footer */}
        <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          <span className="text-sky-500 dark:text-sky-400 group-hover:underline flex items-center gap-1">
            Dossier <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
          <Link
            href={`/festivals/${festival.id}`}
            onClick={(event) => event.stopPropagation()}
            className="text-[var(--st-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            Page
          </Link>
          {festival.url.startsWith("http") && (
            <a
              href={festival.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1 hover:text-sky-400 transition-colors"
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
