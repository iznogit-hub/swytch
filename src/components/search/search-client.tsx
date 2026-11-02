"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { BookRailCard } from "@/components/book-bank/book-rail-card";
import { orderedShelves, type BookBankBook } from "@/lib/library/types";

export function SearchClient({ books, initialQuery = "" }: { books: BookBankBook[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  const [shelf, setShelf] = useState("all");
  const [pace, setPace] = useState("all");
  const [mood, setMood] = useState("all");
  const [trope, setTrope] = useState("all");
  const [audioOnly, setAudioOnly] = useState(false);

  const paces = useMemo(() => Array.from(new Set(books.map((book) => book.pace))).sort(), [books]);
  const moods = useMemo(() => Array.from(new Set(books.flatMap((book) => book.mood))).sort(), [books]);
  const tropes = useMemo(() => Array.from(new Set(books.flatMap((book) => book.tropes))).sort(), [books]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (shelf !== "all" && book.shelf !== shelf) return false;
      if (pace !== "all" && book.pace !== pace) return false;
      if (mood !== "all" && !book.mood.some((item) => item.toLowerCase() === mood.toLowerCase())) return false;
      if (trope !== "all" && !book.tropes.some((item) => item.toLowerCase() === trope.toLowerCase())) return false;
      if (audioOnly && !book.librivox_url && !book.audio) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.shelf.toLowerCase().includes(q) ||
        book.tropes.some((item) => item.toLowerCase().includes(q)) ||
        book.mood.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [audioOnly, books, mood, pace, query, shelf, trope]);

  return (
    <div className="st-page">
      <header className="mb-6">
        <p className="cyber-chip mb-2.5 inline-block">// SEARCH</p>
        <h1
          className="text-4xl sm:text-5xl font-black mb-2 tracking-tight"
          style={{ fontFamily: "var(--font-display, var(--st-font))" }}
        >
          Search the Shelves
        </h1>
        <p className="st-lede text-[var(--st-muted)]">Results update as you type. Title, author, shelf, mood, or trope.</p>
      </header>
      <div className="p-6 border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 rounded-3xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)] mb-8">
        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--st-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, author, mood, trope…"
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-sm text-[var(--color-text)] focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
          <label className="text-[var(--st-muted)] font-bold">
            // SHELF
            <select className="mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)] py-2 px-3" value={shelf} onChange={(event) => setShelf(event.target.value)}>
              <option value="all">All shelves</option>
              {orderedShelves(books.map((book) => book.shelf)).map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label className="text-[var(--st-muted)] font-bold">
            // PACE
            <select className="mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)] py-2 px-3" value={pace} onChange={(event) => setPace(event.target.value)}>
              <option value="all">Any pace</option>
              {paces.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="text-[var(--st-muted)] font-bold">
            // MOOD
            <select className="mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)] py-2 px-3" value={mood} onChange={(event) => setMood(event.target.value)}>
              <option value="all">Any mood</option>
              {moods.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="text-[var(--st-muted)] font-bold">
            // TROPE
            <select className="mt-1 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)] py-2 px-3" value={trope} onChange={(event) => setTrope(event.target.value)}>
              <option value="all">Any trope</option>
              {tropes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10 flex items-center">
          <label className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--color-text)] cursor-pointer">
            <input type="checkbox" checked={audioOnly} onChange={(event) => setAudioOnly(event.target.checked)} className="rounded text-sky-500" />
            <span>Audio tracks available only</span>
          </label>
        </div>
      </div>
      <p className="st-note">{results.length} {results.length === 1 ? "title" : "titles"}</p>
      {results.length === 0 ? <p className="st-empty">No titles matched. Try another title, author, or mood.</p> : null}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {results.map((book) => (
          <BookRailCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
