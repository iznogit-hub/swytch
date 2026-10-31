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
          className="p-5 sm:p-6 rounded-2xl border-3 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[5px_5px_0_var(--cb-gutter)] hover:border-[var(--cb-gold)] transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b-2 border-[var(--cb-line)]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-[var(--cb-crimson)]">
                <HeartHandshake className="w-5 h-5" />
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--cb-crimson)]">
                  AI ALLIANCE RECOMMENDATION
                </span>
                <h4
                  className="text-xl font-black text-[var(--cb-ink)] leading-tight flex items-center gap-2 flex-wrap"
                  style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
                >
                  <span>{match.author1}</span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--cb-paper)] border border-[var(--cb-line)] text-[var(--cb-ink-soft)]">
                    ×
                  </span>
                  <span>{match.author2}</span>
                </h4>
              </div>
            </div>

            {/* Score Ring */}
            <div className="flex items-center gap-2 self-start sm:self-center px-3 py-1.5 rounded-xl border-2 border-emerald-600 bg-emerald-950/10 text-emerald-600">
              <Zap className="w-4 h-4 fill-emerald-600" />
              <SampleBadge />
              <span className="font-mono font-black text-sm">
                {match.compatibilityScore}% sample score
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-2 text-xs font-mono">
              <div>
                <span className="font-bold uppercase tracking-wider text-[var(--cb-ink-soft)] mr-2">
                  Mutual Tropes:
                </span>
                <span className="inline-flex flex-wrap gap-1 mt-1">
                  {match.mutualTropes.map((trope) => (
                    <span
                      key={trope}
                      className="px-2 py-0.5 rounded bg-[var(--cb-paper)] border border-[var(--cb-line)] text-[var(--cb-ink)] font-semibold"
                    >
                      #{trope}
                    </span>
                  ))}
                </span>
              </div>

              <div className="text-[var(--cb-ink)] font-sans text-xs">
                <strong className="font-mono uppercase text-[var(--cb-ink-soft)]">
                  Audience Profile:{" "}
                </strong>
                {match.audienceSynergy}
              </div>

              <div className="p-3 rounded-lg border border-[var(--cb-line)] bg-[var(--cb-caption)] font-sans text-xs leading-relaxed text-[var(--cb-ink)]">
                <strong className="font-mono uppercase text-[var(--cb-gold)]">
                  Actionable AI Plan:{" "}
                </strong>
                {match.recommendation}
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col justify-center items-start md:items-end">
              <button
                onClick={() => onCollaborate(match)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-5 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] hover:translate-y-[-1px] transition-transform"
              >
                <span>Propose Guild Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="mt-1.5 text-[10px] font-mono text-[var(--cb-ink-soft)] text-right">
                Auto-generates syndicate blueprint
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
