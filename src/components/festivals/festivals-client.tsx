"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Globe2, Sparkles, Filter, SlidersHorizontal, MapPin, Shield } from "lucide-react";
import { FestivalGlobe } from "./festival-globe";
import { FestivalCard } from "./festival-card";
import { FestivalDrawer } from "./festival-drawer";
import type { Festival, FestivalTier } from "@/lib/festivals/load";

interface FestivalsClientProps {
  initialFestivals: Festival[];
  locale?: string;
}

export function FestivalsClient({ initialFestivals, locale = "en" }: FestivalsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("United States"); // US-first default bias
  const [selectedTiers, setSelectedTiers] = useState<FestivalTier[]>(["T1", "T2", "T3", "T4"]);
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"tier" | "name" | "date" | "country">("tier");
  const [activeFestival, setActiveFestival] = useState<Festival | null>(null);

  // Extract available countries
  const countries = useMemo(() => {
    const list = Array.from(new Set(initialFestivals.map((f) => f.country)));
    // Put United States first, then India, United Kingdom, Canada, Australia, France, Ireland
    const priority = ["United States", "India", "United Kingdom", "Canada", "Australia", "France", "Ireland"];
    return list.sort((a, b) => {
      const pA = priority.indexOf(a);
      const pB = priority.indexOf(b);
      if (pA !== -1 && pB !== -1) return pA - pB;
      if (pA !== -1) return -1;
      if (pB !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [initialFestivals]);

  // Extract available genres
  const genres = useMemo(() => {
    const set = new Set<string>();
    initialFestivals.forEach((f) => {
      f.genres.forEach((g) => set.add(g.trim().toLowerCase()));
    });
    return Array.from(set).sort();
  }, [initialFestivals]);

  // Filtered and sorted festival rows
  const filteredFestivals = useMemo(() => {
    return initialFestivals
      .filter((f) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            f.name.toLowerCase().includes(q) ||
            f.city.toLowerCase().includes(q) ||
            f.country.toLowerCase().includes(q) ||
            f.description.toLowerCase().includes(q) ||
            f.genres.some((g) => g.toLowerCase().includes(q));
          if (!matches) return false;
        }

        // Country filter
        if (selectedCountry !== "all" && f.country !== selectedCountry) {
          return false;
        }

        // Tier filter
        if (!selectedTiers.includes(f.tier)) {
          return false;
        }

        // Genre filter
        if (selectedGenre !== "all") {
          const hasGenre = f.genres.some((g) =>
            g.toLowerCase().includes(selectedGenre)
          );
          if (!hasGenre) return false;
        }

        // Language filter
        if (selectedLanguage !== "all") {
          if (!f.language.toLowerCase().includes(selectedLanguage.toLowerCase())) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "tier") {
          const tierRank = { T1: 1, T2: 2, T3: 3, T4: 4 };
          const diff = tierRank[a.tier] - tierRank[b.tier];
          return diff !== 0 ? diff : a.name.localeCompare(b.name);
        }
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "country") return a.country.localeCompare(b.country);
        if (sortBy === "date") {
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const mA = a.month ? months.indexOf(a.month) : 99;
          const mB = b.month ? months.indexOf(b.month) : 99;
          return mA - mB || a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [initialFestivals, searchQuery, selectedCountry, selectedTiers, selectedGenre, selectedLanguage, sortBy]);

  function toggleTier(tier: FestivalTier) {
    setSelectedTiers((prev) => {
      if (prev.includes(tier)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((t) => t !== tier);
      }
      return [...prev, tier];
    });
  }

  return (
    <div className="cb-issue" style={{ maxWidth: 1200 }}>
      {/* 1. HERO SECTION */}
      <header className="cb-mast mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="cb-kicker">Worldwide Discovery Map · Comic Hall</span>
          <span className="text-xs font-mono font-bold px-2 py-0.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] rounded">
            2026–2027 ROSTER
          </span>
        </div>
        <h1
          className="cb-issue-title text-4xl sm:text-5xl font-black mb-3"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          Festivals for Book Authors Worldwide
        </h1>
        <p className="cb-lede text-base sm:text-lg max-w-3xl leading-relaxed text-[var(--cb-ink-soft)]">
          The curated discovery map of premier lit fairs, horror gatherings, speculative cons, and indie book conventions.
          Navigate T1 majors to grassroots indie seedbeds with verified author submission pathways.
        </p>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono pt-3 border-t-2 border-[var(--cb-line)]">
          <span className="font-bold uppercase tracking-wider text-[var(--cb-ink)]">Tiers:</span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--cb-crimson)] bg-red-950/10 text-[var(--cb-crimson)] font-bold">
            <span className="w-2 h-2 rounded-full bg-[var(--cb-crimson)]" /> T1 Major
          </span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-[var(--cb-gold)] bg-amber-950/10 text-[var(--cb-gold)] font-bold">
            <span className="w-2 h-2 rounded-full bg-[var(--cb-gold)]" /> T2 Strong
          </span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-purple-600 bg-purple-950/10 text-purple-600 font-bold">
            <span className="w-2 h-2 rounded-full bg-purple-600" /> T3 Niche
          </span>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-stone-500 bg-stone-900/10 text-stone-600 dark:text-stone-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-stone-500" /> T4 Seed
          </span>

          <span className="hidden sm:inline text-stone-400">|</span>

          <span className="font-bold uppercase tracking-wider text-[var(--cb-ink)]">Chroma:</span>
          <span className="text-[11px] text-[var(--cb-ink-soft)]">English (Crimson) · Multilingual (Gold) · French (Violet)</span>
        </div>
      </header>

      {/* 2. MAIN INTERACTIVE SECTION: GLOBE + DIRECTORY FILTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        {/* Globe Column */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full p-4 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl shadow-[6px_6px_0_var(--cb-gutter)]">
            <div className="flex items-center justify-between mb-3 pb-2 border-b-2 border-[var(--cb-line)]">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[var(--cb-crimson)]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Interactive Globe
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--cb-ink-soft)]">
                {filteredFestivals.length} active markers
              </span>
            </div>

            <FestivalGlobe
              festivals={filteredFestivals}
              selectedFestival={activeFestival}
              onSelectFestival={(fest) => setActiveFestival(fest)}
            />

            <div className="mt-3 pt-2 border-t border-[var(--cb-line)] flex items-center justify-between text-[11px] font-mono text-[var(--cb-ink-soft)]">
              <span>Default Camera: North America (US-First)</span>
              <button
                onClick={() => setSelectedCountry("all")}
                className="hover:underline font-bold text-[var(--cb-crimson)]"
              >
                Reset Camera
              </button>
            </div>
          </div>

          {/* Premiere Night Callout Card */}
          <div className="w-full mt-4 p-4 border-2 border-dashed border-[var(--cb-crimson)] bg-[var(--cb-caption)] rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-[var(--cb-crimson)]" />
              <strong className="text-xs font-bold uppercase tracking-wider font-mono">
                Companion to Daily Premiere
              </strong>
            </div>
            <p className="text-xs text-[var(--cb-ink-soft)] leading-relaxed">
              Every night at 8:00 PM, loyalties.space broadcasts author premieres paired with these festival genres.
            </p>
            <Link
              href="/premiere"
              className="mt-2 inline-block text-xs font-bold text-[var(--cb-crimson)] underline hover:opacity-80"
            >
              Tune in to tonight's Daily Premiere stage →
            </Link>
          </div>
        </div>

        {/* Directory & Filters Column */}
        <div className="lg:col-span-7">
          {/* Controls Bar */}
          <div className="p-5 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl shadow-[5px_5px_0_var(--cb-gutter)] mb-6">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--cb-ink-soft)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by festival name, city, country, or genre keyword..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-sm font-sans focus:outline-none focus:border-[var(--cb-crimson)] shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[var(--cb-ink-soft)] hover:text-[var(--cb-crimson)]"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Country Selector Tabs (US-First bias) */}
            <div className="mb-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Territory Filter
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedCountry("all")}
                  className={`px-3 py-1 text-xs font-bold rounded border-2 transition-all ${
                    selectedCountry === "all"
                      ? "bg-[var(--cb-crimson)] text-[var(--cb-bone)] border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                      : "bg-[var(--cb-paper)] border-[var(--cb-line)] hover:bg-stone-200 text-[var(--cb-ink)]"
                  }`}
                >
                  All Territories ({initialFestivals.length})
                </button>
                {countries.map((country) => {
                  const count = initialFestivals.filter((f) => f.country === country).length;
                  const isActive = selectedCountry === country;
                  return (
                    <button
                      key={country}
                      onClick={() => setSelectedCountry(country)}
                      className={`px-3 py-1 text-xs font-bold rounded border-2 transition-all ${
                        isActive
                          ? "bg-[var(--cb-crimson)] text-[var(--cb-bone)] border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                          : "bg-[var(--cb-paper)] border-[var(--cb-line)] hover:bg-stone-200 text-[var(--cb-ink)]"
                      }`}
                    >
                      {country} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tier & Sort Filters Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--cb-line)]">
              {/* Tiers Multi-select */}
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mb-2 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  Festival Tiers (Multi-Select)
                </div>
                <div className="flex gap-1.5">
                  {(["T1", "T2", "T3", "T4"] as FestivalTier[]).map((tier) => {
                    const active = selectedTiers.includes(tier);
                    return (
                      <button
                        key={tier}
                        onClick={() => toggleTier(tier)}
                        className={`flex-1 py-1 text-xs font-mono font-bold rounded border-2 transition-all text-center ${
                          active
                            ? "bg-[var(--cb-line)] text-[var(--cb-paper)] border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                            : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink-soft)] opacity-60"
                        }`}
                      >
                        {tier}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sort Selector */}
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mb-2 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Sort Order
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full py-1.5 px-3 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono font-bold text-[var(--cb-ink)] focus:outline-none"
                >
                  <option value="tier">Sort by Tier (T1 Major → T4 Seed)</option>
                  <option value="date">Sort by Month & Date</option>
                  <option value="name">Sort by Name (A-Z)</option>
                  <option value="country">Sort by Country</option>
                </select>
              </div>
            </div>

            {/* Genre Quick Filter Chips */}
            <div className="mt-4 pt-3 border-t border-[var(--cb-line)]">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mb-2">
                Genre Spotlight
              </div>
              <div className="flex flex-wrap gap-1">
                <button
                  onClick={() => setSelectedGenre("all")}
                  className={`px-2 py-0.5 text-[11px] font-mono rounded border ${
                    selectedGenre === "all"
                      ? "bg-[var(--cb-gold)] text-black border-[var(--cb-line)] font-bold"
                      : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink-soft)]"
                  }`}
                >
                  All Genres
                </button>
                {["dark fantasy", "horror", "thriller", "general lit", "comics-anime", "sci-fi"].map((g) => {
                  const isActive = selectedGenre === g;
                  return (
                    <button
                      key={g}
                      onClick={() => setSelectedGenre(isActive ? "all" : g)}
                      className={`px-2 py-0.5 text-[11px] font-mono rounded border uppercase ${
                        isActive
                          ? "bg-[var(--cb-gold)] text-black border-[var(--cb-line)] font-bold"
                          : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink-soft)] hover:bg-stone-200"
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between mb-4 px-1 text-xs font-mono text-[var(--cb-ink-soft)]">
            <span>
              Showing <strong>{filteredFestivals.length}</strong> of {initialFestivals.length} conventions
            </span>
            {selectedCountry !== "all" && (
              <span className="font-bold text-[var(--cb-crimson)]">
                Filtered: {selectedCountry}
              </span>
            )}
          </div>

          {/* 3. DENSE OTT-STYLE CARD GRID */}
          {filteredFestivals.length === 0 ? (
            <div className="p-8 border-3 border-dashed border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-xl text-center">
              <p className="font-bold text-base mb-1">No festivals match your current filter</p>
              <p className="text-xs text-[var(--cb-ink-soft)] mb-4">
                Try clearing your search query or selecting "All Territories".
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCountry("all");
                  setSelectedTiers(["T1", "T2", "T3", "T4"]);
                  setSelectedGenre("all");
                }}
                className="px-4 py-2 bg-[var(--cb-crimson)] text-white font-bold text-xs uppercase tracking-wider rounded border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredFestivals.map((fest) => (
                <FestivalCard
                  key={fest.id}
                  festival={fest}
                  isSelected={activeFestival?.id === fest.id}
                  onSelect={(f) => setActiveFestival(f)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. DETAIL DRAWER / BOTTOM SHEET */}
      <FestivalDrawer
        festival={activeFestival}
        onClose={() => setActiveFestival(null)}
      />
    </div>
  );
}
