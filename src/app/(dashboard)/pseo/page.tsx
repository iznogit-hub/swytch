'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, Trash2, ExternalLink, RefreshCw, Layers, TrendingUp, 
  Sparkles, Cpu, ShieldCheck, Clock, CheckCircle2, AlertTriangle, ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';

interface PseoPageData {
  id: string;
  slug: string;
  topic: string;
  seoTitle: string;
  cluster?: string;
  status?: string;
  failureReason?: string;
  createdAt: string;
}

interface QueueStats {
  blogPending: number;
  explorePending: number;
  legacyPending: number;
  totalPending: number;
  blogPublished: number;
  explorePublished: number;
  activeModel: string;
}

export default function PseoDashboardPage() {
  const [pages, setPages] = useState<PseoPageData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [queueStats, setQueueStats] = useState<QueueStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [dripping, setDripping] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<'xai' | 'groq'>('groq');
  const [clusterFilter, setClusterFilter] = useState<'all' | 'explore' | 'blog'>('all');
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchPages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/pseo/list');
      if (res.ok) {
        const data = await res.json();
        setPages(data.pages || []);
        setTotalCount(data.totalCount || 0);
        if (data.queueStats) {
          setQueueStats(data.queueStats);
        }
      }
    } catch (err) {
      console.error('Failed to fetch pSEO pages:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/pseo/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.model) setSelectedModel(data.model);
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  useEffect(() => {
    fetchPages();
    fetchSettings();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setFeedbackMsg(null);
    try {
      const targetCluster = clusterFilter === 'explore' ? 'explore' : 'blog';
      const res = await fetch('/api/pseo/generate', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          model: selectedModel,
          cluster: targetCluster
        })
      });
      const data = await res.json();
      if (res.ok) {
        setFeedbackMsg({
          type: 'success',
          text: `Processed ${data.processed?.length || 0} page(s) via ${data.model?.toUpperCase()} (${data.cluster})`
        });
        fetchPages();
      } else {
        setFeedbackMsg({
          type: 'error',
          text: data.error || 'Failed to generate page'
        });
      }
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Generation error' });
    } finally {
      setGenerating(false);
    }
  };

  const handleDripBatch = async () => {
    setDripping(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch('/api/cron/pseo-drip?limit=10');
      const data = await res.json();
      if (res.ok) {
        setFeedbackMsg({
          type: 'success',
          text: `Controlled Drip: ${data.processed || 0} pages published. Remaining queue: ${data.queueRemaining ?? 'synced'}`
        });
        fetchPages();
      } else {
        setFeedbackMsg({
          type: 'error',
          text: data.error || 'Drip batch failed'
        });
      }
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Drip batch request failed' });
    } finally {
      setDripping(false);
    }
  };

  const handleModelChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newModel = e.target.value as 'xai' | 'groq';
    setSelectedModel(newModel);
    try {
      await fetch('/api/pseo/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: newModel })
      });
    } catch (err) {
      console.error('Failed to save model setting:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this programmatic SEO page?')) return;

    setDeletingId(id);
    try {
      const res = await fetch('/api/pseo/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (res.ok) {
        setPages(prev => prev.filter(p => p.id !== id));
        setTotalCount(prev => Math.max(0, prev - 1));
      } else {
        alert('Failed to delete page');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting page');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <FileText className="h-8 w-8 text-lime-400" />
              Programmatic SEO Command
            </h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/20 text-xs font-semibold text-lime-400">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse"></span>
              Auto-Drip Active
            </span>
          </div>
          <p className="text-zinc-400 mt-2 text-sm max-w-2xl">
            Autonomous multi-tier programmatic engine. Real-time Reddit/web intelligence auto-seeds into Redis, drip-publishing optimized long-form content with Groq and xAI circuit-breaking.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Multi-Tier Model Selector */}
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono">
            <Cpu className="h-4 w-4 text-lime-400" />
            <select 
              value={selectedModel}
              onChange={handleModelChange}
              className="bg-transparent text-xs text-zinc-200 font-semibold outline-none cursor-pointer"
            >
              <option value="groq" className="bg-zinc-900 text-white">Tier 1: Groq (Ultra-Fast)</option>
              <option value="xai" className="bg-zinc-900 text-white">Tier 2: xAI (Grok-3 Deep)</option>
            </select>
          </div>
          
          <button
            onClick={fetchPages}
            disabled={loading || generating || dripping}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 px-3.5 py-2 rounded-xl border border-zinc-800 text-xs font-medium transition-all disabled:opacity-50"
            title="Refresh database records & Redis queues"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin text-lime-400' : ''}`} />
            Sync
          </button>

          {/* Controlled Paced Drip Trigger */}
          <button
            onClick={handleDripBatch}
            disabled={loading || generating || dripping}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-600/20 disabled:opacity-50"
            title="Drip 10 articles immediately with anti-rate-limit pacing"
          >
            {dripping ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Clock className="h-3.5 w-3.5" />
            )}
            {dripping ? 'Dripping Batch...' : 'Drip Batch (10)'}
          </button>

          {/* Immediate Single Miner */}
          <button
            onClick={handleGenerate}
            disabled={loading || generating || dripping}
            className="flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-lime-400/20 disabled:opacity-50"
          >
            {generating ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {generating ? 'Mining...' : 'Mine 1 Now'}
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedbackMsg && (
        <div className={`p-4 rounded-xl border flex items-center justify-between text-xs font-mono animate-in fade-in duration-300 ${
          feedbackMsg.type === 'success' 
            ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300' 
            : 'bg-red-950/40 border-red-800/60 text-red-300'
        }`}>
          <div className="flex items-center gap-2">
            {feedbackMsg.type === 'success' ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className="h-4 w-4 text-red-400" />}
            <span>{feedbackMsg.text}</span>
          </div>
          <button onClick={() => setFeedbackMsg(null)} className="text-zinc-500 hover:text-white">&times;</button>
        </div>
      )}

      {/* Real-Time Telemetry HUD (4 Rich Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Published & Cluster Breakdown */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl relative overflow-hidden backdrop-blur-sm group hover:border-zinc-700 transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Live Published Pages</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-lime-500/10 text-lime-400 border border-lime-500/20">
              Database
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {totalCount.toLocaleString()}
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1 font-mono text-purple-400">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              {queueStats?.blogPublished ?? 0} Blog
            </span>
            <span className="text-zinc-600">&bull;</span>
            <span className="inline-flex items-center gap-1 font-mono text-lime-400">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>
              {queueStats?.explorePublished ?? 0} Explore
            </span>
          </div>
        </div>

        {/* Card 2: Blog Queue Backlog (Auto-Seeded from Data OS) */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl relative overflow-hidden backdrop-blur-sm group hover:border-purple-800/60 transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">Blog Queue Backlog</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
              Redis Buffer
            </span>
          </div>
          <div className="text-3xl font-extrabold text-purple-300 tracking-tight">
            {queueStats?.blogPending?.toLocaleString() ?? '...'}
          </div>
          <p className="mt-3 text-xs text-zinc-400 flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
            Auto-seeded from Data OS Reddit streams
          </p>
        </div>

        {/* Card 3: Explore Queue Backlog */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl relative overflow-hidden backdrop-blur-sm group hover:border-lime-800/60 transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Explore Queue Backlog</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-300 border border-zinc-700">
              Redis Buffer
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {queueStats?.explorePending?.toLocaleString() ?? '...'}
          </div>
          <p className="mt-3 text-xs text-zinc-400 flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-lime-400" />
            Target landing pages waiting to drip
          </p>
        </div>

        {/* Card 4: Tiered Router Failover Health */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl relative overflow-hidden backdrop-blur-sm group hover:border-emerald-800/60 transition-all">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">LLM Failover Router</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Circuit-Breaker
            </span>
          </div>
          <div className="text-lg font-bold text-white flex items-center gap-2 mt-1">
            <span>Groq</span>
            <span className="text-zinc-500">&rarr;</span>
            <span className="text-purple-400">xAI Grok-3</span>
          </div>
          <p className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            Zero-downtime rate limit protection
          </p>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl overflow-hidden backdrop-blur-sm shadow-xl">
        <div className="px-6 py-4 border-b border-zinc-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-zinc-950/60">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold text-white">Generated Content Index</h2>
            <span className="text-xs text-zinc-500 font-mono">Latest 100 pages</span>
          </div>

          {/* Cluster Filter Buttons */}
          <div className="flex items-center bg-zinc-900 border border-zinc-800 p-1 rounded-xl gap-1">
            <button
              onClick={() => setClusterFilter('all')}
              className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
                clusterFilter === 'all'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All ({totalCount})
            </button>
            <button
              onClick={() => setClusterFilter('blog')}
              className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
                clusterFilter === 'blog'
                  ? 'bg-purple-950/80 text-purple-300 border border-purple-800/50 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Blog ({queueStats?.blogPublished ?? '...'})
            </button>
            <button
              onClick={() => setClusterFilter('explore')}
              className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
                clusterFilter === 'explore'
                  ? 'bg-lime-950/80 text-lime-300 border border-lime-800/50 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Explore ({queueStats?.explorePublished ?? '...'})
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-900/40 border-b border-zinc-800 text-xs uppercase font-semibold text-zinc-500 tracking-wider">
              <tr>
                <th className="px-6 py-4">Topic / URL Path</th>
                <th className="px-6 py-4">Cluster</th>
                <th className="px-6 py-4">SEO Headline</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Created</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/40 font-mono text-xs">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500 font-sans">
                    <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-lime-400" />
                    Fetching real-time programmatic records...
                  </td>
                </tr>
              ) : pages.filter(p => clusterFilter === 'all' || (p.cluster || 'explore') === clusterFilter).length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500 font-sans">
                    No pages found under the &quot;{clusterFilter}&quot; cluster. Click &quot;Drip Batch (10)&quot; to begin publishing from the queue backlog!
                  </td>
                </tr>
              ) : (
                pages
                  .filter(p => clusterFilter === 'all' || (p.cluster || 'explore') === clusterFilter)
                  .map((page) => {
                    const clusterName = page.cluster || 'explore';
                    const livePath = `/${clusterName}/${page.slug}`;

                    return (
                      <tr key={page.id} className="hover:bg-zinc-800/30 transition-colors group">
                        <td className="px-6 py-4 font-sans">
                          <div className="font-semibold text-zinc-200 group-hover:text-lime-300 transition-colors">
                            {page.topic}
                          </div>
                          <div className="text-xs text-zinc-500 mt-0.5 font-mono">
                            {livePath}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {clusterName === 'blog' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                              /blog
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-lime-500/10 text-lime-400 border border-lime-500/20">
                              /explore
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate font-sans text-zinc-300" title={page.seoTitle}>
                          {page.seoTitle || <span className="text-zinc-600 italic">Auto-generated</span>}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {page.status === 'FAILED' ? (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20" title={page.failureReason || 'Failed'}>
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                              Failed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                              Indexed
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-zinc-500">
                          {new Date(page.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1">
                            <Link
                              href={livePath}
                              target="_blank"
                              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors inline-flex items-center"
                              title="View Live Webpage"
                            >
                              <ArrowUpRight className="w-4 h-4 text-lime-400" />
                            </Link>
                            <button
                              onClick={() => handleDelete(page.id)}
                              disabled={deletingId === page.id}
                              className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
                              title="Delete Page"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
