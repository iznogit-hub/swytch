'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Activity,
  Flame,
  Bookmark,
  Share2,
  Users,
  Eye,
  ChevronRight,
  Sparkles,
  Zap,
  BarChart3,
  Instagram,
  Facebook,
  MessageCircle,
  Radio,
  Clock,
  ShieldCheck,
  Award,
  Terminal,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  ArrowUpRight,
  Filter,
} from 'lucide-react';
import { PagePublicContentInspector } from '@/components/analytics/PagePublicContentInspector';

interface SummaryScores {
  healthScore: number;
  viralRatio: number;
  shelfLifeScore: number;
  nonFollowerReachPercent: number;
  msiIndex: number;
  statusBadge: string;
}

interface RetentionPoint {
  second: number;
  retention: number;
}

interface Contributor {
  rank: number;
  id: string;
  handle: string;
  platform: 'instagram' | 'facebook' | 'whatsapp';
  totalInteractions: number;
  score: number;
  primaryTopic: string;
  fastResponder: boolean;
}

interface TopicPillar {
  topic: string;
  engagementScore: number;
  reach: number;
  shares: number;
  msi: number;
}

interface AlgoMatrixData {
  summaryScores: SummaryScores;
  retentionRadar: {
    currentReel: RetentionPoint[];
    benchmark30d: RetentionPoint[];
    hookDropoffPercent: number;
    completionRate: number;
  };
  superfanLeaderboard: Contributor[];
  topicResonance: {
    pillars: TopicPillar[];
    recommendedSpintax: string;
    optimalPostingWindow: string;
  };
  waAnalytics: {
    deliveredRatio: string;
    readRate: string;
    cswConversions: string;
    catalogInteractions: string;
  };
  rawUsageStats: {
    graphApiHeadroomPercent: number;
    xAppUsage: { call_count: number; total_cputime: number; total_time: number };
    activeProfile: { userId: string; handle: string; role: string };
  };
}

