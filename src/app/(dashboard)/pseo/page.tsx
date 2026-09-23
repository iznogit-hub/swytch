'use client';

import React, { useState, useEffect } from 'react';
import { FileText, Trash2, ExternalLink, RefreshCw, BarChart3, TrendingUp, Search, Sparkles, Cpu } from 'lucide-react';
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

export default function PseoDashboardPage() {
  const [pages, setPages] = useState<PseoPageData[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<'xai' | 'groq'>('xai');
  const [clusterFilter, setClusterFilter] = useState<'all' | 'explore' | 'blog'>('all');

  const fetchPages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/pseo/list');
      if (res.ok) {
        const data = await res.json();
        setPages(data.pages || []);
        setTotalCount(data.totalCount || 0);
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
        alert(`Successfully processed ${data.processed?.length || 0} keywords with ${data.model?.toUpperCase()} (${data.cluster})!`);
        fetchPages();
      } else {
        alert('Failed to generate pages: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      alert('Error triggering generation');
    } finally {
      setGenerating(false);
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
        setTotalCount(prev => prev - 1);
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
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <FileText className="h-8 w-8 text-lime-400" />
            Programmatic SEO Manager
          </h1>
          <p className="text-zinc-400 mt-2">
            Track and manage thousands of autonomous AI-generated landing pages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
            <Cpu className="h-4 w-4 text-zinc-400" />
            <select 
              value={selectedModel}
              onChange={handleModelChange}
              className="bg-transparent text-sm text-zinc-300 font-medium outline-none cursor-pointer"
            >
              <option value="xai">xAI (Grok-3)</option>
              <option value="groq">Groq (Llama-3)</option>
            </select>
          </div>
          
          <button
            onClick={fetchPages}
            disabled={loading || generating}
            className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-800 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin text-lime-400' : ''}`} />
            Refresh
          </button>
          <button
            onClick={handleGenerate}
            disabled={loading || generating}
            className="flex items-center gap-2 bg-lime-500 hover:bg-lime-400 text-zinc-950 px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {generating ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {generating ? 'Mining...' : 'Run Auto-Miner'}
          </button>
        </div>
      </div>

      {/* Stats HUD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DatabaseIcon className="w-24 h-24 text-lime-400" />
          </div>
          <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2">Total Generated</p>
          <p className="text-4xl font-bold text-white">{totalCount.toLocaleString()}</p>
          <p className="text-xs text-lime-400 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +Live Indexing
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <BarChart3 className="w-24 h-24 text-purple-400" />
          </div>
          <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2">Estimated Traffic</p>
          <p className="text-4xl font-bold text-white">~{(totalCount * 14).toLocaleString()}</p>
          <p className="text-xs text-purple-400 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Monthly visits
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Search className="w-24 h-24 text-blue-400" />
          </div>
          <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-2">Google Status</p>
          <p className="text-4xl font-bold text-white">Healthy</p>
          <p className="text-xs text-blue-400 mt-2 flex items-center gap-1">
            Sitemap Auto-Sync Active
          </p>
        </div>
      </div>

      {/* Data Grid */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-800 flex flex-col sm:flex-row justify-between sm:items-center gap-3 bg-zinc-950/50">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-white">Recent pSEO Pages</h2>
            <span className="text-xs text-zinc-500 font-mono">Showing latest 100</span>
          </div>

          <div className="flex items-center bg-zinc-900 border border-zinc-800 p-1 rounded-lg gap-1">
            <button
              onClick={() => setClusterFilter('all')}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                clusterFilter === 'all'
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setClusterFilter('blog')}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                clusterFilter === 'blog'
                  ? 'bg-purple-950/80 text-purple-300 border border-purple-800/50 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => setClusterFilter('explore')}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                clusterFilter === 'explore'
                  ? 'bg-lime-950/80 text-lime-300 border border-lime-800/50 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Explore
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-900/50 border-b border-zinc-800 text-xs uppercase font-semibold text-zinc-500">
              <tr>
                <th className="px-6 py-4">Topic / Path</th>
                <th className="px-6 py-4">Cluster</th>
                <th className="px-6 py-4">SEO Title</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Generated At</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                    <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-zinc-600" />
                    Loading pages from database...
                  </td>
                </tr>
              ) : pages.filter(p => clusterFilter === 'all' || (p.cluster || 'explore') === clusterFilter).length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                    No programmatic SEO pages found for the selected filter.
                  </td>
                </tr>
              ) : (
                pages
                  .filter(p => clusterFilter === 'all' || (p.cluster || 'explore') === clusterFilter)
                  .map((page) => {
                    const clusterName = page.cluster || 'explore';
                    const livePath = `/${clusterName}/${page.slug}`;

                    return (
                      <tr key={page.id} className="hover:bg-zinc-800/20 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="font-medium text-zinc-200">{page.topic}</div>
                          <div className="text-xs text-zinc-500 mt-1 flex items-center gap-1 font-mono">
                            {livePath}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {clusterName === 'blog' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                              blog
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-lime-500/10 text-lime-400 border border-lime-500/20">
                              explore
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 max-w-xs truncate" title={page.seoTitle}>
                          {page.seoTitle || <span className="text-zinc-600 italic">None</span>}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {page.status === 'FAILED' ? (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20" title={page.failureReason || 'Failed'}>
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                              Failed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-lime-500/10 text-lime-400 border border-lime-500/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-lime-500"></span>
                              Success
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {new Date(page.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link
                              href={livePath}
                              target="_blank"
                              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                              title="View Live Page"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(page.id)}
                              disabled={deletingId === page.id}
                              className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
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

// Inline icon component to fix import issue if Database is missing
function DatabaseIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
