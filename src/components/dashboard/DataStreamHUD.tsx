'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Database, Activity, Cpu, Radio, Sparkles, RefreshCw, Layers, CheckCircle2, AlertCircle } from 'lucide-react';
import { ProcessedData } from '@prisma/client';

export interface DataStreamPayload {
  rawQueueLength?: number;
  queueLength?: number; // legacy alias
  socialFirehoseLength?: number;
  pseoBridgeLength?: number;
  totalProcessed: number;
  recentData: ProcessedData[];
}

export function DataStreamHUD({ initialData }: { initialData: DataStreamPayload }) {
  const router = useRouter();
  const rawQueue = initialData.rawQueueLength ?? initialData.queueLength ?? 0;
  const socialQueue = initialData.socialFirehoseLength ?? 0;
  const pseoBridgeQueue = initialData.pseoBridgeLength ?? 0;
  const { totalProcessed, recentData } = initialData;

  const [processing, setProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Auto-Refresh every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, 15000);
    return () => clearInterval(interval);
  }, [router]);

  const handleProcessBuffer = async () => {
    setProcessing(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/cron/process-stream', {
        headers: {
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_CRON_SECRET || 'swytch_cron_secret_dev'}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback({
          type: 'success',
          text: `Processed ${data.processedCount ?? 0} item(s) via DeepSeek. Synced to Postgres & pSEO bridge.`
        });
        router.refresh();
      } else {
        setFeedback({
          type: 'error',
          text: data.error || 'Buffer processing failed'
        });
      }
    } catch (err: any) {
      setFeedback({ type: 'error', text: err.message || 'Request failed' });
    } finally {
      setProcessing(false);
    }
  };

  const isLagging = rawQueue > 500;

  return (
    <div className="space-y-8">
      {/* Metric Cards (4-Column Radar) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Raw Web Scraper Buffer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`border rounded-2xl p-5 relative overflow-hidden group ${
            isLagging ? 'bg-amber-950/20 border-amber-800/50' : 'bg-zinc-900/50 border-zinc-800'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Raw Web Ingestion</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-300 border border-zinc-700">
              os:raw_data_stream
            </span>
          </div>
          <div className={`text-3xl font-extrabold tracking-tight ${isLagging ? 'text-amber-400' : 'text-white'}`}>
            {rawQueue.toLocaleString()}
          </div>
          <p className="mt-3 text-xs text-zinc-500 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-lime-400" />
            Playwright bot buffer awaiting DeepSeek
          </p>
        </motion.div>

        {/* Card 2: Live Social Firehose Buffer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden group hover:border-cyan-800/60 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">Live Social Firehose</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              swytch:live_intent_queue
            </span>
          </div>
          <div className="text-3xl font-extrabold text-cyan-300 tracking-tight">
            {socialQueue.toLocaleString()}
          </div>
          <p className="mt-3 text-xs text-zinc-400 flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            Reddit & Bluesky intent firehose stream
          </p>
        </motion.div>

        {/* Card 3: pSEO Auto-Seeded Bridge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden group hover:border-purple-800/60 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">pSEO Auto-Bridge</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20">
              os:pseo_keyword_queue_blog
            </span>
          </div>
          <div className="text-3xl font-extrabold text-purple-300 tracking-tight">
            {pseoBridgeQueue.toLocaleString()}
          </div>
          <p className="mt-3 text-xs text-zinc-400 flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-purple-400" />
            Trending topics piped into SEO blog queue
          </p>
        </motion.div>

        {/* Card 4: Total Processed in PostgreSQL */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden group hover:border-emerald-800/60 transition-all"
        >
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Total Synced Sink</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              PostgreSQL
            </span>
          </div>
          <div className="text-3xl font-extrabold text-white tracking-tight">
            {totalProcessed.toLocaleString()}
          </div>
          <p className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5" />
            Entities & sentiments structured by DeepSeek
          </p>
        </motion.div>
      </div>

      {/* Action Bar & Feedback */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/60">
        <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping"></span>
          <span>Telemetry active &bull; Auto-syncing every 15s</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => router.refresh()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
          <button
            onClick={handleProcessBuffer}
            disabled={processing || rawQueue === 0}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-lime-500 hover:bg-lime-400 text-zinc-950 text-xs font-bold transition-all shadow-md shadow-lime-500/20 disabled:opacity-40"
          >
            {processing ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
            {processing ? 'Processing...' : 'Process Buffer Now'}
          </button>
        </div>
      </div>

      {feedback && (
        <div className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-mono ${
          feedback.type === 'success' ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300' : 'bg-red-950/40 border-red-800/60 text-red-300'
        }`}>
          {feedback.type === 'success' ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <AlertCircle className="h-4 w-4 text-red-400" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* The Live Intelligence Feed Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-[#0a0a0a] border border-zinc-800/80 rounded-2xl overflow-hidden backdrop-blur-sm shadow-xl"
      >
        <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-950/50">
          <h2 className="font-semibold text-white flex items-center gap-2 text-sm">
            <Cpu className="h-4 w-4 text-lime-400" />
            Live Intelligence Sink (DeepSeek Extracted)
          </h2>
          <span className="text-xs text-zinc-500 font-mono">Showing latest 50</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left font-mono">
            <thead className="text-xs text-zinc-400 bg-zinc-900/80 uppercase border-b border-zinc-800">
              <tr>
                <th className="px-6 py-3.5 font-medium">Timestamp</th>
                <th className="px-6 py-3.5 font-medium">Source URL</th>
                <th className="px-6 py-3.5 font-medium">Sentiment</th>
                <th className="px-6 py-3.5 font-medium">Extracted Entities & pSEO Bridge Topics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50 text-xs">
              {recentData.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-zinc-500 font-sans">
                    No intelligence records processed yet. Run <code className="text-lime-400 font-mono">npm run data-os:processor</code> or click &quot;Process Buffer Now&quot; above.
                  </td>
                </tr>
              ) : (
                recentData.map((data) => {
                  const entities = Array.isArray(data.extractedEntities) ? data.extractedEntities : [];
                  
                  return (
                    <tr key={data.id} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="px-6 py-4 text-zinc-500 text-xs whitespace-nowrap">
                        {new Date(data.createdAt).toLocaleTimeString()} &bull; {new Date(data.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-zinc-300 truncate max-w-[220px]">
                        <a href={data.sourceUrl} target="_blank" rel="noreferrer" className="hover:text-lime-400 underline decoration-zinc-700 underline-offset-4" title={data.sourceUrl}>
                          {data.sourceUrl}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          data.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          data.sentiment === 'Negative' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                        }`}>
                          {data.sentiment}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1.5 max-w-xl">
                          {entities.map((entity: any, i: number) => {
                            const entityStr = typeof entity === 'string' ? entity : JSON.stringify(entity);
                            const isPseoBridge = entityStr.toLowerCase().includes('tarot') || 
                                                 entityStr.toLowerCase().includes('meaning') || 
                                                 entityStr.toLowerCase().includes('reading');
                            
                            return (
                              <span 
                                key={i} 
                                className={`px-2 py-0.5 rounded text-[10px] tracking-wide border ${
                                  isPseoBridge 
                                    ? 'bg-purple-950/50 text-purple-300 border-purple-500/30' 
                                    : 'bg-zinc-900 text-lime-400/80 border-lime-500/20'
                                }`}
                              >
                                {entityStr}
                              </span>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