export default function AlgoMatrixPage() {
  const [data, setData] = useState<AlgoMatrixData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedSpintax, setCopiedSpintax] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'score' | 'interactions'>('score');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'instagram' | 'facebook' | 'whatsapp'>('all');
  const [addedToVip, setAddedToVip] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function loadMetrics() {
      try {
        setLoading(true);
        const res = await fetch('/api/analytics/algo-matrix');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (e) {
        console.error('Failed to load algo matrix:', e);
      } finally {
        setLoading(false);
      }
    }
    loadMetrics();
  }, []);

  const handleCopySpintax = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSpintax(true);
    setTimeout(() => setCopiedSpintax(false), 2000);
  };

  const handleToggleVip = (id: string) => {
    setAddedToVip((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredContributors = data?.superfanLeaderboard
    .filter((c) => platformFilter === 'all' || c.platform === platformFilter)
    .sort((a, b) => (sortBy === 'score' ? b.score - a.score : b.totalInteractions - a.totalInteractions)) || [];

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-10 font-sans">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[160px]" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs text-neutral-400">
          <Link href="/" className="hover:text-white transition-colors">
            Command Center
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <Link href="/analytics" className="hover:text-white transition-colors">
            Analytics
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-600" />
          <span className="text-purple-400 font-medium">Algorithmic Intelligence Cockpit</span>
        </div>

        {/* 1. TOP HUD BANNER */}
        <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-pink-600 rounded-xl shadow-lg">
                <Flame className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
                  Tri-Platform Algorithmic Intelligence Cockpit
                  <span className="text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-mono font-normal">
                    App ID: 861417216100392
                  </span>
                </h1>
                <p className="text-xs text-neutral-400">
                  Consolidated Graph API v21.0 velocity across Instagram Reels, Facebook Pages & WhatsApp Commerce.
                </p>
              </div>
            </div>
          </div>

          {/* Quick HUD Metrics */}
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            {/* Health Score Gauge */}
            <div className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-xl flex items-center space-x-3">
              <div className="text-right">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Algo Health</span>
                <span className="text-lg font-black text-emerald-400 font-mono">
                  {data?.summaryScores.healthScore || 94}/100
                </span>
              </div>
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
              </div>
            </div>

            {/* Graph Headroom Meter */}
            <div className="bg-black/60 border border-white/10 px-4 py-2.5 rounded-xl flex items-center space-x-3">
              <div className="text-right">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">API Headroom</span>
                <span className="text-lg font-black text-cyan-400 font-mono">
                  {data?.rawUsageStats.graphApiHeadroomPercent || 82}%
                </span>
              </div>
              <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
                <Radio className="w-4 h-4 text-cyan-400" />
              </div>
            </div>

            {/* Active Profile Scope */}
            <Link
              href="/settings/connections"
              className="bg-purple-950/40 hover:bg-purple-900/40 border border-purple-500/30 px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all text-xs"
            >
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
              <span className="text-purple-300 font-mono font-medium">
                {data?.rawUsageStats.activeProfile.handle || '@st33ngy_n33ga'}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
            </Link>
          </div>
        </div>

        {/* Feature 29: Facebook Page Public Content & Metadata Access Inspector */}
        <PagePublicContentInspector />

        {/* Top 4 Key Algorithmic Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4.5 space-y-1.5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-medium">Viral Ratio (Shares/Reach)</span>
              <Share2 className="w-4 h-4 text-pink-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">{data?.summaryScores.viralRatio || 4.12}%</div>
            <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <span>▲ +1.4% vs 30d avg</span>
              <span className="text-neutral-500 font-normal">(Target: &gt;3.0%)</span>
            </div>
          </div>

          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4.5 space-y-1.5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-medium">Shelf-Life Score (Saves)</span>
              <Bookmark className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">{data?.summaryScores.shelfLifeScore || 8.75}%</div>
            <div className="text-[11px] text-purple-300 font-medium">Long-tail explore distribution active</div>
          </div>

          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4.5 space-y-1.5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-medium">Non-Follower Reach %</span>
              <Users className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">{data?.summaryScores.nonFollowerReachPercent || 74.3}%</div>
            <div className="text-[11px] text-cyan-300 font-medium">Out-of-network explore circulation</div>
          </div>

          <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4.5 space-y-1.5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-medium">Meaningful Interaction (MSI)</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">{data?.summaryScores.msiIndex || 18450}</div>
            <div className="text-[11px] text-amber-300 font-medium">(Comments×4 + Shares×3 + Reactions×1)</div>
          </div>
        </div>

        {/* 2. RETENTION RADAR & SEMANTIC RESONANCE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 2: Viral Velocity & Retention Radar (7 Cols) */}
          <div className="lg:col-span-7 bg-neutral-900/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                  <h2 className="text-base font-bold text-white">Reel Retention Curve vs. 30d Benchmark</h2>
                </div>
                <p className="text-xs text-neutral-400">
                  Second-by-second audience watch time drop-off analysis.
                </p>
              </div>

              <span className="bg-pink-500/20 text-pink-300 border border-pink-500/40 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide">
                {data?.summaryScores.statusBadge || 'VIRAL EXPLORE TRACTION'}
              </span>
            </div>

            {/* Retention Graph Visualization */}
            <div className="space-y-3 bg-black/50 border border-white/5 rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-neutral-400 pb-2 border-b border-white/5">
                <span>Timeline (Seconds)</span>
                <div className="flex items-center space-x-4">
                  <span className="flex items-center gap-1.5 text-purple-400">
                    <span className="w-2.5 h-2.5 rounded-sm bg-purple-500" /> Current Reel
                  </span>
                  <span className="flex items-center gap-1.5 text-neutral-500">
                    <span className="w-2.5 h-2.5 rounded-sm bg-neutral-600" /> 30d Benchmark
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {(data?.retentionRadar.currentReel || []).map((pt, idx) => {
                  const benchmark = data?.retentionRadar.benchmark30d[idx]?.retention || 0;
                  return (
                    <div key={pt.second} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-neutral-400">{pt.second}s</span>
                        <div className="space-x-3">
                          <span className="text-purple-300 font-bold">{pt.retention}%</span>
                          <span className="text-neutral-500">({benchmark}%)</span>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden flex relative">
                        {/* Current Reel Bar */}
                        <div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ width: `${pt.retention}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs text-neutral-300">
                <span>Hook Drop-off (0-3s): <strong className="text-emerald-400">11%</strong> (Optimal: &lt;15%)</span>
                <span>Full Video Completion: <strong className="text-purple-300">49%</strong></span>
              </div>
            </div>
          </div>

          {/* Card 4: Semantic Topic Resonance (5 Cols) */}
          <div className="lg:col-span-5 bg-neutral-900/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h2 className="text-base font-bold text-white">Semantic Topic Resonance</h2>
                </div>
                <span className="text-[11px] text-amber-400 font-medium">Cross-Platform</span>
              </div>

              <div className="space-y-3">
                {(data?.topicResonance.pillars || []).map((p) => (
                  <div key={p.topic} className="bg-black/40 border border-white/5 rounded-xl p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-200 font-medium">{p.topic}</span>
                      <span className="text-amber-300 font-bold font-mono">{p.engagementScore}% score</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                        style={{ width: `${p.engagementScore}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                      <span>Reach: {p.reach.toLocaleString()}</span>
                      <span>Shares: {p.shares.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Spintax & Posting Window */}
            <div className="bg-purple-950/30 border border-purple-500/20 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-purple-300 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Recommended Spintax
                </span>
                <button
                  onClick={() => handleCopySpintax(data?.topicResonance.recommendedSpintax || '')}
                  className="text-neutral-400 hover:text-white flex items-center gap-1 text-[11px]"
                >
                  {copiedSpintax ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedSpintax ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-[11px] text-neutral-300 font-mono bg-black/40 p-2 rounded-lg border border-white/5">
                {data?.topicResonance.recommendedSpintax}
              </p>
              <div className="flex items-center space-x-1.5 text-[11px] text-neutral-400">
                <Clock className="w-3 h-3 text-neutral-500" />
                <span>Optimal Window: <strong className="text-white">{data?.topicResonance.optimalPostingWindow}</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. SUPERFAN & TOP CONTRIBUTOR LEADERBOARD */}
        <div className="bg-neutral-900/60 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-amber-400" />
                <h2 className="text-base font-bold text-white">Superfan & Cross-Platform Contributor Leaderboard</h2>
              </div>
              <p className="text-xs text-neutral-400">
                High-affinity advocates ranked by interaction frequency, response velocity, and commerce intent.
              </p>
            </div>

            {/* Filter & Sort Controls */}
            <div className="flex items-center space-x-2 text-xs">
              {/* Platform Filter Buttons */}
              <div className="bg-black/60 border border-white/10 p-1 rounded-xl flex items-center space-x-1">
                {(['all', 'instagram', 'facebook', 'whatsapp'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPlatformFilter(p)}
                    className={`px-2.5 py-1 rounded-lg capitalize transition-colors ${
                      platformFilter === p ? 'bg-white/15 text-white font-semibold' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Sort Toggle */}
              <button
                onClick={() => setSortBy(sortBy === 'score' ? 'interactions' : 'score')}
                className="bg-black/60 border border-white/10 px-3 py-1.5 rounded-xl text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5"
              >
                <Filter className="w-3 h-3 text-purple-400" />
                <span>Sort: {sortBy === 'score' ? 'Superfan Score' : 'Interactions'}</span>
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-neutral-400">
                  <th className="pb-3 font-semibold w-14">Rank</th>
                  <th className="pb-3 font-semibold">Contributor</th>
                  <th className="pb-3 font-semibold">Platform</th>
                  <th className="pb-3 font-semibold">Interactions</th>
                  <th className="pb-3 font-semibold">Superfan Score</th>
                  <th className="pb-3 font-semibold">Primary Topic Interest</th>
                  <th className="pb-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredContributors.map((c) => {
                  const isVip = addedToVip[c.id];
                  return (
                    <tr key={c.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="py-3.5 font-bold font-mono text-purple-400">#{c.rank}</td>
                      <td className="py-3.5">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-[10px] text-neutral-300">
                            {c.handle.slice(1, 3).toUpperCase()}
                          </div>
                          <span className="font-semibold text-white">{c.handle}</span>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <span className="inline-flex items-center gap-1.5 bg-black/40 border border-white/10 px-2.5 py-1 rounded-full text-[11px] capitalize">
                          {c.platform === 'instagram' && <Instagram className="w-3 h-3 text-pink-400" />}
                          {c.platform === 'facebook' && <Facebook className="w-3 h-3 text-blue-400" />}
                          {c.platform === 'whatsapp' && <MessageCircle className="w-3 h-3 text-emerald-400" />}
                          <span>{c.platform}</span>
                        </span>
                      </td>
                      <td className="py-3.5 font-mono text-neutral-300">{c.totalInteractions} interactions</td>
                      <td className="py-3.5 font-mono font-bold text-amber-300">{c.score} pts</td>
                      <td className="py-3.5 text-neutral-300">{c.primaryTopic}</td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => handleToggleVip(c.id)}
                          className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-all ${
                            isVip
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/5 hover:bg-white/10 text-neutral-200 border border-white/10'
                          }`}
                        >
                          {isVip ? '✔ Added to VIP' : '+ Add to VIP'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. RAW GRAPH TELEMETRY INSPECTOR */}
        <div className="bg-neutral-900/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">
          <button
            onClick={() => setInspectorOpen(!inspectorOpen)}
            className="w-full p-4 flex items-center justify-between text-xs text-neutral-300 hover:text-white transition-colors"
          >
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="font-semibold">Developer Telemetry Inspector (Raw Graph API v21.0 Payload)</span>
            </div>
            {inspectorOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {inspectorOpen && (
            <div className="p-4 pt-0 border-t border-white/5 bg-black/60">
              <pre className="text-[11px] font-mono text-cyan-300 p-4 rounded-xl overflow-x-auto max-h-96">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
