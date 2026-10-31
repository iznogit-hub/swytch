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
    <div className="st-card mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-lg bg-[var(--cb-crimson)] text-white border-2 border-[var(--cb-line)]">
          <BookMarked className="w-5 h-5" />
        </div>
        <div>
          <span className="st-kicker">
            Continue{percent != null ? ` · ${percent}%` : ""}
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
        className="st-btn"
      >
        <span>Resume Reading</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
