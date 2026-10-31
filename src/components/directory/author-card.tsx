"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Users, BookOpen, ExternalLink, ArrowRight } from "lucide-react";
import type { DirectoryAuthor } from "@/lib/directory/load";
import { SampleBadge } from "@/components/ui/sample-badge";

interface AuthorCardProps {
  author: DirectoryAuthor;
  onConnect: (author: DirectoryAuthor) => void;
}

export function AuthorCard({ author, onConnect }: AuthorCardProps) {
  const swapBadges: Record<string, { label: string; bg: string; text: string }> = {
    open_for_swaps: {
      label: "Open for Swaps",
      bg: "rgba(16, 185, 129, 0.15)",
      text: "#059669",
    },
    by_request: {
      label: "Swaps by Request",
      bg: "rgba(217, 119, 6, 0.15)",
      text: "#d97706",
    },
    booked: {
      label: "Fully Booked",
      bg: "rgba(107, 114, 128, 0.15)",
      text: "#4b5563",
    },
  };

  const currentBadge = swapBadges[author.swapStatus] || swapBadges.open_for_swaps;

  return (
    <article className="flex flex-col justify-between p-5 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[5px_5px_0_var(--cb-gutter)] hover:border-[var(--cb-gold)] hover:shadow-[7px_7px_0_var(--cb-gutter)] transition-all">
      <div>
        {/* Top Header: Genre & Swap Status */}
        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
          <span className="px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider rounded border border-[var(--cb-crimson)] bg-[var(--cb-paper)] text-[var(--cb-crimson)]">
            {author.primaryGenre}
          </span>
          <SampleBadge />
          <span
            className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded border"
            style={{
              backgroundColor: currentBadge.bg,
              color: currentBadge.text,
              borderColor: currentBadge.text,
            }}
          >
            ● {currentBadge.label}
          </span>
        </div>

        {/* Author Name & Tagline */}
        <h3
          className="text-xl font-bold leading-tight text-[var(--cb-ink)] mb-1"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          {author.penName}
        </h3>
        <p className="text-xs font-mono text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-2">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-[var(--cb-crimson)]" />
          {author.location}
          {author.newsletterSize && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1 text-[var(--cb-ink)] font-bold">
                <Users className="w-3 h-3 text-[var(--cb-gold)]" />
                {author.newsletterSize}
              </span>
            </>
          )}
        </p>

        {/* Tagline */}
        <p className="text-xs text-[var(--cb-ink)] font-semibold leading-relaxed mb-3">
          {author.tagline}
        </p>

        {/* Bio */}
        <p className="text-xs text-[var(--cb-ink-soft)] leading-relaxed mb-4 line-clamp-3">
          {author.bio}
        </p>

        {/* Books Section */}
        <div className="pt-3 border-t-2 border-[var(--cb-line)] mb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-ink-soft)] block mb-2">
            Featured Titles & Series
          </span>
          <div className="space-y-2">
            {author.books.map((book) => (
              <div
                key={book.id}
                className="p-2.5 rounded-lg border border-[var(--cb-line)] bg-[var(--cb-paper)]"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <strong
                    className="text-xs font-bold truncate text-[var(--cb-ink)]"
                    style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                  >
                    {book.title}
                  </strong>
                  <span className="text-[9px] font-mono font-bold uppercase px-1 rounded bg-[var(--cb-panel)] border border-[var(--cb-line)] text-[var(--cb-ink-soft)]">
                    {book.status}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--cb-ink-soft)] line-clamp-2 leading-snug">
                  {book.logline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="pt-3 border-t-2 border-[var(--cb-line)] flex items-center gap-2">
        <button
          onClick={() => onConnect(author)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
        >
          <Mail className="w-3.5 h-3.5" />
          Propose Swap / Email
        </button>

        {author.website && (
          <a
            href={author.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] hover:bg-[var(--cb-gold)] hover:text-black transition-colors"
            title="Visit author website / storefront"
            aria-label="Visit author website / storefront"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
