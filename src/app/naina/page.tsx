'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  Instagram,
  Send,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Crown,
  Heart,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function NainaTesterPortalPage() {
  const [selectedTab, setSelectedTab] = useState<'OVERVIEW' | 'COLLAB_STATS'>('OVERVIEW');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        {/* HERO BANNER FOR NAINA */}
        <div className="rounded-3xl border border-pink-500/30 bg-gradient-to-r from-pink-950/40 via-[#111115] to-violet-950/40 p-8 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-violet-500 p-0.5 shadow-lg shadow-pink-500/20">
                <div className="h-full w-full rounded-2xl bg-black flex items-center justify-center text-pink-400">
                  <Instagram className="h-8 w-8" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white">Naina &bull; 850k Creator Portal</h1>
                  <span className="rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 px-2.5 py-0.5 text-xs font-bold font-mono">
                    VERIFIED TESTER
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Private 2-Step Collab Publishing Gateway &bull; Co-authoring with Amber (@st33ngy_n33ga)
                </p>
              </div>
            </div>

            <Link
              href="/?mode=easy"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-400 hover:to-violet-500 text-white font-extrabold text-sm shadow-[0_0_30px_rgba(236,72,153,0.3)] transition hover:scale-105 flex items-center gap-2"
            >
              <Zap className="h-4 w-4 fill-white" /> Open Easy Mode Command Center
            </Link>
          </div>

          {/* QUICK METRICS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-800">
            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-pink-400 uppercase tracking-wider">Follower Base</span>
              <p className="text-xl font-black text-white">852.4k</p>
              <p className="text-[11px] text-zinc-400">Targeting Pan-India</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Avg Reel Views</span>
              <p className="text-xl font-black text-white">142.8k</p>
              <p className="text-[11px] text-zinc-400">Viral Collab Amplification</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Collab Co-Author</span>
              <p className="text-xl font-black text-emerald-400">Active</p>
              <p className="text-[11px] text-zinc-400">@st33ngy_n33ga connected</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Auto-DM Quota</span>
              <p className="text-xl font-black text-white">200 / hr</p>
              <p className="text-[11px] text-zinc-400">Strict 24h Cooldown</p>
            </div>
          </div>
        </div>

        {/* 2-STEP EASY MODE GUIDE */}
        <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 space-y-6 shadow-xl">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white">How 2-Step Easy Mode Works for You</h2>
            <p className="text-xs text-zinc-400">
              Zero complicated forms. Post across both accounts in under 15 seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3">
              <div className="h-8 w-8 rounded-xl bg-pink-500/20 text-pink-400 font-bold flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="text-sm font-bold text-white">Type What To Post</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Type in English or Hindi. If you leave the video URL blank, Swytch OS auto-generates a viral text Reel using the black canvas renderer.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3">
              <div className="h-8 w-8 rounded-xl bg-violet-500/20 text-violet-400 font-bold flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="text-sm font-bold text-white">AI Generates 3 Viral Captions</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Meta AI (Llama 3 70B) gives you 3 hook options and 15 trending tarot hashtags. Pick your favorite with 1 click.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="text-sm font-bold text-white">Publish as Collab</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Click &ldquo;Publish Collab Reel&rdquo;. The post automatically tags both accounts, enables Auto-DM replies, and adds product tags.
              </p>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Link
              href="/?mode=easy"
              className="px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs transition flex items-center gap-2 shadow-lg shadow-violet-600/20"
            >
              Start Publishing Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}