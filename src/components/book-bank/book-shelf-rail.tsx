"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BookRailCard } from "./book-rail-card";
import type { BookBankBook } from "@/lib/library/types";

interface BookShelfRailProps {
  title: string;
  kicker?: string;
  lede?: string;
  books: BookBankBook[];
}

export function BookShelfRail({ title, kicker, lede, books }: BookShelfRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    const scrollAmount = direction === "left" ? -400 : 400;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }

  if (books.length === 0) return null;

  return (
    <section className="mb-10 select-none">
      {/* Shelf Header */}
      <div className="flex items-end justify-between mb-3 px-1">
        <div>
          {kicker && (
            <p className="cyber-chip mb-1.5 inline-block">
              // {kicker}
            </p>
          )}
          <h2
            className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-text)]"
            style={{ fontFamily: "var(--font-display, var(--st-font))" }}
          >
            {title}
            <span className="ml-2 text-xs font-mono text-[var(--st-muted)] font-normal">
              ({books.length} titles)
            </span>
          </h2>
          {lede && <p className="text-xs text-[var(--st-muted)] mt-0.5">{lede}</p>}
        </div>

        {/* Scroll Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 text-[var(--color-text)] hover:border-sky-400 hover:text-sky-400 active:scale-95 transition-all backdrop-blur-xl shadow-sm"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 text-[var(--color-text)] hover:border-sky-400 hover:text-sky-400 active:scale-95 transition-all backdrop-blur-xl shadow-sm"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Rail Container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none snap-x snap-mandatory"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {books.map((book) => (
          <BookRailCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
