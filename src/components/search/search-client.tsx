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
        <p className="st-kicker">Search</p>
        <h1>Search the shelves</h1>
        <p className="st-lede">Results update as you type. Title, author, shelf, mood, or trope.</p>
      </header>
      <div className="p-4 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl mb-6">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Title, author, mood, trope…"
            className="w-full pl-10 py-2.5 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] rounded-lg"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mono">
          <label>
            Shelf
            <select className="mt-1 w-full border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] py-1.5 px-2" value={shelf} onChange={(event) => setShelf(event.target.value)}>
              <option value="all">All shelves</option>
              {orderedShelves(books.map((book) => book.shelf)).map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Pace
            <select className="mt-1 w-full border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] py-1.5" value={pace} onChange={(event) => setPace(event.target.value)}>
              <option value="all">Any pace</option>
              {paces.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Mood
            <select className="mt-1 w-full border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] py-1.5" value={mood} onChange={(event) => setMood(event.target.value)}>
              <option value="all">Any mood</option>
              {moods.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Trope
            <select className="mt-1 w-full border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] py-1.5" value={trope} onChange={(event) => setTrope(event.target.value)}>
              <option value="all">Any trope</option>
              {tropes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="flex items-end gap-2 pb-1">
            <input type="checkbox" checked={audioOnly} onChange={(event) => setAudioOnly(event.target.checked)} />
            Audio only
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
