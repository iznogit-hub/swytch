"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Search, Users, Mail, Sparkles, Filter, X, ShieldCheck, ArrowRight } from "lucide-react";
import { AuthorCard } from "./author-card";
import { SwapModal } from "./swap-modal";
import { DIRECTORY_GENRES, type DirectoryAuthor, type DirectoryGenre } from "@/lib/directory/load";
import { SampleBadge } from "@/components/ui/sample-badge";
import { keepOneHouse, namesAjGhost, penHouse, preferredHouse, type HouseTag } from "@/lib/pen-names";
import { usePenSeparation } from "@/components/shell/pen-separation";

interface DirectoryClientProps {
  initialAuthors: DirectoryAuthor[];
  locale?: string;
}

export function DirectoryClient({ initialAuthors, locale = "en" }: DirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<DirectoryGenre>("All");
  const [selectedSwapStatus, setSelectedSwapStatus] = useState<string>("all");
  const [activeAuthorForSwap, setActiveAuthorForSwap] = useState<DirectoryAuthor | null>(null);
  const { setAjGhostOnPage } = usePenSeparation();

  const filteredAuthors = useMemo(() => {
    const matched = initialAuthors.filter((author) => {
      // Genre filter
      if (selectedGenre !== "All") {
        const matchesGenre =
          author.primaryGenre.toLowerCase() === selectedGenre.toLowerCase() ||
          author.genres.some((g) => g.toLowerCase() === selectedGenre.toLowerCase());
        if (!matchesGenre) return false;
      }

      // Swap status filter
      if (selectedSwapStatus !== "all") {
        if (author.swapStatus !== selectedSwapStatus) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQ =
          author.penName.toLowerCase().includes(q) ||
          author.tagline.toLowerCase().includes(q) ||
          author.bio.toLowerCase().includes(q) ||
          author.location.toLowerCase().includes(q) ||
          author.genres.some((g) => g.toLowerCase().includes(q)) ||
          author.books.some(
            (b) =>
              b.title.toLowerCase().includes(q) ||
              b.logline.toLowerCase().includes(q)
          );
        if (!matchesQ) return false;
      }

      return true;
    });
    return keepOneHouse(matched, (author): HouseTag => penHouse(author.penName), preferredHouse(searchQuery));
  }, [initialAuthors, selectedGenre, selectedSwapStatus, searchQuery]);

  useEffect(() => {
    setAjGhostOnPage(filteredAuthors.some((author) => namesAjGhost(author.penName)));
    return () => setAjGhostOnPage(false);
  }, [filteredAuthors, setAjGhostOnPage]);

  return (
    <div className="cb-issue" style={{ maxWidth: 1200 }}>
      {/* 1. HERO SECTION */}
      <header className="cb-mast mb-8">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <p className="cb-kicker">Phase 3 · Author Directory & Swap Network</p>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] rounded">
            CROSS-PROMO & NEWSLETTER SWAPS
          </span>
          <SampleBadge />
        </div>
        <h1
          className="cb-issue-title text-4xl sm:text-5xl font-black mb-3"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          Author Directory
        </h1>
        <p className="cb-lede text-base sm:text-lg max-w-3xl leading-relaxed text-[var(--cb-ink-soft)]">
          Authors find authors. This directory is sample data. Inbox addresses and list sizes are examples, not confirmed contacts.
        </p>

        {/* Operating Rules Notice */}
        <div className="mt-4 p-3 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono text-[var(--cb-ink-soft)] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              <strong>Opt-In Directory Rules:</strong> Personal outreach only. Strict do-not-contact lists enforced. Automated list scraping is forbidden.
            </span>
          </div>
          <Link
            href="/netherfiend/authors/apply"
            className="text-xs font-bold text-[var(--cb-crimson)] underline hover:opacity-80"
          >
            Apply to list your pen name →
          </Link>
        </div>
      </header>

      {/* 2. TOOLBAR: SEARCH & GENRE TABS */}
      <div className="p-5 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl shadow-[5px_5px_0_var(--cb-gutter)] mb-8">
        {/* Search bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--cb-ink-soft)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by author name, book title, tropes, or keywords..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-sm font-sans focus:outline-none focus:border-[var(--cb-crimson)] shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[var(--cb-ink-soft)] hover:text-[var(--cb-crimson)]"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Genre Filter Tabs */}
        <div className="mb-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] block mb-2">
            Category / Primary Genre
          </span>
          <div className="flex flex-wrap gap-1.5">
            {DIRECTORY_GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3 py-1 text-xs font-mono font-bold rounded-lg border-2 transition-all ${
                    active
                      ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                      : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink)] hover:bg-stone-200"
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swap Availability Filter */}
        <div className="pt-3 border-t border-[var(--cb-line)] flex items-center justify-between gap-4 flex-wrap text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--cb-ink-soft)] uppercase tracking-wider">
              Swap Availability:
            </span>
            <select
              value={selectedSwapStatus}
              onChange={(e) => setSelectedSwapStatus(e.target.value)}
              className="py-1 px-2.5 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] font-bold text-[var(--cb-ink)] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="open_for_swaps">Open for Swaps Only</option>
              <option value="by_request">Swaps by Request</option>
            </select>
          </div>

          <span className="text-[var(--cb-ink-soft)]">
            Showing <strong>{filteredAuthors.length}</strong> registered authors
          </span>
        </div>
      </div>

      {/* 3. AUTHORS CARD GRID */}
      {filteredAuthors.length === 0 ? (
        <div className="p-8 border-3 border-dashed border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-xl text-center mb-12">
          <p className="font-bold text-base mb-1">No authors matched your current filter</p>
          <p className="text-xs text-[var(--cb-ink-soft)] mb-4">
            Try switching to "All Genres" or clearing your search term.
          </p>
          <button
            onClick={() => {
              setSelectedGenre("All");
              setSelectedSwapStatus("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredAuthors.map((author) => (
            <AuthorCard
              key={author.id}
              author={author}
              onConnect={(a) => setActiveAuthorForSwap(a)}
            />
          ))}
        </div>
      )}

      {/* 4. JOIN THE DIRECTORY CALLOUT CARD */}
      <section className="mb-12 p-6 sm:p-8 rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-caption)] shadow-[6px_6px_0_var(--cb-gutter)] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[var(--cb-gold)]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-gold)]">
              Phase 3 Author Network
            </span>
          </div>
          <h3
            className="text-2xl font-bold mb-1 text-[var(--cb-ink)]"
            style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
          >
            Are You an Indie Author? List Your Books Free.
          </h3>
          <p className="text-xs sm:text-sm text-[var(--cb-ink-soft)] max-w-xl leading-relaxed">
            Join the Loyalties.space Author Directory to discover cross-promotion partners,
            coordinate newsletter swaps, and connect with fellow genre writers.
          </p>
        </div>

        <Link
          href="/netherfiend/authors/apply"
          className="flex-shrink-0 flex items-center gap-2 py-3.5 px-6 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border-3 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
        >
          <span>Submit Pen Name</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* 5. DIRECT EMAIL / SWAP PROPOSAL MODAL */}
      <SwapModal
        author={activeAuthorForSwap}
        onClose={() => setActiveAuthorForSwap(null)}
      />
    </div>
  );
}
