'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  ExternalLink,
  Sparkles,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function AdsManagerPage() {
  const [tierStatus, setTierStatus] = useState({
    tier: 'STANDARD_ACCESS',
    adAccountsCount: 2,
    unlimitedAccountsSupported: true,
    status: 'ACTIVE_TIER',
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-violet-600/20 text-violet-400">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-white">Marketing API Access Tier (Feature 39)</h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Ads Management Standard Access tier verification for scaling high-performing organic Reels.
            </p>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> Standard Access Granted
          </span>
        </div>

        {/* Tier Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
            <span className="text-xs font-medium text-zinc-400">Current Access Tier</span>
            <p className="text-xl font-bold text-white">Standard Access</p>
            <p className="text-xs text-emerald-400 font-semibold">Unlimited Ad Accounts Allowed</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
            <span className="text-xs font-medium text-zinc-400">Linked Ad Accounts</span>
            <p className="text-xl font-bold text-white">{tierStatus.adAccountsCount} Accounts</p>
            <p className="text-xs text-zinc-400 font-mono">act_861417216100392</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
            <span className="text-xs font-medium text-zinc-400">Auto-Boost Pipeline</span>
            <p className="text-xl font-bold text-violet-400">Ready for Live</p>
            <p className="text-xs text-zinc-400">Triggers on top 1% organic Reel saves</p>
          </div>
        </div>

        {/* Auto-Boost Draft Preview */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            Top Organic Reel Auto-Boost Draft
          </h2>

          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <p className="font-semibold text-white">"3 Viral Growth Hooks That Actually Work" (4.89k saves)</p>
              <p className="text-zinc-400 text-[11px]">Targeting: India • Interests: Spiritual & Creator Economy • Budget: $20/day</p>
            </div>
            <span className="rounded-full bg-violet-500/20 text-violet-300 px-3 py-1 text-xs font-semibold border border-violet-500/30">
              Ready for Submission
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
