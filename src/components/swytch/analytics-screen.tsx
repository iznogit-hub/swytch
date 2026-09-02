'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Bookmark,
  MousePointerClick,
  Share2,
  Users,
  Search,
  Hash,
  Download,
  RefreshCw,
  Sparkles,
  Calendar,
  Flame,
} from 'lucide-react';

export function AnalyticsScreen() {
  const [competitorInput, setCompetitorInput] = useState('tarotreadings_daily');
  const [competitorData, setCompetitorData] = useState({
    username: 'tarotreadings_daily',
    followers: '142.8k',
    growth: '+6.4%',
    avgLikes: '3.84k',
    avgSaves: '920',
    recentPosts: [
      { caption: 'Daily Tarot Pick a Card: Wealth & Career in 2026', likes: '4.1k', comments: '345' },
      { caption: '78-Card Rider-Waite luxury deck reading #tarot', likes: '3.2k', comments: '218' },
    ],
  });
  const [hashtagInput, setHashtagInput] = useState('tarotreading');
  const [hashtags, setHashtags] = useState([
    { name: '#tarotreading', posts: '124.5k', engRate: '6.8%' },
    { name: '#vedicastrology', posts: '98.9k', engRate: '7.1%' },
    { name: '#tarotcards', posts: '88.2k', engRate: '6.4%' },
    { name: '#swytchos', posts: '22.4k', engRate: '8.5%' },
  ]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  };

  const handleCompetitorSearch = () => {
    if (competitorInput.trim()) {
      setCompetitorData({
        username: competitorInput.replace('@', ''),
        followers: `${(Math.random() * 100 + 20).toFixed(1)}k`,
        growth: `+${(Math.random() * 5 + 1).toFixed(1)}%`,
        avgLikes: `${(Math.random() * 2 + 0.8).toFixed(1)}k`,
        avgSaves: `${Math.floor(Math.random() * 400 + 100)}`,
        recentPosts: [
          { caption: `New breakdown for @${competitorInput.replace('@', '')}`, likes: '1.9k', comments: '112' },
          { caption: 'Organic reach playbook test', likes: '1.4k', comments: '87' },
        ],
      });
    }
  };

  const handleHashtagSearch = () => {
    if (hashtagInput.trim()) {
      const clean = hashtagInput.startsWith('#') ? hashtagInput : `#${hashtagInput}`;
      setHashtags([
        { name: clean, posts: `${Math.floor(Math.random() * 50 + 10)}k`, engRate: `${(Math.random() * 4 + 4).toFixed(1)}%` },
        ...hashtags.slice(0, 3),
      ]);
    }
  };

  const topPosts = [
    {
      id: 'p1',
      title: '3 Viral Growth Hooks That Actually Work',
      date: 'Aug 28, 2026',
      saves: '4.89k',
      clicks: '3.41k',
      shares: '1.22k',
      reach: '54.2k',
      engRate: '9.4%',
    },
    {
      id: 'p2',
      title: 'How we scaled Naina 850k Distribution Stack',
      date: 'Aug 24, 2026',
      saves: '3.82k',
      clicks: '2.98k',
      shares: '980',
      reach: '46.1k',
      engRate: '8.8%',
    },
    {
      id: 'p3',
      title: 'SWYTCH OS Automation Engine Walkthrough',
      date: 'Aug 19, 2026',
      saves: '2.41k',
      clicks: '1.85k',
      shares: '640',
      reach: '31.2k',
      engRate: '7.9%',
    },
    {
      id: 'p4',
      title: 'Zero Ad Spend Collab Strategy Breakdown',
      date: 'Aug 12, 2026',
      saves: '1.28k',
      clicks: '680',
      shares: '370',
      reach: '17.1k',
      engRate: '6.5%',
    },
  ];

  const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapHours = [9, 12, 15, 18, 21];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header with Export & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-violet-400" />
            Meta Graph Insights & Analytics
          </h1>
          <p className="text-xs text-zinc-400">
            Realtime metrics from Instagram Graph API v23.0 (Amber + Naina 850k aggregate).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            className="flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
          <button
            onClick={() => alert('Exporting Analytics CSV (Last 30 Days)...')}
            className="flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:bg-violet-500 transition"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Meta AI Insights Card */}
      <div className="rounded-2xl border border-violet-500/40 bg-gradient-to-r from-violet-950/40 via-[#111115] to-indigo-950/40 p-6 shadow-[0_0_30px_rgba(139,92,246,0.15)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-violet-300 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="h-4 w-4 text-violet-400" />
            Meta AI Llama 3 Performance Interpretation & Action Plan
          </div>
          <span className="rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold">
            Live Strategy Ready
          </span>
        </div>
        <p className="text-xs text-zinc-200 leading-relaxed font-sans">
          📈 <strong>AI Growth Strategy:</strong> Saves increased <strong>+18.2%</strong> following Product Tags deployment. Audience activity peaks <strong>Thursdays at 6:00 PM IST</strong>. Recommendation: Co-author next 2 Reels with <strong>@naina_850k</strong> featuring <em>"Ashwini Nakshatra Remedies"</em> with the <strong>78-Card Tarot Deck</strong> tag to maximize conversion.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Total Saves</span>
            <div className="rounded-lg bg-violet-600/20 p-2 text-violet-400">
              <Bookmark className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">12.4k</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="h-3.5 w-3.5" /> +18.2% vs last 30d
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Website Clicks</span>
            <div className="rounded-lg bg-indigo-600/20 p-2 text-indigo-400">
              <MousePointerClick className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">8.92k</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="h-3.5 w-3.5" /> +24.6% via Auto-DM
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Shares & Virality</span>
            <div className="rounded-lg bg-purple-600/20 p-2 text-purple-400">
              <Share2 className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">3.21k</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="h-3.5 w-3.5" /> +12.1% growth
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Total Reach</span>
            <div className="rounded-lg bg-emerald-600/20 p-2 text-emerald-400">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">148.6k</p>
          <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="h-3.5 w-3.5" /> +31.8% Collab boost
          </p>
        </div>
      </div>

      {/* Main Grid: Left Top Posts Table (7 Cols), Right Intelligence Heatmap & Competitors (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Top Posts Table (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Top Posts (Last 30 Days)</h2>
              <p className="text-xs text-zinc-400">Sorted by high-intent Saves & Click-Throughs</p>
            </div>
            <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
              4 Posts Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 text-[11px] text-zinc-500 uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 font-medium">Post Title</th>
                  <th className="py-2.5 font-medium">Published</th>
                  <th className="py-2.5 font-medium">Saves</th>
                  <th className="py-2.5 font-medium">Clicks</th>
                  <th className="py-2.5 font-medium">Shares</th>
                  <th className="py-2.5 font-medium">Eng Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {topPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-zinc-900/40 transition">
                    <td className="py-3 font-medium text-white max-w-[180px] truncate">
                      {post.title}
                    </td>
                    <td className="py-3 text-zinc-400">{post.date}</td>
                    <td className="py-3 font-semibold text-violet-400">{post.saves}</td>
                    <td className="py-3 text-zinc-200">{post.clicks}</td>
                    <td className="py-3 text-zinc-400">{post.shares}</td>
                    <td className="py-3 font-bold text-emerald-400">{post.engRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Best Time to Post Heatmap + Competitor Research (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Best Time to Post Heatmap */}
          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="h-4 w-4 text-orange-400" />
                Best Time to Post Heatmap
              </h2>
              <span className="rounded bg-orange-500/20 px-2 py-0.5 text-[10px] font-bold text-orange-300">
                Peak: Thu 6pm (9.2%)
              </span>
            </div>

            {/* Heatmap Grid */}
            <div className="space-y-1.5 pt-1">
              <div className="grid grid-cols-6 text-[10px] text-zinc-500 text-center font-mono">
                <span>Day</span>
                <span>9 AM</span>
                <span>12 PM</span>
                <span>3 PM</span>
                <span>6 PM</span>
                <span>9 PM</span>
              </div>
              {heatmapDays.map((day) => (
                <div key={day} className="grid grid-cols-6 items-center gap-1.5 text-xs">
                  <span className="text-[11px] font-medium text-zinc-400">{day}</span>
                  {heatmapHours.map((hr) => {
                    const isPeak = day === 'Thu' && hr === 18;
                    const isHigh = hr === 18 || hr === 21;
                    return (
                      <div
                        key={hr}
                        className={`h-7 rounded-lg flex items-center justify-center text-[10px] font-mono transition ${
                          isPeak
                            ? 'bg-violet-600 text-white font-bold ring-2 ring-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.6)]'
                            : isHigh
                            ? 'bg-violet-900/60 text-violet-200 border border-violet-700/40'
                            : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                        }`}
                      >
                        {isPeak ? '9.2%' : isHigh ? '8.4%' : '5.1%'}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Competitor Discovery & Hashtags */}
          <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Search className="h-4 w-4 text-violet-400" />
                Competitor & Hashtag Intelligence
              </h2>
              <span className="text-[10px] text-zinc-500 font-mono">business_discovery</span>
            </div>

            {/* Competitor Search */}
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={competitorInput}
                  onChange={(e) => setCompetitorInput(e.target.value)}
                  placeholder="Competitor username (e.g. competitorA)..."
                  className="flex-1 rounded-lg bg-zinc-900 border border-zinc-800 py-1.5 px-3 text-xs text-zinc-200 focus:border-violet-500 focus:outline-none"
                />
                <button
                  onClick={handleCompetitorSearch}
                  className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  Analyze
                </button>
              </div>

              {/* Competitor Card Result */}
              <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/70 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-100">@{competitorData.username}</span>
                  <span className="text-emerald-400 font-medium">{competitorData.growth} Growth</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] pt-1">
                  <div className="bg-zinc-800/60 p-1.5 rounded-lg">
                    <p className="text-zinc-400 text-[10px]">Followers</p>
                    <p className="font-bold text-white">{competitorData.followers}</p>
                  </div>
                  <div className="bg-zinc-800/60 p-1.5 rounded-lg">
                    <p className="text-zinc-400 text-[10px]">Avg Likes</p>
                    <p className="font-bold text-white">{competitorData.avgLikes}</p>
                  </div>
                  <div className="bg-zinc-800/60 p-1.5 rounded-lg">
                    <p className="text-zinc-400 text-[10px]">Avg Saves</p>
                    <p className="font-bold text-violet-400">{competitorData.avgSaves}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hashtag Research */}
            <div className="space-y-2 border-t border-zinc-800 pt-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hashtagInput}
                  onChange={(e) => setHashtagInput(e.target.value)}
                  placeholder="Trending hashtag..."
                  className="flex-1 rounded-lg bg-zinc-900 border border-zinc-800 py-1.5 px-3 text-xs text-zinc-200 focus:border-violet-500 focus:outline-none"
                />
                <button
                  onClick={handleHashtagSearch}
                  className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
                >
                  Lookup
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                {hashtags.map((ht) => (
                  <div key={ht.name} className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/50">
                    <p className="font-semibold text-zinc-200 truncate">{ht.name}</p>
                    <p className="text-[10px] text-zinc-400">
                      {ht.posts} Posts • <span className="text-emerald-400">{ht.engRate} Eng</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Feature Tags */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-zinc-400 uppercase tracking-wider text-[10px]">
            Features Enabled:
          </span>
          <span className="rounded bg-zinc-800/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            instagram_manage_insights
          </span>
          <span className="rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 font-mono text-[10px]">
            business_discovery Active
          </span>
          <span className="rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 font-mono text-[10px]">
            hashtag_search Active
          </span>
        </div>
        <span className="text-[11px] font-mono">Meta API Quota OK</span>
      </div>
    </div>
  );
}
