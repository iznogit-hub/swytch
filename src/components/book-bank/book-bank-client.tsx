"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Sparkles, Filter, X, ShieldAlert, BookOpen, Headphones } from "lucide-react";
import { BookShelfRail } from "./book-shelf-rail";
import { BookRailCard } from "./book-rail-card";
import { ContinueReading } from "./continue-reading";
import { PremiumPlaceholder } from "./premium-placeholder";
import { GalleryPlate } from "@/components/comic/house-plates";
import { BRAND_NAME, FLAGSHIP } from "@/config/storefront";
import type { BookBankBook, BookBankShelf, EditorialPlaylist } from "@/lib/library/book-bank";
import { BOOK_BANK_SHELVES } from "@/lib/library/book-bank";

interface BookBankClientProps {
  books: BookBankBook[];
  playlists: EditorialPlaylist[];
  locale?: string;
  initialQuery?: string;
}

export function BookBankClient({
  books,
  playlists,
  locale = "en",
  initialQuery = "",
}: BookBankClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"shelves" | "playlists">("shelves");

  // Group books by shelf
  const shelfMap = useMemo(() => {
    const map = new Map<string, BookBankBook[]>();
    for (const shelf of BOOK_BANK_SHELVES) {
      map.set(
        shelf,
        books.filter((b) => b.shelf.toLowerCase() === shelf.toLowerCase())
      );
    }
    return map;
  }, [books]);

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
    <div className="cb-issue" style={{ maxWidth: 1200 }}>
      {/* 1. HERO SECTION */}
      <header className="cb-mast mb-6">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <p className="cb-kicker">Free Book Bank · Public Domain Vault</p>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] rounded">
            ZERO PAYWALLS · 30 CLASSICS
          </span>
        </div>
        <h1
          className="cb-issue-title text-4xl sm:text-5xl font-black mb-3"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          Free Book Bank
        </h1>
        <p className="cb-lede text-base sm:text-lg max-w-2xl leading-relaxed text-[var(--cb-ink-soft)]">
          Stream public-domain masterpieces, house novellas, and unabridged audiobooks.
          Browse dense shelves from Midnight Thrillers to Gothic Dread, with zero logins required.
        </p>

        {/* Search & Filter Toolbar */}
        <div className="mt-5 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--cb-ink-soft)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, detective, vampire, or mood..."
              className="w-full pl-10 pr-10 py-3 rounded-xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] text-sm font-sans focus:outline-none focus:border-[var(--cb-crimson)] shadow-[3px_3px_0_var(--cb-gutter)] text-[var(--cb-ink)]"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[var(--cb-ink-soft)] hover:text-[var(--cb-crimson)]"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Taste Tag Chips */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mr-1">
              Taste Tags:
            </span>
            {popularTasteTags.map((item) => {
              const active = selectedTag === item.tag;
              return (
                <button
                  key={item.tag}
                  onClick={() => setSelectedTag(active ? null : item.tag)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-full border transition-all ${
                    active
                      ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)] font-bold"
                      : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink-soft)] hover:border-[var(--cb-gold)]"
                  }`}
                >
                  #{item.label}
                </button>
              );
            })}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="px-2 py-1 text-xs text-[var(--cb-crimson)] font-bold flex items-center gap-1 hover:underline"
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
          <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-[var(--cb-line)]">
            <h3
              className="text-xl font-bold"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              Search Results ({filteredBooks.length} titles)
            </h3>
            <button
              onClick={clearFilters}
              className="text-xs font-mono font-bold text-[var(--cb-crimson)] uppercase underline"
            >
              Show All Shelves
            </button>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="p-8 border-3 border-dashed border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-xl text-center">
              <p className="font-bold text-base mb-1">Nothing on the shelf matched that query</p>
              <p className="text-xs text-[var(--cb-ink-soft)] mb-4">
                All 30 public-domain editions remain available on the main rails below.
              </p>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-[var(--cb-crimson)] text-white font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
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
          <div className="flex items-center gap-3 mb-6 pb-2 border-b-2 border-[var(--cb-line)]">
            <button
              onClick={() => setActiveTab("shelves")}
              className={`px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider rounded border-2 transition-all ${
                activeTab === "shelves"
                  ? "bg-[var(--cb-line)] text-[var(--cb-paper)] border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                  : "bg-[var(--cb-panel)] border-[var(--cb-line)] text-[var(--cb-ink-soft)] hover:bg-stone-200"
              }`}
            >
              5 Genre Shelves
            </button>
            <button
              onClick={() => setActiveTab("playlists")}
              className={`px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider rounded border-2 transition-all ${
                activeTab === "playlists"
                  ? "bg-[var(--cb-line)] text-[var(--cb-paper)] border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                  : "bg-[var(--cb-panel)] border-[var(--cb-line)] text-[var(--cb-ink-soft)] hover:bg-stone-200"
              }`}
            >
              Curated Playlists
            </button>
          </div>

          {activeTab === "shelves" ? (
            /* 5 HORIZONTAL GENRE SHELVES */
            <div className="space-y-4">
              {BOOK_BANK_SHELVES.map((shelfName) => {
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
      <section className="mt-12 pt-8 border-t-4 border-[var(--cb-line)]">
        <header className="mb-4">
          <p className="cb-kicker">Original House Editions · Continues in Saga VII</p>
          <h2
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            From loyalties.space
          </h2>
          <p className="text-xs text-[var(--cb-ink-soft)]">
            Original dark fantasy novellas and advance manuscripts produced by the house.
          </p>
        </header>

        <div className="cb-plate-grid">
          <GalleryPlate
            plate={{
              file: "panel_49.jpg",
              title: BRAND_NAME,
              stamp: "FREE",
              kicker: "House title · continues in Saga VII",
              caption: `${FLAGSHIP.author}. ${FLAGSHIP.tagline} The EPUB and the PDF are free.`,
            }}
            href="/netherfiend"
          />
          <GalleryPlate
            plate={{
              file: "panel_26.jpg",
              title: "AJ Ghost",
              stamp: "SOON",
              kicker: "House title",
              caption: "A blurb has not been filed. The plate stays until the book is real.",
            }}
          />
        </div>
      </section>

      {/* 6. PREMIUM PLACEHOLDER */}
      <PremiumPlaceholder />

      {/* 7. LICENCE FOOTNOTE */}
      <footer className="mt-8 pt-4 border-t-2 border-[var(--cb-line)] text-center text-xs font-mono text-[var(--cb-ink-soft)]">
        <p>
          Licence: <strong>Public Domain (Project Gutenberg; Gutendex copyright:false)</strong>.
          Every public-domain title is verified copyright-free. Audio is sourced from LibriVox volunteers.
        </p>
      </footer>
    </div>
  );
}
