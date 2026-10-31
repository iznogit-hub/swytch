"use client";

import React from "react";
import { MapPin, BookOpen, ExternalLink, ArrowRight } from "lucide-react";
import type { DirectoryAuthor } from "@/lib/directory/types";
import { categoryLabel } from "@/lib/directory/types";
import { SampleBadge } from "@/components/ui/sample-badge";

interface AuthorCardProps {
  author: DirectoryAuthor;
  onConnect: (author: DirectoryAuthor) => void;
}

const SWAP_BADGES: Record<string, { label: string; bg: string; text: string }> = {
  open_for_swaps: { label: "Open for swaps", bg: "rgba(14, 165, 233, 0.15)", text: "#0284c7" },
  by_request: { label: "By request", bg: "rgba(217, 119, 6, 0.15)", text: "#d97706" },
  booked: { label: "Fully booked", bg: "rgba(107, 114, 128, 0.15)", text: "#4b5563" },
  listed: { label: "Public listing", bg: "rgba(30, 64, 175, 0.12)", text: "#1d4ed8" },
};

export function AuthorCard({ author, onConnect }: AuthorCardProps) {
  const badge = SWAP_BADGES[author.swapStatus] || SWAP_BADGES.listed;
  const socials = Object.values(author.socials ?? {}).filter((url) => /^https?:\/\//i.test(url)).slice(0, 3);

  return (
    <article className="flex flex-col justify-between p-5 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[5px_5px_0_var(--cb-gutter)]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
          <span className="px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider rounded border border-[var(--cb-crimson)] bg-[var(--cb-paper)] text-[var(--cb-crimson)]">
            {categoryLabel(author.category)}
          </span>
          {author.house ? <SampleBadge /> : null}
          <span
            className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded border"
            style={{ backgroundColor: badge.bg, color: badge.text, borderColor: badge.text }}
          >
            {badge.label}
          </span>
        </div>

        <h3 className="text-xl font-bold leading-tight text-[var(--cb-ink)] mb-1" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
          {author.penName}
        </h3>
        <p className="text-xs font-mono text-[var(--cb-ink-soft)] flex items-center gap-1.5 mb-2">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-[var(--cb-crimson)]" />
          {author.location}
          {author.newsletterSize ? <span>· {author.newsletterSize}</span> : null}
        </p>
        <p className="text-xs text-[var(--cb-ink)] font-semibold leading-relaxed mb-2">{author.tagline}</p>
        <p className="text-xs text-[var(--cb-ink-soft)] leading-relaxed mb-3 line-clamp-4">{author.bio}</p>

        {author.genres.length > 0 ? (
          <div className="flex flex-wrap gap-1 mb-3">
            {author.genres.slice(0, 4).map((genre) => (
              <span key={genre} className="px-1.5 py-0.5 text-[10px] uppercase border border-[var(--cb-line)] rounded bg-[var(--cb-paper)]">
                {genre}
              </span>
            ))}
          </div>
        ) : null}

        {author.books.length > 0 ? (
          <div className="pt-3 border-t-2 border-[var(--cb-line)] mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-ink-soft)] block mb-2">Titles</span>
            <div className="space-y-2">
              {author.books.map((book) => (
                <div key={book.id} className="p-2.5 rounded-lg border border-[var(--cb-line)] bg-[var(--cb-paper)]">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <strong className="text-xs font-bold truncate">{book.title}</strong>
                    <span className="text-[9px] font-mono uppercase px-1 rounded border border-[var(--cb-line)]">{book.status}</span>
                  </div>
                  <p className="text-[11px] text-[var(--cb-ink-soft)] line-clamp-2">{book.logline}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {author.sourceFestival ? (
          <p className="text-[11px] font-mono text-[var(--cb-ink-soft)] mb-3">Festival: {author.sourceFestival}</p>
        ) : null}
      </div>

      <div className="pt-3 border-t-2 border-[var(--cb-line)] flex items-center gap-2">
        {author.contactFormUrl ? (
          <a
            href={author.contactFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
          >
            Contact form <ArrowRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(author)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
          >
            <BookOpen className="w-3.5 h-3.5" /> Write a note
          </button>
        )}
        {author.website ? (
          <a
            href={author.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]"
            aria-label={`Visit ${author.penName}`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : null}
      </div>
      {socials.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-2 text-[10px] font-mono">
          {socials.map((url) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="underline text-[var(--cb-ink-soft)] truncate max-w-[140px]">
              {url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
