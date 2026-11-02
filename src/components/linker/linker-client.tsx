"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Store, Bell, Sparkles, Plus, Zap, Users, ShieldCheck, Flame, ArrowRight } from "lucide-react";
import { SyndicateStoreCard } from "./syndicate-store-card";
import { PingFeed } from "./ping-feed";
import { MatchmakerRadar } from "./matchmaker-radar";
import { SyndicateBuilderModal } from "./syndicate-builder-modal";
import { SwapModal } from "@/components/directory/swap-modal";
import type { SyndicateStore, SyndicatePing, AIMatchRecommendation } from "@/lib/linker/load";
import type { DirectoryAuthor } from "@/lib/directory/types";
import { SampleBadge } from "@/components/ui/sample-badge";
import { usePenSeparation } from "@/components/shell/pen-separation";
import { keepOneHouse, namesAjGhost, penHouse, textNamesBothHouses, type HouseTag } from "@/lib/pen-names";

interface LinkerClientProps {
  syndicates: SyndicateStore[];
  pings: SyndicatePing[];
  matches: AIMatchRecommendation[];
  authors: DirectoryAuthor[];
  locale?: string;
}

export function LinkerClient({
  syndicates,
  pings,
  matches,
  authors,
  locale = "en",
}: LinkerClientProps) {
  const [activeTab, setActiveTab] = useState<"stores" | "pings" | "radar">("stores");
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderPrefill, setBuilderPrefill] = useState<string[]>([]);
  const [activeAuthorForSwap, setActiveAuthorForSwap] = useState<DirectoryAuthor | null>(null);
  const [customSyndicates, setCustomSyndicates] = useState<SyndicateStore[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { setAjGhostOnPage } = usePenSeparation();

  useEffect(() => {
    function loadCustom() {
      try {
        const raw = window.localStorage.getItem("ls-custom-syndicates");
        setCustomSyndicates(raw ? JSON.parse(raw) : []);
      } catch {
        setCustomSyndicates([]);
      }
    }
    loadCustom();
    window.addEventListener("ls-syndicates-updated", loadCustom);
    return () => window.removeEventListener("ls-syndicates-updated", loadCustom);
  }, []);

  const mergedSyndicates = useMemo(
    () => [...customSyndicates, ...syndicates],
    [customSyndicates, syndicates]
  );

  const publicSyndicates = useMemo(
    () =>
      keepOneHouse(mergedSyndicates, (store): HouseTag => {
        const names = store.authors.map((author) => author.penName).join(" ");
        if (textNamesBothHouses(names)) return "both";
        return penHouse(names);
      }),
    [mergedSyndicates]
  );
  const publicPings = useMemo(
    () => keepOneHouse(pings, (ping): HouseTag => penHouse(ping.authorName)),
    [pings]
  );
  const publicMatches = useMemo(
    () =>
      keepOneHouse(matches, (match): HouseTag => {
        const blob = `${match.author1} ${match.author2}`;
        if (textNamesBothHouses(blob)) return "both";
        return penHouse(blob);
      }),
    [matches]
  );

  useEffect(() => {
    const aj =
      publicSyndicates.some((store) => store.authors.some((author) => namesAjGhost(author.penName))) ||
      publicPings.some((ping) => namesAjGhost(ping.authorName)) ||
      publicMatches.some((match) => namesAjGhost(`${match.author1} ${match.author2}`));
    setAjGhostOnPage(aj);
    return () => setAjGhostOnPage(false);
  }, [publicMatches, publicPings, publicSyndicates, setAjGhostOnPage]);

  const filteredSyndicates = useMemo(() => {
    if (selectedGenre === "all") return publicSyndicates;
    return publicSyndicates.filter((store) => store.genre.toLowerCase().includes(selectedGenre.toLowerCase()));
  }, [publicSyndicates, selectedGenre]);

  function handleCollaborateMatch(match: AIMatchRecommendation) {
    setBuilderPrefill([match.author1, match.author2]);
    setBuilderOpen(true);
  }

  function handlePingAction(ping: SyndicatePing) {
    // Find matching author by slug or name
    const foundAuthor =
      authors.find((a) => a.slug === ping.actionTarget || a.penName === ping.authorName) ||
      authors[0];
    if (foundAuthor) {
      setActiveAuthorForSwap(foundAuthor);
    } else {
      setToastMessage(`Collaboration response sent to ${ping.authorName} for "${ping.title}"`);
      setTimeout(() => setToastMessage(null), 5000);
    }
  }

  return (
    <div className="st-page" style={{ maxWidth: 1200 }}>
      {toastMessage ? (
        <div className="mb-4 p-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 backdrop-blur-xl flex items-center justify-between text-xs font-mono font-bold shadow-sm" role="status">
          <span>✓ {toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="underline uppercase ml-2 text-[10px] hover:text-emerald-400">Dismiss</button>
        </div>
      ) : null}
      {/* 1. HERO SECTION */}
      <header className="st-card mb-8 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="cyber-chip">
            // AUTHOR SYNDICATES & ALLIANCES
          </span>
          <SampleBadge />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-black mb-3 tracking-tight"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              Linker
            </h1>
            <p className="text-base sm:text-lg max-w-2xl leading-relaxed text-[var(--st-muted)]">
              Where independent authors join forces. Linker builds author alliances:
              get instant collaborative pings for upcoming launches, and co-create multi-author Syndicate Stores with pooled readership.
            </p>
          </div>

          <button
            onClick={() => {
              setBuilderPrefill([]);
              setBuilderOpen(true);
            }}
            className="btn-ice flex-shrink-0 flex items-center justify-center gap-2 py-3 px-6 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl"
          >
            <Plus className="w-4 h-4" />
            <span>Found an Author Syndicate</span>
          </button>
        </div>

        {/* Live Metrics Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-black/5 dark:border-white/10 text-xs font-mono">
          <div className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
            <span className="text-[10px] uppercase text-[var(--st-muted)] block tracking-wider">// Active Guilds</span>
            <strong className="text-base text-sky-500 dark:text-sky-400 font-bold">{publicSyndicates.length} Co-Op Stores</strong>
          </div>
          <div className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
            <span className="text-[10px] uppercase text-[var(--st-muted)] block tracking-wider">// Pooled Audience</span>
            <strong className="text-base font-bold text-[var(--color-amber,#ff9b21)]">Sovereign Readership</strong>
          </div>
          <div className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
            <span className="text-[10px] uppercase text-[var(--st-muted)] block tracking-wider">// Synergy Engine</span>
            <strong className="text-base font-bold text-sky-500 dark:text-sky-400">90s Cyber Match</strong>
          </div>
          <div className="p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
            <span className="text-[10px] uppercase text-[var(--st-muted)] block tracking-wider">// Live Collaboration</span>
            <strong className="text-base font-bold text-[var(--color-text)]">{publicPings.length} Active Pings</strong>
          </div>
        </div>
      </header>

      {/* 2. NAVIGATION TABS BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 border border-black/5 dark:border-white/10 apple-glass bg-[#fbf9f4]/80 dark:bg-[#080504]/80 backdrop-blur-xl rounded-2xl shadow-sm mb-8">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab("stores")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all ${
              activeTab === "stores"
                ? "btn-ice"
                : "text-[var(--st-muted)] hover:text-[var(--color-text)] hover:bg-white/50 dark:hover:bg-white/5"
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Syndicate Stores ({publicSyndicates.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("pings")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all ${
              activeTab === "pings"
                ? "btn-ice"
                : "text-[var(--st-muted)] hover:text-[var(--color-text)] hover:bg-white/50 dark:hover:bg-white/5"
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Collab Pings ({publicPings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("radar")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all ${
              activeTab === "radar"
                ? "btn-ice"
                : "text-[var(--st-muted)] hover:text-[var(--color-text)] hover:bg-white/50 dark:hover:bg-white/5"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Matchmaker Radar</span>
          </button>
        </div>

        {/* Quick Genre Filter */}
        {activeTab === "stores" && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-mono px-2">
            <span className="text-[var(--st-muted)] font-bold mr-1">// FILTER:</span>
            {["all", "thriller", "dark fantasy", "sci-fi"].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-3 py-1 rounded-full uppercase text-[10px] font-bold transition-all ${
                  selectedGenre === g
                    ? "bg-[var(--color-amber,#ff9b21)] text-black shadow-sm font-bold"
                    : "border border-black/10 dark:border-white/10 text-[var(--st-muted)] hover:border-sky-400/40"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. TAB VIEWS */}
      {activeTab === "stores" && (
        <section className="space-y-6 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSyndicates.map((syndicate) => (
              <SyndicateStoreCard key={syndicate.id} syndicate={syndicate} />
            ))}
          </div>
        </section>
      )}

      {activeTab === "pings" && (
        <section className="mb-12">
          <div className="mb-4 pb-2 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
            <div>
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--font-display, var(--st-font))" }}
              >
                Live Collaborative Radar
              </h2>
              <p className="text-xs text-[var(--st-muted)]">
                Real-time pings from allied authors: ARC openings, promo countdown pushes, and co-op store invitations.
              </p>
            </div>
          </div>
          <PingFeed pings={publicPings} onActionClick={handlePingAction} />
        </section>
      )}

      {activeTab === "radar" && (
        <section className="mb-12">
          <div className="mb-4 pb-2 border-b border-black/10 dark:border-white/10">
            <h2
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              Author Matchmaker Radar
            </h2>
            <p className="text-xs text-[var(--st-muted)]">
              The desk lines up tropes, pacing, and launch dates so two lists do not collide.
            </p>
          </div>
          <MatchmakerRadar matches={publicMatches} onCollaborate={handleCollaborateMatch} />
        </section>
      )}

      {/* 4. SYNDICATE BUILDER MODAL */}
      <SyndicateBuilderModal
        isOpen={builderOpen}
        onClose={() => setBuilderOpen(false)}
        prefillAuthors={builderPrefill}
      />

      {/* 5. DIRECT SWAP PROPOSAL MODAL */}
      <SwapModal
        author={activeAuthorForSwap}
        onClose={() => setActiveAuthorForSwap(null)}
      />
    </div>
  );
}
