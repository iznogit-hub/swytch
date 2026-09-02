'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Facebook,
  Search,
  TrendingUp,
  Users,
  ExternalLink,
  Flame,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function CompetitorsFbPage() {
  const [searchQuery, setSearchQuery] = useState('tarot');
  const [pages, setPages] = useState([
    {
      id: 'fb_comp_1',
      name: 'Tarot World India',
      fanCount: 148500,
      engagementRate: '6.4%',
      bestPost: 'Full Moon Card Spread Breakdown (12k shares)',
      category: 'Astrology & Tarot Community',
      isMonitored: true,
    },
    {
      id: 'fb_comp_2',
      name: 'Vedic Healing & Astrology Hub',
      fanCount: 92300,
      engagementRate: '5.8%',
      bestPost: 'Saturn Transit Kundli Predictions (8.4k comments)',
      category: 'Spiritual Guide',
      isMonitored: true,
    },
    {
      id: 'fb_comp_3',
      name: 'Mystic Guidance Daily',
      fanCount: 64100,
      engagementRate: '4.9%',
      bestPost: 'Pick A Card: Love & Career in 2026',
      category: 'Media / News Company',
      isMonitored: false,
    },
    {
      id: 'fb_comp_4',
      name: 'Cosmic Soul Readings',
      fanCount: 41200,
      engagementRate: '7.1%',
      bestPost: 'Daily Energy & Chakra Alignment Reel',
      category: 'Personal Blog',
      isMonitored: false,
    },
  ]);

  const [searching, setSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    const results = await metaGraph.searchCompetitorFacebookPages(searchQuery);
    setPages(
      results.map((r, i) => ({
        id: r.id,
        name: r.name,
        fanCount: r.fanCount,
        engagementRate: r.engagementRate,
        bestPost: r.bestPost,
        category: 'Tarot & Astrology Community',
        isMonitored: r.isMonitored,
      }))
    );
    setSearching(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/analytics"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Analytics Dashboard
          </Link>
          <span className="text-xs font-mono text-zinc-500">Feature 29: Page Public Content & Metadata Access</span>
        </div>

        {/* Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <Facebook className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Facebook Competitor Pages Intelligence</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Analyze 100+ public Tarot & Astrology Facebook Pages without scraping via Page Public Content Access API.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> Graph API Compliance Verified
          </span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Facebook competitor pages (e.g. tarot, vedic astrology, kundli)..."
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 py-2.5 pl-10 pr-4 text-xs text-zinc-100 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-lg transition"
          >
            {searching ? 'Analyzing...' : 'Search Pages'}
          </button>
        </form>

        {/* Competitor Pages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pages.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-zinc-400 font-mono">{p.category}</span>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                    {p.engagementRate} Eng
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Facebook className="h-4 w-4 text-blue-400 shrink-0" />
                    {p.name}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-zinc-500" />
                    <strong className="text-zinc-200">{(p.fanCount / 1000).toFixed(1)}k</strong> Total Followers / Likes
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs space-y-1">
                <p className="text-[10px] text-zinc-500 uppercase font-semibold flex items-center gap-1">
                  <Flame className="h-3 w-3 text-orange-400" /> Best Performing Content
                </p>
                <p className="text-zinc-200 font-medium">{p.bestPost}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
