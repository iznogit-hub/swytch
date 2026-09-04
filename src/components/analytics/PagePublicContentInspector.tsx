'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Facebook,
  Users,
  TrendingUp,
  RefreshCw,
  Eye,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Share2,
  Heart,
  MessageCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { PagePublicMetadataLog } from '@/lib/firestore/schema';
import { useLiveBrandConfigs } from '@/lib/product-config';

interface PagePublicContentInspectorProps {
  isLive?: boolean;
}

export function PagePublicContentInspector({ isLive: propIsLive }: PagePublicContentInspectorProps) {
  const { activeProduct } = useLiveBrandConfigs();
  const [query, setQuery] = useState(activeProduct?.fb_page_id || 'shiningtarot');
  const [pages, setPages] = useState<PagePublicMetadataLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchPageMetadata = async (targetQuery?: string) => {
    setLoading(true);
    const target = targetQuery || query;
    try {
      const res = await fetch(`/api/facebook/pages?pageId=${encodeURIComponent(target)}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      if (data.pages) {
        setPages(data.pages);
      }
      if (data.live) {
        setIsLive(true);
        toast.success(`Queried live Facebook Page: ${target}`);
      } else {
        setIsLive(false);
      }
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPageMetadata();
  }, []);

  useEffect(() => {
    if (activeProduct?.fb_page_id) {
      setQuery(activeProduct.fb_page_id);
      fetchPageMetadata(activeProduct.fb_page_id);
    }
  }, [activeProduct]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Facebook className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 29: Page Public Content &amp; Metadata Access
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
              Inspect 100+ public Tarot &amp; Astrology Pages (fan_count, engagement rate, top posts) without scraping
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchPageMetadata()}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-4 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Page ID or username (e.g. shiningtarot, vedicastro)"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          onClick={() => fetchPageMetadata()}
          disabled={loading || !query.trim()}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-blue-600/20"
        >
          <Search className="w-3.5 h-3.5" />
          {loading ? 'Querying Graph API...' : 'Inspect Live Page'}
        </button>
      </div>

      {/* Monitored Pages Table */}
      <div className="rounded-2xl bg-[#111115] border border-[#22222b] overflow-hidden">
        <div className="p-4 border-b border-[#22222b] flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            Monitored Facebook Public Pages ({pages.length})
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            Permission: pages_read_engagement
          </span>
        </div>

        {pages.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#1a1a1f] text-slate-400 uppercase text-[10px] font-mono border-b border-[#2a2a35]">
                <tr>
                  <th className="p-3">Page Name / ID</th>
                  <th className="p-3">Fan Count (Live)</th>
                  <th className="p-3">Engagement Rate</th>
                  <th className="p-3">Top Post</th>
                  <th className="p-3">Queried At</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22222b] text-slate-200">
                {pages.map((p) => (
                  <tr key={p.id} className="hover:bg-[#16161c] transition">
                    <td className="p-3">
                      <p className="font-bold text-white">{p.page_name}</p>
                      <p className="text-[10px] font-mono text-slate-500">{p.page_id}</p>
                    </td>
                    <td className="p-3 font-mono font-bold text-[#00ff88]">
                      {p.fan_count ? p.fan_count.toLocaleString() : '0'}
                    </td>
                    <td className="p-3 font-mono text-purple-300">
                      {p.engagement_rate}
                    </td>
                    <td className="p-3 max-w-xs">
                      <p className="truncate text-slate-300 text-[11px]">{p.top_post_message || 'No post text'}</p>
                      <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3 text-pink-500" /> {p.top_post_likes || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3 text-blue-400" /> {p.top_post_comments || 0}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-[11px] font-mono text-slate-400">
                      {p.queried_at}
                    </td>
                    <td className="p-3">
                      {p.isLive ? (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                          LIVE v23.0
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          CACHED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center space-y-2">
            <Facebook className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="text-xs font-semibold text-amber-300">
              NO LIVE DATA – Connect Facebook Page {activeProduct?.fb_page_name || activeProduct?.name || 'Page'} (pages_manage_posts pages_read_engagement)
            </p>
            <p className="text-[10px] text-zinc-500 font-mono">
              Add a public Page ID or username above to inspect real-time followers and engagement without scraping.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
