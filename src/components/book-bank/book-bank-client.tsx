"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Search, X, BookmarkCheck } from "lucide-react";
import Link from "next/link";
import { BookShelfRail } from "./book-shelf-rail";
import { BookRailCard } from "./book-rail-card";
import { ContinueReading } from "./continue-reading";
import { PremiumPlaceholder } from "./premium-placeholder";
import { BRAND_NAME, FLAGSHIP } from "@/config/storefront";
import type { BookBankBook, EditorialPlaylist } from "@/lib/library/types";
import { orderedShelves } from "@/lib/library/types";

interface BookBankClientProps {
  books: BookBankBook[];
  playlists: EditorialPlaylist[];
  locale?: string;
  initialQuery?: string;
}

export function BookBankClient({
  books,
  playlists,
  initialQuery = "",
}: BookBankClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"shelves" | "playlists" | "saved">("shelves");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    function loadSaved() {
      try {
        const raw = window.localStorage.getItem("ls-shelf");
        setSavedIds(raw ? (JSON.parse(raw) as string[]) : []);
      } catch {
        setSavedIds([]);
      }
    }
    loadSaved();
    window.addEventListener("ls-shelf-updated", loadSaved);
    return () => window.removeEventListener("ls-shelf-updated", loadSaved);
  }, []);

  const savedBooks = useMemo(
    () => books.filter((book) => savedIds.includes(book.id)),
    [books, savedIds]
  );

  // Group books by shelf
  const shelfNames = useMemo(() => orderedShelves(books.map((book) => book.shelf)), [books]);

  const shelfMap = useMemo(() => {
    const map = new Map<string, BookBankBook[]>();
    for (const shelf of shelfNames) {
      map.set(
        shelf,
        books.filter((book) => book.shelf.toLowerCase() === shelf.toLowerCase())
      );
    }
    return map;
  }, [books, shelfNames]);

  // Extract popular taste tags
  const popularTasteTags = useMemo(() => {
    return [
      { label: "Brisk Pace", tag: "brisk", type: "pace" },
      { label: "Slow-Burn", tag: "slow-burn", type: "pace" },
      { label: "Suspense", tag: "suspense", type: "mood" },
      { label: "Gothic", tag: "gothic", type: "mood" },
      { label: "Cosmic Dread", tag: "cosmic dread", type: "mood" },
      { label: "Sherlock", tag: "sherlock", type: "trope" },
      { label: "Detective", tag: "detective", type: "trope" },
      { label: "Vampire", tag: "vampire", type: "trope" },
      { label: "Lovecraft", tag: "lovecraft", type: "trope" },
      { label: "Atmospheric", tag: "atmospheric", type: "mood" },
    ];
  }, []);

  // Filtered books when searching or tag active
  const filteredBooks = useMemo(() => {
    if (!query.trim() && !selectedTag) return null;

    const q = query.trim().toLowerCase();
    const tag = selectedTag?.toLowerCase();

    return books.filter((book) => {
      if (tag) {
        const matchesTag =
          book.pace.toLowerCase() === tag ||
          book.mood.some((m) => m.toLowerCase() === tag) ||
          book.tropes.some((t) => t.toLowerCase() === tag) ||
          book.shelf.toLowerCase() === tag;
        if (!matchesTag) return false;
      }

      if (q) {
        const matchesQ =
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.shelf.toLowerCase().includes(q) ||
          book.tropes.some((t) => t.toLowerCase().includes(q)) ||
          book.mood.some((m) => m.toLowerCase().includes(q));
        if (!matchesQ) return false;
      }

      return true;
    });
  }, [books, query, selectedTag]);

  function clearFilters() {
    setQuery("");
    setSelectedTag(null);
  }

  return (
    <div className="st-page">
      <header className="mb-6">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <p className="st-kicker">Library</p>
          <span className="st-pill">{books.length} editions · free</span>
        </div>
        <h1>Library</h1>
        <p className="st-lede">
          Public-domain books and unabridged audio where a LibriVox track is on file. No sign-in is required to read.
        </p>

        {/* Search & Filter Toolbar */}
        <div className="mt-5 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--st-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, detective, vampire, or mood..."
              className="w-full pl-10 pr-10 py-3 rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-[#080504]/70 backdrop-blur-xl text-sm font-sans focus:outline-none focus:border-[#ff9b21]/50 focus:ring-2 focus:ring-[#ff9b21]/20 text-[var(--color-text)] shadow-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[var(--st-muted)] hover:text-sky-400"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Taste Tag Chips */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--st-muted)] mr-1">
              // TASTE TAGS:
            </span>
            {popularTasteTags.map((item) => {
              const active = selectedTag === item.tag;
              return (
                <button
                  key={item.tag}
                  onClick={() => setSelectedTag(active ? null : item.tag)}
                  className={`px-3 py-1 text-xs font-mono rounded-full border transition-all ${
                    active
                      ? "btn-ice font-bold"
                      : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:border-sky-400/40 hover:text-[var(--color-text)]"
                  }`}
                >
                  #{item.label}
                </button>
              );
            })}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="px-2 py-1 text-xs text-sky-500 dark:text-sky-400 font-bold flex items-center gap-1 hover:underline"
              >
                <X className="w-3 h-3" /> Clear Tag
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. CONTINUE READING BANNER */}
      <ContinueReading books={books} />

      {/* 3. FILTERED SEARCH RESULTS (IF SEARCH / TAG ACTIVE) */}
      {filteredBooks !== null ? (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/5 dark:border-white/10">
            <h2
              className="text-xl font-bold"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              Search Results ({filteredBooks.length} titles)
            </h2>
            <button
              onClick={clearFilters}
              className="text-xs font-mono font-bold text-sky-500 dark:text-sky-400 uppercase underline"
            >
              Show All Shelves
            </button>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="p-8 border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 rounded-3xl backdrop-blur-xl text-center">
              <p className="font-bold text-base mb-1 text-[var(--color-text)]">Nothing on the shelf matched that query</p>
              <p className="text-xs text-[var(--st-muted)] mb-4">
                The full bank is still on the shelves below.
              </p>
              <button
                onClick={clearFilters}
                className="btn-ice px-5 py-2.5 font-bold text-xs uppercase tracking-wider rounded-2xl"
              >
                Return to Full Book Bank
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredBooks.map((book) => (
                <BookRailCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </section>
      ) : (
        /* 4. MAIN BROWSE VIEW: VIEW TABS + RAILS */
        <>
          {/* Navigation Sub-Tabs */}
          <div className="flex items-center gap-2 mb-6 pb-2 border-b border-black/5 dark:border-white/10 flex-wrap">
            <button
              onClick={() => setActiveTab("shelves")}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full border transition-all ${
                activeTab === "shelves"
                  ? "btn-ice"
                  : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10"
              }`}
            >
              {shelfNames.length} Shelves
            </button>
            <button
              onClick={() => setActiveTab("playlists")}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full border transition-all ${
                activeTab === "playlists"
                  ? "btn-ice"
                  : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10"
              }`}
            >
              Curated Playlists
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full border transition-all flex items-center gap-1.5 ${
                activeTab === "saved"
                  ? "btn-ice"
                  : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10"
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>Your Saved Shelf ({savedBooks.length})</span>
            </button>
          </div>

          {activeTab === "saved" ? (
            /* SAVED SHELF SECTION */
            <div className="mb-10">
              {savedBooks.length === 0 ? (
                <div className="p-8 border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 rounded-3xl backdrop-blur-xl text-center">
                  <p className="font-bold text-base mb-1 text-[var(--color-text)]">Your saved shelf is empty</p>
                  <p className="text-xs text-[var(--st-muted)] mb-4">
                    Open any title album and click &quot;Add to shelf&quot; to pin public domain books here on your device.
                  </p>
                  <button
                    onClick={() => setActiveTab("shelves")}
                    className="btn-ice px-5 py-2.5 font-bold text-xs uppercase tracking-wider rounded-2xl"
                  >
                    Explore Genre Shelves
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-mono text-[var(--cb-ink-soft)]">
                      {savedBooks.length} titles saved on this browser spindle.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {savedBooks.map((book) => (
                      <BookRailCard key={book.id} book={book} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : activeTab === "shelves" ? (
            /* 5 HORIZONTAL GENRE SHELVES */
            <div className="space-y-4">
              {shelfNames.map((shelfName) => {
                const shelfBooks = shelfMap.get(shelfName) || [];
                return (
                  <BookShelfRail
                    key={shelfName}
                    title={shelfName}
                    kicker="Genre Shelf"
                    books={shelfBooks}
                  />
                );
              })}
            </div>
          ) : (
            /* EDITORIAL PLAYLISTS */
            <div className="space-y-4">
              {playlists.map((playlist) => (
                <BookShelfRail
                  key={playlist.id}
                  title={playlist.title}
                  kicker={playlist.kicker}
                  lede={playlist.lede}
                  books={playlist.books}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* 5. HOUSE TITLES & SAGA MAGNETS */}
      <section className="mt-12">
        <header className="mb-4">
          <p className="st-kicker">From this house</p>
          <h2>From loyalties.space</h2>
        </header>
        <Link href="/netherfiend" className="st-card" style={{ display: "block", textDecoration: "none", color: "inherit" }}>
          <p className="st-kicker">Free</p>
          <h3>{BRAND_NAME}</h3>
          <p className="st-note">
            {FLAGSHIP.author}. {FLAGSHIP.tagline} The EPUB and the PDF are free.
          </p>
        </Link>
      </section>

      {/* 6. PREMIUM PLACEHOLDER */}
      <PremiumPlaceholder />

      {/* 7. LICENCE FOOTNOTE */}
      <footer className="mt-8 pt-4 border-t-2 border-[var(--cb-line)] text-center text-xs font-mono text-[var(--cb-ink-soft)]">
        <p>
          Public domain (source: Project Gutenberg / Gutendex copyright:false). LibriVox volunteer audio.
        </p>
      </footer>
    </div>
  );
}
