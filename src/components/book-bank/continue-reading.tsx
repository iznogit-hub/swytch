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
      const keys = Object.keys(localStorage).filter((key) => key.startsWith("ls-read:") || key.startsWith("reader_pos_"));
      let latest: StoredProgress | null = null;
      for (const key of keys) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const val = JSON.parse(raw) as { updatedAt?: string; chapter?: number; page?: number; position?: number; title?: string; slug?: string };
          const slug = key.startsWith("ls-read:") ? key.slice("ls-read:".length) : val.slug || "";
          if (!slug || !val.updatedAt) continue;
          const entry: StoredProgress = {
            slug,
            title: val.title,
            position: typeof val.position === "number" ? val.position : 0,
            updatedAt: val.updatedAt,
          };
          if (!latest || new Date(entry.updatedAt) > new Date(latest.updatedAt)) latest = entry;
        } catch {
          /* ignore */
        }
      }
      if (latest) setProgress(latest);
    } catch {
      /* private mode */
    }
  }, []);

  if (!progress) return null;

  // Resolve matching book if possible
  const idMatch = /^pd-(\d+)$/.exec(progress.slug);
  const matchedBook = books.find((book) => book.id === progress.slug) ||
    (idMatch ? books.find((book) => book.gutenberg_id === Number(idMatch[1])) : null);

  const displayTitle = matchedBook?.title || progress.title || "Your active reading session";
  const authorName = matchedBook?.author || "";
  const percent = progress.position > 0 && progress.position <= 1 ? Math.min(100, Math.round(progress.position * 100)) : null;

  return (
    <div className="st-card mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl">
      <div className="flex items-start gap-3.5">
        <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-400/30 shadow-sm">
          <BookMarked className="w-5 h-5" />
        </div>
        <div>
          <span className="cyber-chip mb-1 inline-block">
            // CONTINUE{percent != null ? ` · ${percent}%` : ""}
          </span>
          <h3
            className="text-base font-bold text-[var(--color-text)] leading-snug"
            style={{ fontFamily: "var(--font-display, var(--st-font))" }}
          >
            {displayTitle}
          </h3>
          {authorName && <p className="text-xs text-[var(--st-muted)]">{authorName}</p>}
        </div>
      </div>

      <Link
        href={matchedBook ? `/library/${matchedBook.id}/read` : `/library`}
        className="btn-ice py-2.5 px-5 font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center gap-2"
      >
        <span>Resume Reading</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
