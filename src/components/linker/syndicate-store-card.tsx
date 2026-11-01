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
    <article className="flex flex-col justify-between p-6 rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[6px_6px_0_var(--cb-gutter)] hover:border-[var(--cb-gold)] hover:shadow-[8px_8px_0_var(--cb-gutter)] transition-all">
      <div>
        {/* Top Header: Genre & Combined Reach */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wider rounded border border-[var(--cb-crimson)] bg-[var(--cb-paper)] text-[var(--cb-crimson)]">
            {syndicate.genre}
          </span>
          <SampleBadge />
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono font-bold rounded border border-[var(--cb-gold)] bg-[var(--cb-caption)] text-[var(--cb-ink)]">
            <Users className="w-3.5 h-3.5 text-[var(--cb-gold)]" />
            {syndicate.combinedSubscribers}
          </span>
        </div>

        {/* Syndicate Name & Tagline */}
        <h3
          className="text-2xl font-bold leading-tight text-[var(--cb-ink)] mb-1"
          style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
        >
          {syndicate.name}
        </h3>
        <p className="text-xs text-[var(--cb-ink-soft)] font-medium leading-relaxed mb-4">
          {syndicate.tagline}
        </p>

        {/* Author Roster */}
        <div className="mb-4 p-3 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-ink-soft)] block mb-2">
            Syndicate Co-Op Roster ({syndicate.authors.length} Authors)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {syndicate.authors.map((author) => (
              <div
                key={author.slug}
                className="p-2 rounded border border-[var(--cb-line)] bg-[var(--cb-panel)] flex flex-col justify-between"
              >
                <div>
                  <strong
                    className="text-xs font-bold text-[var(--cb-ink)] block truncate"
                    style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                  >
                    {author.penName}
                  </strong>
                  <span className="text-[10px] font-mono text-[var(--cb-ink-soft)] block truncate">
                    {author.tagline}
                  </span>
                </div>
                <span className="mt-1 text-[9px] font-mono font-bold text-[var(--cb-crimson)]">
                  {author.subscriberCount} list
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Collective Bundle */}
        {featuredBundle && (
          <div className="mb-4 p-3.5 rounded-xl border-2 border-dashed border-[var(--cb-crimson)] bg-[var(--cb-caption)]">
            <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-crimson)] flex items-center gap-1">
                <Tag className="w-3 h-3" /> Collective Boxset Bundle
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-[var(--cb-crimson)] text-white rounded">
                {featuredBundle.discountPercent}% OFF
              </span>
            </div>

            <h4
              className="text-sm font-bold text-[var(--cb-ink)] mb-1"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              {featuredBundle.title}
            </h4>

            <p className="text-xs text-[var(--cb-ink-soft)] mb-2 line-clamp-2">
              {featuredBundle.description}
            </p>

            <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-[var(--cb-line)]">
              <div>
                <span className="line-through text-[var(--cb-ink-soft)] mr-2">
                  ${featuredBundle.retailPriceUsd.toFixed(2)}
                </span>
                <strong className="text-sm text-[var(--cb-crimson)]">
                  ${featuredBundle.syndicatePriceUsd.toFixed(2)}
                </strong>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                ★ {featuredBundle.perk}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Footers */}
      <div className="pt-3 border-t-2 border-[var(--cb-line)] flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/linker/store/${syndicate.slug}`}
          className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-2.5 px-3 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border border-sky-400/40 shadow hover:translate-y-[-1px] transition-transform text-center"
        >
          <Store className="w-3.5 h-3.5" />
          <span>Co-Op Store</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/sagas?mode=comic"
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-sky-500/20 text-sky-200 border border-sky-400/30 font-mono font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-sky-500/30 transition-colors"
          title="Read the syndicated story in Cinema Comic mode"
        >
          <span>🎭 Dual Sagas</span>
        </Link>
      </div>
    </article>
  );
}
