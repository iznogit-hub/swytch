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
import type { DirectoryAuthor } from "@/lib/directory/load";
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
    <div className="cb-issue" style={{ maxWidth: 1200 }}>
      {toastMessage ? (
        <div className="mb-4 p-3.5 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-950 flex items-center justify-between text-xs font-mono font-bold shadow-[2px_2px_0_rgba(5,150,105,0.3)]" role="status">
          <span>✓ {toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="underline uppercase ml-2 text-[10px]">Dismiss</button>
        </div>
      ) : null}
      {/* 1. HERO SECTION */}
      <header className="cb-mast mb-8">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <p className="cb-kicker">Linker · AI Author Syndicates & Co-Op Stores</p>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] rounded">
            BEYOND BASIC BOOKCLICKER SWAPS
          </span>
          <SampleBadge />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <h1
              className="cb-issue-title text-4xl sm:text-5xl font-black mb-2"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              Linker
            </h1>
            <p className="cb-lede text-base sm:text-lg max-w-2xl leading-relaxed text-[var(--cb-ink-soft)]">
              Where independent authors join forces. Powered by AI matchmaking, Linker builds genuine author alliances:
              get instant collaborative pings for upcoming launches, and co-create multi-author Syndicate Stores with pooled readership.
            </p>
          </div>

          <button
            onClick={() => {
              setBuilderPrefill([]);
              setBuilderOpen(true);
            }}
            className="flex-shrink-0 flex items-center justify-center gap-2 py-3.5 px-6 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border-3 border-[var(--cb-line)] shadow-[4px_4px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
          >
            <Plus className="w-4 h-4" />
            <span>Found an Author Syndicate</span>
          </button>
        </div>

        {/* Live Metrics Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t-2 border-[var(--cb-line)] text-xs font-mono">
          <div className="p-3 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
            <span className="text-[10px] uppercase text-[var(--cb-ink-soft)] block">Active Guilds</span>
            <strong className="text-base text-[var(--cb-crimson)] font-bold">{publicSyndicates.length} Co-Op Stores</strong>
          </div>
          <div className="p-3 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
            <span className="text-[10px] uppercase text-[var(--cb-ink-soft)] block">Pooled Audience</span>
            <strong className="text-base text-[var(--cb-gold)] font-bold">83.7K Readers</strong>
          </div>
          <div className="p-3 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
            <span className="text-[10px] uppercase text-[var(--cb-ink-soft)] block">Synergy Engine</span>
            <strong className="text-base text-emerald-600 font-bold">98% Match Accuracy</strong>
          </div>
          <div className="p-3 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-panel)]">
            <span className="text-[10px] uppercase text-[var(--cb-ink-soft)] block">Live Collaboration</span>
            <strong className="text-base text-[var(--cb-ink)] font-bold">{publicPings.length} Active Pings</strong>
          </div>
        </div>
      </header>

      {/* 2. NAVIGATION TABS BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl shadow-[5px_5px_0_var(--cb-gutter)] mb-8">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab("stores")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-lg border-2 transition-all ${
              activeTab === "stores"
                ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink)] hover:bg-stone-200"
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Syndicate Stores ({publicSyndicates.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("pings")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-lg border-2 transition-all ${
              activeTab === "pings"
                ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink)] hover:bg-stone-200"
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Collab Pings ({publicPings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("radar")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-lg border-2 transition-all ${
              activeTab === "radar"
                ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
                : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink)] hover:bg-stone-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>AI Matchmaker Radar</span>
          </button>
        </div>

        {/* Quick Genre Filter */}
        {activeTab === "stores" && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-mono">
            <span className="text-[var(--cb-ink-soft)] font-bold mr-1">Filter:</span>
            {["all", "thriller", "dark fantasy", "sci-fi"].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-2.5 py-1 rounded border uppercase text-[10px] font-bold ${
                  selectedGenre === g
                    ? "bg-[var(--cb-gold)] text-black border-[var(--cb-line)]"
                    : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink-soft)]"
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
          <div className="mb-4 pb-2 border-b-2 border-[var(--cb-line)] flex items-center justify-between">
            <div>
              <h3
                className="text-2xl font-bold"
                style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
              >
                Live Collaborative Radar
              </h3>
              <p className="text-xs text-[var(--cb-ink-soft)]">
                Real-time pings from allied authors: ARC openings, promo countdown pushes, and co-op store invitations.
              </p>
            </div>
          </div>
          <PingFeed pings={publicPings} onActionClick={handlePingAction} />
        </section>
      )}

      {activeTab === "radar" && (
        <section className="mb-12">
          <div className="mb-4 pb-2 border-b-2 border-[var(--cb-line)]">
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              AI Author Matchmaker Radar
            </h3>
            <p className="text-xs text-[var(--cb-ink-soft)]">
              The AI analyzes tropes, reader pacing, and launch dates to calculate zero-conflict author partnerships.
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
