"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarked, ArrowRight } from "lucide-react";
import type { BookBankBook } from "@/lib/library/types";

interface ContinueReadingProps {
  books: BookBankBook[];
}

interface StoredProgress {
  slug: string;
  title?: string;
  position: number;
  updatedAt: string;
}

export function ContinueReading({ books }: ContinueReadingProps) {
  const [progress, setProgress] = useState<StoredProgress | null>(null);

  useEffect(() => {
    try {
      // Check localStorage for reader positions
      const keys = Object.keys(localStorage).filter((k) => k.startsWith("reader_pos_"));
      if (keys.length === 0) return;

      // Find most recent
      let latest: StoredProgress | null = null;
      for (const key of keys) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const val = JSON.parse(raw);
          if (!latest || new Date(val.updatedAt) > new Date(latest.updatedAt)) {
            latest = val;
          }
        } catch {
          // Ignore parse errors
        }
      }

      if (latest && latest.position > 0) {
        setProgress(latest);
      }
    } catch {
      // LocalStorage unavailable
    }
  }, []);

  if (!progress) return null;

  // Resolve matching book if possible
  const idMatch = /^pd-(\d+)$/.exec(progress.slug);
  const matchedBook = books.find((book) => book.id === progress.slug) ||
    (idMatch ? books.find((book) => book.gutenberg_id === Number(idMatch[1])) : null);

  const displayTitle = matchedBook?.title || progress.title || "Your active reading session";
  const authorName = matchedBook?.author || "";
  const percent = Math.min(100, Math.round(progress.position * 100));

  return (
    <div className="mb-8 p-4 rounded-xl border-3 border-[var(--cb-crimson)] bg-[var(--cb-panel)] shadow-[4px_4px_0_var(--cb-gutter)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-lg bg-[var(--cb-crimson)] text-white border-2 border-[var(--cb-line)]">
          <BookMarked className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-crimson)]">
            Pick Up Where You Left Off · {percent}% complete
          </span>
          <h4
            className="text-base font-bold text-[var(--cb-ink)] leading-snug"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            {displayTitle}
          </h4>
          {authorName && <p className="text-xs text-[var(--cb-ink-soft)]">{authorName}</p>}
        </div>
      </div>

      <Link
        href={matchedBook ? `/library/${matchedBook.id}/read` : `/library`}
        className="flex items-center justify-center gap-2 py-2 px-5 bg-[var(--cb-crimson)] text-white text-xs font-mono font-bold uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
      >
        <span>Resume Reading</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
