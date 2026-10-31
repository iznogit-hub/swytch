"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BookRailCard } from "./book-rail-card";
import type { BookBankBook } from "@/lib/library/book-bank";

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
            <p className="cb-kicker text-xs font-mono uppercase tracking-widest text-[var(--cb-crimson)] mb-0.5">
              {kicker}
            </p>
          )}
          <h3
            className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--cb-ink)]"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            {title}
            <span className="ml-2 text-xs font-mono text-[var(--cb-ink-soft)] font-normal">
              ({books.length} titles)
            </span>
          </h3>
          {lede && <p className="text-xs text-[var(--cb-ink-soft)] mt-0.5">{lede}</p>}
        </div>

        {/* Scroll Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] text-[var(--cb-ink)] hover:bg-[var(--cb-paper)] active:translate-y-0.5 transition-all shadow-[2px_2px_0_var(--cb-gutter)]"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 flex items-center justify-center rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] text-[var(--cb-ink)] hover:bg-[var(--cb-paper)] active:translate-y-0.5 transition-all shadow-[2px_2px_0_var(--cb-gutter)]"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="w-5 h-5" />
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
