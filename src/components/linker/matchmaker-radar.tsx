"use client";

import React from "react";
import { Sparkles, Zap, ArrowRight, ShieldCheck, HeartHandshake } from "lucide-react";
import type { AIMatchRecommendation } from "@/lib/linker/load";
import { SampleBadge } from "@/components/ui/sample-badge";

interface MatchmakerRadarProps {
  matches: AIMatchRecommendation[];
  onCollaborate: (match: AIMatchRecommendation) => void;
}

export function MatchmakerRadar({ matches, onCollaborate }: MatchmakerRadarProps) {
  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <div
          key={match.id}
          className="p-5 sm:p-6 rounded-3xl border border-white/20 dark:border-white/10 bg-white/75 dark:bg-[#140f0c]/85 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.15)] hover:border-sky-500/40 hover:shadow-[0_12px_40px_rgba(56,189,248,0.2)] transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-black/5 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
                <HeartHandshake className="w-5 h-5" />
              </div>

              <div>
                <span className="cyber-chip mb-1 inline-block">
                  // ALLIANCE NOTE
                </span>
                <h3
                  className="text-xl font-black text-[var(--color-text)] leading-tight flex items-center gap-2 flex-wrap"
                  style={{ fontFamily: "var(--font-display, var(--st-font))" }}
                >
                  <span>{match.author1}</span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[var(--st-muted)]">
                    ×
                  </span>
                  <span>{match.author2}</span>
                </h3>
              </div>
            </div>

            {/* Score Ring */}
            <div className="flex items-center gap-2 self-start sm:self-center px-3 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-300">
              <Zap className="w-4 h-4 text-sky-400" />
              <SampleBadge />
              <span className="font-mono font-black text-sm">
                {match.compatibilityScore}% sample score
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-2 text-xs font-mono">
              <div>
                <span className="font-bold uppercase tracking-wider text-[var(--st-muted)] mr-2">
                  // Mutual Tropes:
                </span>
                <span className="inline-flex flex-wrap gap-1 mt-1">
                  {match.mutualTropes.map((trope) => (
                    <span
                      key={trope}
                      className="px-2.5 py-0.5 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[var(--color-text)] font-semibold"
                    >
                      #{trope}
                    </span>
                  ))}
                </span>
              </div>

              <div className="text-[var(--color-text)] font-sans text-xs">
                <strong className="font-mono uppercase text-[var(--st-muted)]">
                  Audience Profile:{" "}
                </strong>
                {match.audienceSynergy}
              </div>

              <div className="p-3 rounded-2xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-xl font-sans text-xs leading-relaxed text-[var(--color-text)]">
                <strong className="font-mono uppercase text-[var(--color-amber,#ff9b21)]">
                  Next step:{" "}
                </strong>
                {match.recommendation}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col justify-center items-start md:items-end">
              <button
                onClick={() => onCollaborate(match)}
                className="btn-ice w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-5 font-mono font-bold text-xs uppercase tracking-wider rounded-2xl"
              >
                <span>Propose Guild Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="mt-1.5 text-[10px] font-mono text-[var(--st-muted)] text-right">
                Auto-generates syndicate blueprint
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
