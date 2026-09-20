'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Link as LinkIcon, Activity } from 'lucide-react';

export function ScrapeTargetsManager() {
  const [targets, setTargets] = useState<string[]>([]);
  const [newTarget, setNewTarget] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTargets();
  }, []);

  const fetchTargets = async () => {
    try {
      const res = await fetch('/api/targets');
      const data = await res.json();
      if (res.ok) {
        setTargets(data.targets);
      }
    } catch (err) {
      console.error('Failed to fetch targets:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const addTarget = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTarget.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: newTarget.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to add target');
      }

      setTargets((prev) => [...prev, data.target]);
      setNewTarget('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeTarget = async (targetToRemove: string) => {
    try {
      const res = await fetch('/api/targets', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: targetToRemove }),
      });

      if (res.ok) {
        setTargets((prev) => prev.filter((t) => t !== targetToRemove));
      }
    } catch (err) {
      console.error('Failed to remove target:', err);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mt-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-indigo-400" />
            Live Scraper Targets
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Manage the URLs your Playwright bots monitor 24/7.
          </p>
        </div>
        <div className="bg-zinc-800 px-3 py-1 rounded-full text-xs font-medium text-zinc-300">
          {targets.length} Active Targets
        </div>
      </div>

      <form onSubmit={addTarget} className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <LinkIcon className="h-4 w-4 text-zinc-500" />
          </div>
          <input
            type="url"
            value={newTarget}
            onChange={(e) => setNewTarget(e.target.value)}
            placeholder="https://reddit.com/r/web3"
            className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || !newTarget}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add URL
        </button>
      </form>

      {error && (
        <div className="mb-4 text-sm text-red-400 bg-red-400/10 p-3 rounded-lg border border-red-400/20">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="animate-pulse flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-zinc-800 rounded-lg w-full"></div>
          ))}
        </div>
      ) : targets.length === 0 ? (
        <div className="text-center py-8 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
          <p className="text-zinc-500">No targets configured. Add a URL to begin scraping.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {targets.map((target, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between bg-zinc-950 border border-zinc-800 p-3 rounded-lg group hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
                <span className="text-zinc-300 text-sm truncate">{target}</span>
              </div>
              <button
                onClick={() => removeTarget(target)}
                className="text-zinc-500 hover:text-red-400 p-1.5 rounded-md hover:bg-red-400/10 transition-colors opacity-0 group-hover:opacity-100"
                title="Remove target"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
