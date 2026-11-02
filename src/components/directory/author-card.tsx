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

const SWAP_BADGES: Record<string, { label: string; bg: string; text: string; border: string }> = {
  open_for_swaps: { label: "Open for swaps", bg: "rgba(56, 189, 248, 0.15)", text: "#0284c7", border: "rgba(56, 189, 248, 0.4)" },
  by_request: { label: "By request", bg: "rgba(217, 119, 6, 0.15)", text: "#d97706", border: "rgba(217, 119, 6, 0.4)" },
  booked: { label: "Fully booked", bg: "rgba(107, 114, 128, 0.15)", text: "#727d76", border: "rgba(107, 114, 128, 0.3)" },
  listed: { label: "Public listing", bg: "rgba(56, 189, 248, 0.12)", text: "#0284c7", border: "rgba(56, 189, 248, 0.35)" },
};

export function AuthorCard({ author, onConnect }: AuthorCardProps) {
  const badge = SWAP_BADGES[author.swapStatus] || SWAP_BADGES.listed;
  const socials = Object.values(author.socials ?? {}).filter((url) => /^https?:\/\//i.test(url)).slice(0, 3);

  return (
    <article className="apple-glass flex flex-col justify-between p-6 rounded-3xl border border-white/80 dark:border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.7)] text-foreground transition-all hover:border-[#ff9b21]/40 dark:hover:border-[#ff9b21]/40">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <span className="px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-700 dark:text-sky-300">
            {categoryLabel(author.category)}
          </span>
          {author.house ? <SampleBadge /> : null}
          <span
            className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full border"
            style={{ backgroundColor: badge.bg, color: badge.text, borderColor: badge.border }}
          >
            {badge.label}
          </span>
        </div>

        <h3 className="text-2xl font-black leading-tight text-foreground mb-1.5 tracking-tight">
          {author.penName}
        </h3>
        <p className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 mb-2.5">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-sky-500" />
          {author.location}
          {author.newsletterSize ? <span>· {author.newsletterSize}</span> : null}
        </p>
        <p className="text-xs text-foreground font-semibold leading-relaxed mb-2">{author.tagline}</p>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-4">{author.bio}</p>

        {author.genres.length > 0 ? (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {author.genres.slice(0, 4).map((genre) => (
              <span key={genre} className="px-2 py-0.5 text-[10px] uppercase font-mono font-bold border border-black/5 dark:border-white/10 rounded-full bg-black/5 dark:bg-white/5 text-muted-foreground">
                {genre}
              </span>
            ))}
          </div>
        ) : null}

        {author.books.length > 0 ? (
          <div className="pt-3 border-t border-black/5 dark:border-white/10 mb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-2">// TITLES</span>
            <div className="space-y-2">
              {author.books.map((book) => (
                <div key={book.id} className="p-3 rounded-2xl border border-black/5 dark:border-white/10 bg-white/60 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <strong className="text-xs font-bold truncate text-foreground">{book.title}</strong>
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full border border-sky-400/30 text-sky-600 dark:text-sky-300 bg-sky-500/10">{book.status}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">{book.logline}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {author.sourceFestival ? (
          <p className="text-[11px] font-mono text-muted-foreground mb-3">Festival: {author.sourceFestival}</p>
        ) : null}
      </div>

      <div className="pt-4 border-t border-black/5 dark:border-white/10 flex items-center gap-2">
        {author.contactFormUrl ? (
          <a
            href={author.contactFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ice flex-1 flex items-center justify-center gap-1.5 py-3 px-4 font-mono font-bold text-xs uppercase tracking-wider rounded-full shadow-[0_4px_16px_rgba(56,189,248,0.25)]"
          >
            Contact form <ArrowRight className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(author)}
            className="btn-ice flex-1 flex items-center justify-center gap-1.5 py-3 px-4 font-mono font-bold text-xs uppercase tracking-wider rounded-full shadow-[0_4px_16px_rgba(56,189,248,0.25)] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" /> Write a note
          </button>
        )}
        {author.website ? (
          <a
            href={author.website}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:border-sky-400/40 text-foreground transition-all"
            aria-label={`Visit ${author.penName}`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : null}
      </div>
      {socials.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono">
          {socials.map((url) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="underline text-muted-foreground hover:text-sky-500 truncate max-w-[140px]">
              {url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
