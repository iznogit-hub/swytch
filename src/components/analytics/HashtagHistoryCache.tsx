'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  ShieldAlert,
  Database,
  RefreshCw,
  Clock,
  Sparkles,
  Zap,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';
import { HashtagSearchLog } from '@/lib/firestore/schema';

interface HashtagHistoryCacheProps {
  isLive?: boolean;
}

export function HashtagHistoryCache({ isLive: propIsLive }: HashtagHistoryCacheProps) {
  const [hashtagInput, setHashtagInput] = useState('tarot');
  const [history, setHistory] = useState<HashtagSearchLog[]>([]);
  const [rateLimitUsed, setRateLimitUsed] = useState(0);
  const [rateLimitRemaining, setRateLimitRemaining] = useState(30);

  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [searchNotice, setSearchNotice] = useState<string | null>(null);

  const fetchHistory = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/instagram/hashtags?history=true');
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      setHistory(data.history || []);
      setRateLimitUsed(data.rateLimitUsed || 0);
      setRateLimitRemaining(data.rateLimitRemaining ?? 30);
      setIsLive(Boolean(data.live && data.history?.length > 0));
    } catch {
      setIsLive(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSearch = async (tagToSearch?: string) => {
    const target = tagToSearch || hashtagInput;
    if (!target.trim()) {
      toast.error('Please enter a hashtag to search');
      return;
    }

    setIsSearching(true);
    setSearchNotice(null);
    try {
      const res = await fetch(`/api/instagram/hashtags?q=${encodeURIComponent(target)}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        setRateLimitUsed(data.rateLimitUsed);
        setRateLimitRemaining(data.rateLimitRemaining);

        if (data.fromCache) {
          setSearchNotice(`Served from cache – Saved 1 query! (#${data.hashtag} was queried recently)`);
          toast.success(`Served from cache! ${data.resultCount?.toLocaleString()} posts`);
        } else {
          setSearchNotice(`Live Graph API queried! Found ${data.resultCount?.toLocaleString()} posts`);
          toast.success(`Queried Graph API! Remaining: ${data.rateLimitRemaining}`);
        }
        fetchHistory();
      } else {
        toast.error(data.error || 'Search failed');
        setSearchNotice(data.error);
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 25: Recently Searched Hashtag History &amp; Rate-Limit Cache
              </h2>
              {isLive ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                  LIVE Graph API v23.0 – Latency ~{latencyMs}ms
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  NO LIVE DATA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Meta enforces a strict 30 queries / 7 days rate limit on hashtag search. All queries are cached for 7 days in Firestore to prevent quota exhaustion.
            </p>
          </div>
        </div>

        {/* Live Rate Limit Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] text-xs font-mono">
          <Database className="w-4 h-4 text-[#8b5cf6]" />
          <span className="text-slate-300">30 queries / 7 days:</span>
          <span className="font-bold text-white">Used {rateLimitUsed}</span>
          <span className="text-slate-500">•</span>
          <span className={`font-bold ${rateLimitRemaining > 5 ? 'text-[#00ff88]' : 'text-amber-400'}`}>
            {rateLimitRemaining} Remaining
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Search Bar (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Search Hashtag (Cache-First)
            </h3>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Hashtag Name</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs text-slate-500 font-mono">#</span>
                <input
                  type="text"
                  value={hashtagInput}
                  onChange={(e) => setHashtagInput(e.target.value)}
                  placeholder="tarot"
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => handleSearch()}
              disabled={isSearching || rateLimitRemaining <= 0}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Search className="w-4 h-4" />
              {isSearching ? 'Checking Cache & Querying...' : 'Search Hashtag Quota-Safe'}
            </button>

            {searchNotice && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  searchNotice.includes('cache')
                    ? 'bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88]'
                    : searchNotice.includes('Rate limit')
                    ? 'bg-red-500/10 border border-red-500/30 text-red-300'
                    : 'bg-violet-500/10 border border-violet-500/30 text-violet-300'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="font-mono">{searchNotice}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Table (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white uppercase tracking-wider">
              Recently Searched Hashtags History ({history.length})
            </span>
            <button
              onClick={fetchHistory}
              disabled={isLoading}
              className="text-[11px] font-mono text-violet-400 hover:text-white flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>

          {history.length > 0 ? (
            <div className="rounded-xl border border-[#2a2a35] bg-[#1a1a1f] overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#111115] border-b border-[#2a2a35] text-[10px] text-slate-400 font-mono uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Hashtag</th>
                    <th className="py-2.5 px-3">Last Queried</th>
                    <th className="py-2.5 px-3">Result Count</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a35]/60 text-slate-300">
                  {history.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-900/40">
                      <td className="py-2.5 px-3 font-semibold text-white font-mono">
                        #{item.hashtag}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-400">
                        {new Date(item.last_searched_at).toLocaleDateString()}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#00ff88]">
                        {item.result_count.toLocaleString()} posts
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleSearch(item.hashtag)}
                          className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] font-semibold text-slate-200 transition"
                        >
                          Re-search
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#111115] border border-[#2a2a35] text-center space-y-2">
              <Clock className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs font-semibold text-white">No cached hashtags in the last 7 days</p>
              <p className="text-[10px] text-zinc-500 font-mono max-w-sm mx-auto">
                Search a hashtag above to initialize the 7-day query cache and preserve your 30 queries quota.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
