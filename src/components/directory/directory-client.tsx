"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import { AuthorCard } from "./author-card";
import { SwapModal } from "./swap-modal";
import type { DirectoryAuthor, DirectoryFacet, DirectoryPage } from "@/lib/directory/types";
import { namesAjGhost } from "@/lib/pen-names";
import { usePenSeparation } from "@/components/shell/pen-separation";

interface DirectoryClientProps {
  result: DirectoryPage;
  category: string;
  genre: string;
  query: string;
  locale?: string;
}

function hrefFor(next: { category?: string; genre?: string; q?: string; page?: number }) {
  const params = new URLSearchParams();
  const category = next.category ?? "all";
  const genre = next.genre ?? "all";
  const q = next.q?.trim() ?? "";
  const page = next.page ?? 1;
  if (category && category !== "all") params.set("category", category);
  if (genre && genre !== "all") params.set("genre", genre);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/directory?${query}` : "/directory";
}

export function DirectoryClient({ result, category, genre, query }: DirectoryClientProps) {
  const router = useRouter();
  const [draft, setDraft] = useState(query);
  const [activeAuthor, setActiveAuthor] = useState<DirectoryAuthor | null>(null);
  const [sentSwaps, setSentSwaps] = useState<{ id?: string; recipientPenName?: string; senderBook?: string; proposedDate?: string }[]>([]);
  const [outreachOpen, setOutreachOpen] = useState(false);
  const { setAjGhostOnPage } = usePenSeparation();

  useEffect(() => {
    setDraft(query);
  }, [query]);

  useEffect(() => {
    function loadSwaps() {
      try {
        const raw = window.localStorage.getItem("ls-sent-swaps");
        setSentSwaps(raw ? JSON.parse(raw) : []);
      } catch {
        setSentSwaps([]);
      }
    }
    loadSwaps();
    window.addEventListener("ls-swaps-updated", loadSwaps);
    return () => window.removeEventListener("ls-swaps-updated", loadSwaps);
  }, []);

  useEffect(() => {
    setAjGhostOnPage(result.entries.some((author) => namesAjGhost(author.penName)));
    return () => setAjGhostOnPage(false);
  }, [result.entries, setAjGhostOnPage]);

  const start = result.total === 0 ? 0 : (result.page - 1) * result.pageSize + 1;
  const end = Math.min(result.total, result.page * result.pageSize);

  return (
    <div className="st-page">
      <header className="st-card mb-8 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="cyber-chip">
            // DIRECTORY
          </span>
          <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-300">
            {result.catalogTotal.toLocaleString()} PUBLIC LISTINGS
          </span>
        </div>
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-black mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-display, var(--st-font))" }}
        >
          Directory
        </h1>
        <p className="text-base sm:text-lg max-w-3xl leading-relaxed text-[var(--st-muted)]">
          Authors, festival desks, illustrators, publishers, book clubs, editors, bookshops, and agents.
          Contact goes through a form or a site. The house does not print inbox addresses.
        </p>
        <div className="mt-5 p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-xs font-mono text-[var(--st-muted)] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400 flex-shrink-0" />
            <span>
              <strong className="text-[var(--color-text)]">House rule:</strong> write to people one at a time, through the contact path on the card.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOutreachOpen(!outreachOpen)}
              className="px-3.5 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 text-[var(--color-text)] font-mono text-xs font-bold uppercase hover:bg-sky-500/10 transition-colors"
            >
              Notes sent ({sentSwaps.length})
            </button>
            <Link href="/netherfiend/authors/apply" className="text-xs font-bold text-sky-500 dark:text-sky-400 hover:underline">
              Apply to list your pen name →
            </Link>
          </div>
        </div>
        {outreachOpen ? (
          <div className="mt-4 p-5 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-sm">
            <div className="flex items-center justify-between pb-2 border-b border-black/5 dark:border-white/10 mb-3">
              <h3 className="font-bold text-sm font-mono uppercase text-sky-500 dark:text-sky-400">// Notes on this device ({sentSwaps.length})</h3>
              <button type="button" onClick={() => setOutreachOpen(false)} className="text-xs underline font-mono text-[var(--st-muted)]">
                Close
              </button>
            </div>
            {sentSwaps.length === 0 ? (
              <p className="text-xs text-[var(--st-muted)] font-mono">No notes yet.</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {sentSwaps.map((swap, index) => (
                  <div key={swap.id || index} className="p-3 rounded-2xl border border-black/5 dark:border-white/5 bg-white/50 dark:bg-white/5 text-xs font-mono">
                    <strong className="text-[var(--color-text)]">To: {swap.recipientPenName}</strong>
                    <div className="text-[11px] text-[var(--st-muted)]">
                      Your book: {swap.senderBook} · {swap.proposedDate}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </header>

      <div className="p-6 border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 rounded-3xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)] mb-8">
        <form
          action="/directory"
          method="get"
          className="relative mb-5"
          onSubmit={(event) => {
            event.preventDefault();
            router.push(hrefFor({ category, genre, q: draft, page: 1 }));
          }}
        >
          {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
          {genre !== "all" ? <input type="hidden" name="genre" value={genre} /> : null}
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--st-muted)]" />
          <input
            type="search"
            name="q"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Search name, place, genre, or festival…"
            className="w-full pl-10 pr-24 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400"
          />
          <button type="submit" className="btn-ice absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 text-xs font-mono font-bold rounded-xl">
            Search
          </button>
        </form>

        <div className="mb-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--st-muted)] block mb-2">// DESK</span>
          <div className="flex flex-wrap gap-1.5">
            <FilterLink active={category === "all"} href={hrefFor({ category: "all", genre, q: query })}>
              All desks
            </FilterLink>
            {result.categories.map((item) => (
              <FilterLink key={item.id} active={category === item.id} href={hrefFor({ category: item.id, genre, q: query })}>
                {item.label} ({item.count.toLocaleString()})
              </FilterLink>
            ))}
          </div>
        </div>

        <div className="mb-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--st-muted)] block mb-2">// GENRE</span>
          <div className="flex flex-wrap gap-1.5">
            <FilterLink active={genre === "all"} href={hrefFor({ category, genre: "all", q: query })}>
              All genres
            </FilterLink>
            {result.genres.map((item: DirectoryFacet) => (
              <FilterLink key={item.id} active={genre === item.id} href={hrefFor({ category, genre: item.id, q: query })}>
                {item.label}
              </FilterLink>
            ))}
          </div>
        </div>

        <p className="pt-3 border-t border-black/5 dark:border-white/10 text-xs font-mono text-[var(--st-muted)]">
          Showing <strong>{start}</strong>–<strong>{end}</strong> of <strong>{result.total.toLocaleString()}</strong>
          . Directory total {result.catalogTotal.toLocaleString()}.
        </p>
      </div>

      {result.entries.length === 0 ? (
        <div className="p-8 border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 rounded-3xl backdrop-blur-xl text-center mb-12">
          <p className="font-bold text-base mb-3 text-[var(--color-text)]">No listings matched</p>
          <Link href="/directory" className="btn-ice px-5 py-2 font-mono font-bold text-xs uppercase rounded-xl">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {result.entries.map((author) => (
            <AuthorCard key={author.id} author={author} onConnect={setActiveAuthor} />
          ))}
        </div>
      )}

      {result.pageCount > 1 ? (
        <nav className="mb-12 flex items-center justify-between gap-3 text-xs font-mono" aria-label="Directory pages">
          <Link
            href={hrefFor({ category, genre, q: query, page: Math.max(1, result.page - 1) })}
            className={`px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 font-bold ${result.page <= 1 ? "pointer-events-none opacity-40" : "hover:bg-sky-500/10"}`}
            aria-disabled={result.page <= 1}
          >
            Prev
          </Link>
          <span className="text-[var(--st-muted)]">
            Page {result.page} of {result.pageCount}
          </span>
          <Link
            href={hrefFor({ category, genre, q: query, page: Math.min(result.pageCount, result.page + 1) })}
            className={`px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 font-bold ${result.page >= result.pageCount ? "pointer-events-none opacity-40" : "hover:bg-sky-500/10"}`}
            aria-disabled={result.page >= result.pageCount}
          >
            Next
          </Link>
        </nav>
      ) : null}

      <section className="mb-12 p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-500 dark:text-sky-400">// House List</span>
          </div>
          <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--font-display, var(--st-font))" }}>
            List a pen name
          </h2>
          <p className="text-xs sm:text-sm text-[var(--st-muted)] max-w-xl">
            The public directory keeps a card for authors who ask to be listed.
          </p>
        </div>
        <Link
          href="/netherfiend/authors/apply"
          className="btn-ice flex-shrink-0 flex items-center gap-2 py-3.5 px-6 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl"
        >
          <span>Submit pen name</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      <SwapModal author={activeAuthor} onClose={() => setActiveAuthor(null)} />
    </div>
  );
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`px-3 py-1.5 text-xs font-mono font-bold rounded-full border transition-all ${
        active
          ? "btn-ice"
          : "border-black/10 dark:border-white/10 bg-white/50 dark:bg-white/5 text-[var(--st-muted)] hover:bg-sky-500/10 hover:text-[var(--color-text)]"
      }`}
      scroll={false}
    >
      {children}
    </Link>
  );
}
