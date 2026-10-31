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
    <div className="cb-issue" style={{ maxWidth: 1200 }}>
      <header className="cb-mast mb-8">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <p className="cb-kicker">Directory</p>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[var(--cb-crimson)] text-[var(--cb-bone)] rounded">
            {result.catalogTotal.toLocaleString()} PUBLIC LISTINGS
          </span>
        </div>
        <h1 className="cb-issue-title text-4xl sm:text-5xl font-black mb-3" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
          Directory
        </h1>
        <p className="cb-lede text-base sm:text-lg max-w-3xl leading-relaxed text-[var(--cb-ink-soft)]">
          Authors, festival desks, illustrators, publishers, book clubs, editors, bookshops, and agents.
          Contact goes through a form or a site. The house does not print inbox addresses.
        </p>
        <div className="mt-4 p-3 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono text-[var(--cb-ink-soft)] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              <strong>House rule:</strong> write to people one at a time, through the contact path on the card.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOutreachOpen(!outreachOpen)}
              className="px-3 py-1.5 bg-[var(--cb-panel)] text-[var(--cb-ink)] font-mono text-xs font-bold uppercase rounded border-2 border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
            >
              Notes sent ({sentSwaps.length})
            </button>
            <Link href="/netherfiend/authors/apply" className="text-xs font-bold text-[var(--cb-crimson)] underline">
              Apply to list your pen name →
            </Link>
          </div>
        </div>
        {outreachOpen ? (
          <div className="mt-4 p-4 rounded-xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[4px_4px_0_var(--cb-gutter)]">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--cb-line)] mb-3">
              <h3 className="font-bold text-sm font-mono uppercase text-[var(--cb-crimson)]">Notes on this device ({sentSwaps.length})</h3>
              <button type="button" onClick={() => setOutreachOpen(false)} className="text-xs underline font-mono">
                Close
              </button>
            </div>
            {sentSwaps.length === 0 ? (
              <p className="text-xs text-[var(--cb-ink-soft)] font-mono">No notes yet.</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {sentSwaps.map((swap, index) => (
                  <div key={swap.id || index} className="p-2.5 rounded border border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono">
                    <strong>To: {swap.recipientPenName}</strong>
                    <div className="text-[11px] text-[var(--cb-ink-soft)]">
                      Your book: {swap.senderBook} · {swap.proposedDate}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </header>

      <div className="p-5 border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-2xl shadow-[5px_5px_0_var(--cb-gutter)] mb-8">
        <form
          action="/directory"
          method="get"
          className="relative mb-4"
          onSubmit={(event) => {
            event.preventDefault();
            router.push(hrefFor({ category, genre, q: draft, page: 1 }));
          }}
        >
          {category !== "all" ? <input type="hidden" name="category" value={category} /> : null}
          {genre !== "all" ? <input type="hidden" name="genre" value={genre} /> : null}
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--cb-ink-soft)]" />
          <input
            type="search"
            name="q"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Search name, place, genre, or festival…"
            className="w-full pl-10 pr-24 py-2.5 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-sm focus:outline-none focus:border-[var(--cb-crimson)]"
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-mono font-bold bg-[var(--cb-crimson)] text-white rounded">
            Search
          </button>
        </form>

        <div className="mb-4">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] block mb-2">Desk</span>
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
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] block mb-2">Genre</span>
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

        <p className="pt-3 border-t border-[var(--cb-line)] text-xs font-mono text-[var(--cb-ink-soft)]">
          Showing <strong>{start}</strong>–<strong>{end}</strong> of <strong>{result.total.toLocaleString()}</strong>
          . Directory total {result.catalogTotal.toLocaleString()}.
        </p>
      </div>

      {result.entries.length === 0 ? (
        <div className="p-8 border-3 border-dashed border-[var(--cb-line)] bg-[var(--cb-panel)] rounded-xl text-center mb-12">
          <p className="font-bold text-base mb-3">No listings matched</p>
          <Link href="/directory" className="px-4 py-2 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase rounded border-2 border-[var(--cb-line)]">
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
            className={`px-4 py-2 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] font-bold ${result.page <= 1 ? "pointer-events-none opacity-40" : ""}`}
            aria-disabled={result.page <= 1}
          >
            Prev
          </Link>
          <span>
            Page {result.page} of {result.pageCount}
          </span>
          <Link
            href={hrefFor({ category, genre, q: query, page: Math.min(result.pageCount, result.page + 1) })}
            className={`px-4 py-2 border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] font-bold ${result.page >= result.pageCount ? "pointer-events-none opacity-40" : ""}`}
            aria-disabled={result.page >= result.pageCount}
          >
            Next
          </Link>
        </nav>
      ) : null}

      <section className="mb-12 p-6 sm:p-8 rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-caption)] shadow-[6px_6px_0_var(--cb-gutter)] flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[var(--cb-gold)]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--cb-gold)]">House list</span>
          </div>
          <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
            List a pen name
          </h3>
          <p className="text-xs sm:text-sm text-[var(--cb-ink-soft)] max-w-xl">
            The public directory keeps a card for authors who ask to be listed.
          </p>
        </div>
        <Link
          href="/netherfiend/authors/apply"
          className="flex-shrink-0 flex items-center gap-2 py-3.5 px-6 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border-3 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)]"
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
      className={`px-3 py-1 text-xs font-mono font-bold rounded-lg border-2 ${
        active
          ? "bg-[var(--cb-crimson)] text-white border-[var(--cb-line)] shadow-[2px_2px_0_var(--cb-gutter)]"
          : "bg-[var(--cb-paper)] border-[var(--cb-line)] text-[var(--cb-ink)]"
      }`}
      scroll={false}
    >
      {children}
    </Link>
  );
}
