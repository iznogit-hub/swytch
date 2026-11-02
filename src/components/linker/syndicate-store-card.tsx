"use client";

import React from "react";
import Link from "next/link";
import { Users, Sparkles, Tag, ArrowRight, Store, Shield } from "lucide-react";
import type { SyndicateStore } from "@/lib/linker/load";
import { SampleBadge } from "@/components/ui/sample-badge";

interface SyndicateStoreCardProps {
  syndicate: SyndicateStore;
}

export function SyndicateStoreCard({ syndicate }: SyndicateStoreCardProps) {
  const featuredBundle = syndicate.bundles[0];

  return (
    <article className="flex flex-col justify-between p-6 sm:p-7 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)] hover:border-sky-500/40 hover:shadow-[0_12px_40px_rgba(56,189,248,0.2)] transition-all">
      <div>
        {/* Top Header: Genre & Combined Reach */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <span className="cyber-chip">
            {syndicate.genre}
          </span>
          <SampleBadge />
          <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-300">
            <Users className="w-3.5 h-3.5 text-sky-400" />
            {syndicate.combinedSubscribers}
          </span>
        </div>

        {/* Syndicate Name & Tagline */}
        <h2
          className="text-2xl font-bold leading-tight text-[var(--color-text)] mb-1.5"
          style={{ fontFamily: "var(--font-display, var(--st-font))" }}
        >
          {syndicate.name}
        </h2>
        <p className="text-xs text-[var(--st-muted)] font-medium leading-relaxed mb-4">
          {syndicate.tagline}
        </p>

        {/* Author Roster */}
        <div className="mb-4 p-3.5 rounded-2xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--st-muted)] block mb-2">
            // SYNDICATE CO-OP ROSTER ({syndicate.authors.length} AUTHORS)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {syndicate.authors.map((author) => (
              <div
                key={author.slug}
                className="p-2.5 rounded-xl border border-black/5 dark:border-white/5 bg-white/60 dark:bg-black/30 flex flex-col justify-between"
              >
                <div>
                  <strong
                    className="text-xs font-bold text-[var(--color-text)] block truncate"
                    style={{ fontFamily: "var(--font-display, var(--st-font))" }}
                  >
                    {author.penName}
                  </strong>
                  <span className="text-[10px] font-mono text-[var(--st-muted)] block truncate">
                    {author.tagline}
                  </span>
                </div>
                <span className="mt-1 text-[9px] font-mono font-bold text-sky-500 dark:text-sky-400">
                  {author.subscriberCount} list
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Collective Bundle */}
        {featuredBundle && (
          <div className="mb-4 p-4 rounded-2xl border border-[#ff9b21]/30 bg-[#ff9b21]/5 dark:bg-[#ff9b21]/10 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--color-amber,#ff9b21)] flex items-center gap-1">
                <Tag className="w-3 h-3" /> Collective Boxset Bundle
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[var(--color-amber,#ff9b21)] text-black rounded-full">
                {featuredBundle.discountPercent}% OFF
              </span>
            </div>

            <h3
              className="text-sm font-bold text-[var(--color-text)] mb-1"
              style={{ fontFamily: "var(--font-display, var(--st-font))" }}
            >
              {featuredBundle.title}
            </h3>

            <p className="text-xs text-[var(--st-muted)] mb-2 line-clamp-2">
              {featuredBundle.description}
            </p>

            <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-black/5 dark:border-white/10">
              <div>
                <span className="line-through text-[var(--st-muted)] mr-2">
                  ${featuredBundle.retailPriceUsd.toFixed(2)}
                </span>
                <strong className="text-sm text-[var(--color-amber,#ff9b21)] font-bold">
                  ${featuredBundle.syndicatePriceUsd.toFixed(2)}
                </strong>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                ★ {featuredBundle.perk}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Footers */}
      <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/linker/store/${syndicate.slug}`}
          className="btn-ice flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-4 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl text-center"
        >
          <Store className="w-3.5 h-3.5" />
          <span>Co-Op Store</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/sagas?mode=comic"
          className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-2xl border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl text-sky-600 dark:text-sky-300 font-mono font-bold text-xs uppercase tracking-wider hover:bg-sky-500/10 transition-colors"
          title="Read the syndicated story in Cinema Comic mode"
        >
          <span>🎭 Dual Sagas</span>
        </Link>
      </div>
    </article>
  );
}
