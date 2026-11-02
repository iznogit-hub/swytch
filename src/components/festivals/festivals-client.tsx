"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { Search, Globe2, Filter, SlidersHorizontal, MapPin, BookmarkCheck, Download } from "lucide-react";
import { FestivalGlobe } from "./festival-globe";
import { FestivalCard } from "./festival-card";
import { FestivalDrawer } from "./festival-drawer";
import { FESTIVAL_MONTHS } from "@/lib/festivals/constants";
import type { FestivalListItem, FestivalTier } from "@/lib/festivals/load";
import type { GlobePinMode } from "@/lib/festivals/cluster";
import type { VenuePin } from "@/lib/places/types";

interface FestivalsClientProps {
  initialFestivals: FestivalListItem[];
  venues?: VenuePin[];
  locale?: string;
}

const PAGE_SIZE = 24;

export function FestivalsClient({ initialFestivals, venues = [] }: FestivalsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedTiers, setSelectedTiers] = useState<FestivalTier[]>(["T1", "T2", "T3", "T4"]);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [sortBy, setSortBy] = useState<"tier" | "name" | "date" | "country">("tier");
  const [pinMode, setPinMode] = useState<GlobePinMode>("cluster");
  const [showVenues, setShowVenues] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeFestival, setActiveFestival] = useState<FestivalListItem | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    function loadSaved() {
      try {
        const raw = window.localStorage.getItem("ls-saved-festivals");
        setSavedIds(raw ? (JSON.parse(raw) as string[]) : []);
      } catch {
        setSavedIds([]);
      }
    }
    loadSaved();
    window.addEventListener("ls-festivals-updated", loadSaved);
    return () => window.removeEventListener("ls-festivals-updated", loadSaved);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryId = params.get("festival");
      if (queryId) {
        const target = initialFestivals.find((f) => f.id === queryId);
        if (target) setActiveFestival(target);
      }
    } catch {
      /* ignore */
    }
  }, [initialFestivals]);

  const countries = useMemo(() => Array.from(new Set(initialFestivals.map((row) => row.country))).sort(), [initialFestivals]);
  const languages = useMemo(() => Array.from(new Set(initialFestivals.map((row) => row.language))).sort(), [initialFestivals]);
  const genres = useMemo(() => {
    const set = new Set<string>();
    initialFestivals.forEach((row) => row.genres.forEach((genre) => set.add(genre.trim())));
    return Array.from(set).sort();
  }, [initialFestivals]);
  const formats = useMemo(() => {
    const set = new Set<string>();
    initialFestivals.forEach((row) => {
      if (row.format) set.add(row.format);
    });
    return Array.from(set).sort();
  }, [initialFestivals]);

  const filteredFestivals = useMemo(() => {
    const months = [...FESTIVAL_MONTHS];
    return initialFestivals
      .filter((row) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            row.name.toLowerCase().includes(q) ||
            row.city.toLowerCase().includes(q) ||
            row.country.toLowerCase().includes(q) ||
            row.description.toLowerCase().includes(q) ||
            (row.format ?? "").toLowerCase().includes(q) ||
            row.genres.some((genre) => genre.toLowerCase().includes(q));
          if (!matches) return false;
        }
        if (savedOnly && !savedIds.includes(row.id)) return false;
        if (selectedCountry !== "all" && row.country !== selectedCountry) return false;
        if (!selectedTiers.includes(row.tier)) return false;
        if (selectedGenre !== "all" && !row.genres.some((genre) => genre.toLowerCase().includes(selectedGenre.toLowerCase()))) return false;
        if (selectedLanguage !== "all" && !row.language.toLowerCase().includes(selectedLanguage.toLowerCase())) return false;
        if (selectedMonth === "tba" && row.month) return false;
        if (selectedMonth !== "all" && selectedMonth !== "tba" && row.month !== selectedMonth) return false;
        if (selectedFormat !== "all" && (row.format ?? "").toLowerCase() !== selectedFormat.toLowerCase()) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "tier") {
          const rank = { T1: 1, T2: 2, T3: 3, T4: 4 };
          return rank[a.tier] - rank[b.tier] || a.name.localeCompare(b.name);
        }
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "country") return a.country.localeCompare(b.country) || a.name.localeCompare(b.name);
        const mA = a.month ? months.indexOf(a.month as (typeof FESTIVAL_MONTHS)[number]) : 99;
        const mB = b.month ? months.indexOf(b.month as (typeof FESTIVAL_MONTHS)[number]) : 99;
        return mA - mB || a.name.localeCompare(b.name);
      });
  }, [initialFestivals, savedOnly, savedIds, searchQuery, selectedCountry, selectedTiers, selectedGenre, selectedLanguage, selectedMonth, selectedFormat, sortBy]);

  const upcoming = useMemo(() => {
    const now = new Date().getMonth();
    const soon = [FESTIVAL_MONTHS[now], FESTIVAL_MONTHS[(now + 1) % 12], FESTIVAL_MONTHS[(now + 2) % 12]];
    return initialFestivals.filter((row) => row.month && soon.includes(row.month as (typeof FESTIVAL_MONTHS)[number])).slice(0, 12);
  }, [initialFestivals]);

  const undatedCount = filteredFestivals.filter((row) => !row.month).length;
  const page = filteredFestivals.slice(0, visibleCount);

  function toggleTier(tier: FestivalTier) {
    setSelectedTiers((prev) => {
      if (prev.includes(tier)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== tier);
      }
      return [...prev, tier];
    });
    setVisibleCount(PAGE_SIZE);
  }

  function exportCSV() {
    const headers = ["ID", "Name", "City", "Country", "Dates", "Tier", "Language", "Genres", "Format", "Website"];
    const rows = filteredFestivals.map((f) => [
      `"${f.id.replace(/"/g, '""')}"`,
      `"${f.name.replace(/"/g, '""')}"`,
      `"${f.city.replace(/"/g, '""')}"`,
      `"${f.country.replace(/"/g, '""')}"`,
      `"${f.dates.replace(/"/g, '""')}"`,
      `"${f.tier}"`,
      `"${f.language.replace(/"/g, '""')}"`,
      `"${f.genres.join(", ").replace(/"/g, '""')}"`,
      `"${(f.format || "").replace(/"/g, '""')}"`,
      `"${f.url.replace(/"/g, '""')}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `festivals-tour-itinerary-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function resetFilters() {
    setSearchQuery("");
    setSelectedCountry("all");
    setSavedOnly(false);
    setSelectedTiers(["T1", "T2", "T3", "T4"]);
    setSelectedGenre("all");
    setSelectedLanguage("all");
    setSelectedMonth("all");
    setSelectedFormat("all");
    setVisibleCount(PAGE_SIZE);
  }

  const grouped = sortBy === "date";

  return (
    <div className="st-page">
      <header className="cb-mast mb-8">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="st-kicker">Festivals</span>
          <span className="text-xs font-mono font-bold px-2 py-0.5 bg-sky-500/15 text-sky-400 border border-sky-400/30 rounded">
            {initialFestivals.length} ON THE ROSTER
          </span>
        </div>
        <h1>
          Festivals
        </h1>
        <p className="cb-lede text-base sm:text-lg max-w-3xl leading-relaxed text-[var(--st-muted)]">
          Lit fairs, horror gatherings, speculative cons, and indie book events. {initialFestivals.length} gatherings are on this roster.
          Dates that are not filed stay under Dates TBA.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono pt-3 border-t-2 border-[var(--cb-line)]">
          <span className="font-bold uppercase tracking-wider">Tiers:</span>
          <span className="text-sky-500 dark:text-sky-400 font-bold">T1 Major</span>
          <span className="text-[var(--cb-gold)] font-bold">T2 Strong</span>
          <span className="text-purple-700 font-bold">T3 Niche</span>
          <span className="text-stone-600 font-bold">T4 Seed</span>
        </div>
      </header>

      {upcoming.length > 0 ? (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
            Upcoming
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
            {upcoming.map((fest) => (
              <div key={fest.id} className="min-w-[260px] snap-start">
                <FestivalCard festival={fest} isSelected={activeFestival?.id === fest.id} onSelect={setActiveFestival} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full p-5 border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 rounded-3xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)]">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/5 dark:border-white/10 gap-2">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-sky-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">Globe</span>
              </div>
              <span className="text-xs font-mono text-[var(--st-muted)]">{filteredFestivals.length} in view</span>
            </div>
            <FestivalGlobe
              festivals={filteredFestivals}
              venues={venues}
              showVenues={showVenues}
              selectedFestival={activeFestival}
              onSelectFestival={setActiveFestival}
              pinMode={pinMode}
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                [
                  ["cluster", "Clustered"],
                  ["majors", "T1–T2"],
                  ["all", "All pins"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPinMode(mode)}
                  className={`px-3 py-1 text-[11px] font-mono font-bold rounded-full border transition-all ${
                    pinMode === mode
                      ? "btn-ice"
                      : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowVenues((current) => !current)}
                className={`px-3 py-1 text-[11px] font-mono font-bold rounded-full border transition-all ${
                  showVenues
                    ? "bg-[var(--color-amber,#ff9b21)] text-black border-amber-500 font-bold"
                    : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10"
                }`}
                aria-pressed={showVenues}
              >
                Bookshops & libraries ({venues.length})
              </button>
            </div>
            {showVenues ? (
              <div className="mt-3 text-[11px] font-mono text-[var(--st-muted)]">
                <p>
                  Venue pins ©{" "}
                  <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline text-sky-400">
                    OpenStreetMap contributors
                  </a>
                  , ODbL.
                </p>
                <VenueShortlist venues={venues} festival={activeFestival} />
              </div>
            ) : null}
          </div>
          <div className="w-full mt-4 p-4 border border-[#ff9b21]/30 bg-[#ff9b21]/10 rounded-2xl backdrop-blur-xl">
            <p className="text-xs text-[var(--st-muted)] leading-relaxed">
              Daily Premiere still runs at 8:00 PM. This map is the live events roster beside it.
            </p>
            <Link href="/#premiere" className="mt-2 inline-block text-xs font-bold text-sky-500 dark:text-sky-400 underline">
              Tonight&apos;s stage →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="p-6 border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 rounded-3xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)] mb-6">
            <div className="relative mb-4">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--st-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search name, city, country, or genre…"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                <span className="flex items-center gap-1 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" /> Country
                </span>
                <select className="w-full py-2 px-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)]" value={selectedCountry} onChange={(event) => { setSelectedCountry(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                  <option value="all">All countries ({initialFestivals.length})</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                <span className="flex items-center gap-1 mb-1">
                  <Filter className="w-3.5 h-3.5 text-sky-400" /> Month
                </span>
                <select className="w-full py-2 px-3 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-[#140f0c] text-[var(--color-text)]" value={selectedMonth} onChange={(event) => { setSelectedMonth(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                  <option value="all">All months</option>
                  {FESTIVAL_MONTHS.map((month) => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                  <option value="tba">Dates TBA</option>
                </select>
              </label>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                Language
                <select className="mt-1 w-full py-1.5 px-2 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-[var(--cb-ink)]" value={selectedLanguage} onChange={(event) => { setSelectedLanguage(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                  <option value="all">All languages</option>
                  {languages.map((language) => (
                    <option key={language} value={language}>{language}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                Genre
                <select className="mt-1 w-full py-1.5 px-2 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-[var(--cb-ink)]" value={selectedGenre} onChange={(event) => { setSelectedGenre(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                  <option value="all">All genres</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                Format
                <select className="mt-1 w-full py-1.5 px-2 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-[var(--cb-ink)]" value={selectedFormat} onChange={(event) => { setSelectedFormat(event.target.value); setVisibleCount(PAGE_SIZE); }}>
                  <option value="all">All formats</option>
                  {formats.map((format) => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--st-muted)]">
                <span className="flex items-center gap-1 mb-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Sort
                </span>
                <select className="w-full py-1.5 px-2 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-[var(--cb-ink)]" value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}>
                  <option value="tier">Tier</option>
                  <option value="date">Month (Dates TBA last)</option>
                  <option value="name">Name</option>
                  <option value="country">Country</option>
                </select>
              </label>
            </div>

            <div className="mt-4 flex gap-1.5 flex-wrap">
              {(["T1", "T2", "T3", "T4"] as FestivalTier[]).map((tier) => {
                const active = selectedTiers.includes(tier);
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => toggleTier(tier)}
                    className={`flex-1 min-w-[50px] py-1 text-xs font-mono font-bold rounded border-2 ${active ? "bg-[var(--cb-line)] text-[var(--cb-paper)]" : "bg-[var(--cb-paper)] border-[var(--cb-line)] opacity-60"}`}
                  >
                    {tier}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSavedOnly(!savedOnly)}
                className={`px-3 py-1 text-xs font-mono font-bold rounded border-2 flex items-center justify-center gap-1.5 ${
                  savedOnly ? "btn-ice font-bold" : "border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)]"
                }`}
                aria-pressed={savedOnly}
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>Saved ({savedIds.length})</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 px-1 text-xs font-mono text-[var(--st-muted)] flex-wrap gap-2">
            <span>
              Showing <strong>{Math.min(visibleCount, filteredFestivals.length)}</strong> of {filteredFestivals.length}. Roster total {initialFestivals.length}. Dates TBA in this view: {undatedCount}.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={exportCSV}
                className="font-bold flex items-center gap-1 text-[var(--cb-gold)] hover:underline"
                title="Export currently filtered festival roster to CSV spreadsheet"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Itinerary (CSV)</span>
              </button>
              <button type="button" onClick={resetFilters} className="font-bold text-sky-500 dark:text-sky-400 underline">
                Reset
              </button>
            </div>
          </div>

          {filteredFestivals.length === 0 ? (
            <div className="p-8 border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 rounded-3xl backdrop-blur-xl text-center">
              <p className="font-bold mb-3 text-[var(--color-text)]">No events match these filters</p>
              <button type="button" onClick={resetFilters} className="btn-ice px-5 py-2 font-bold text-xs uppercase rounded-xl">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {grouped ? <MonthGroups rows={page} activeId={activeFestival?.id ?? null} onSelect={setActiveFestival} /> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {page.map((fest) => (
                    <FestivalCard key={fest.id} festival={fest} isSelected={activeFestival?.id === fest.id} onSelect={setActiveFestival} />
                  ))}
                </div>
              )}
              {visibleCount < filteredFestivals.length ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="w-full py-3 font-mono font-bold text-xs uppercase border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]"
                >
                  Load more
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <FestivalDrawer festivalId={activeFestival?.id ?? null} preview={activeFestival} onClose={() => setActiveFestival(null)} />
    </div>
  );
}

function VenueShortlist({ venues, festival }: { venues: VenuePin[]; festival: FestivalListItem | null }) {
  const pool = festival
    ? venues.filter((venue) => venue.country === festival.country && (!festival.city || venue.city === festival.city || venue.country === festival.country))
    : venues;
  const cityFirst = festival
    ? [...pool].sort((a, b) => Number(b.city === festival.city) - Number(a.city === festival.city))
    : pool;
  const rows = cityFirst.slice(0, 6);
  if (rows.length === 0) return <p className="mt-2">No venues filed for this view.</p>;
  return (
    <ul className="mt-2 space-y-1">
      {rows.map((venue) => (
        <li key={venue.id}>
          <span className="uppercase">{venue.category}</span> · {venue.name} · {venue.city}
          {venue.website ? (
            <>
              {" "}
              <a href={venue.website} target="_blank" rel="noopener noreferrer" className="underline">
                site
              </a>
            </>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function MonthGroups({
  rows,
  activeId,
  onSelect,
}: {
  rows: FestivalListItem[];
  activeId: string | null;
  onSelect: (festival: FestivalListItem) => void;
}) {
  const order = [...FESTIVAL_MONTHS, "TBA"];
  const buckets = new Map<string, FestivalListItem[]>();
  for (const row of rows) {
    const key = row.month && (FESTIVAL_MONTHS as readonly string[]).includes(row.month) ? row.month : "TBA";
    const list = buckets.get(key) ?? [];
    list.push(row);
    buckets.set(key, list);
  }
  return (
    <div className="space-y-6">
      {order.filter((key) => buckets.has(key)).map((key) => (
        <section key={key}>
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-sky-500 dark:text-sky-400">
            {key === "TBA" ? "Dates TBA" : key}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {buckets.get(key)?.map((fest) => (
              <FestivalCard key={fest.id} festival={fest} isSelected={activeId === fest.id} onSelect={onSelect} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
