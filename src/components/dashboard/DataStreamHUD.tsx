'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Database, Activity, Cpu } from 'lucide-react';
import { ProcessedData } from '@prisma/client';

export interface DataStreamPayload {
  queueLength: number;
  totalProcessed: number;
  recentData: ProcessedData[];
}

export function DataStreamHUD({ initialData }: { initialData: DataStreamPayload }) {
  const router = useRouter();
  const { queueLength, totalProcessed, recentData } = initialData;

  // Auto-Refresh: Poll every 10 seconds to keep telemetry live
  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, 10000);
    return () => clearInterval(interval);
  }, [router]);

  const isLagging = queueLength > 500;

  return (
    <div className="space-y-8">
      {/* Metric Cards (The Radar) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`border rounded-xl p-6 relative overflow-hidden group ${
            isLagging
              ? 'bg-amber-950/20 border-amber-800/50'
              : 'bg-zinc-900/50 border-zinc-800'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity ${
            isLagging ? 'from-amber-500/10' : 'from-lime-500/5'
          } to-transparent`} />
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-zinc-400">Raw Edge Buffer (Upstash)</p>
              <h2 className={`text-4xl font-bold mt-1 ${isLagging ? 'text-amber-400' : 'text-white'}`}>
                {queueLength}
              </h2>
            </div>
            <div className={`p-3 rounded-lg border shadow-inner ${
              isLagging ? 'bg-amber-950/50 border-amber-800/50' : 'bg-zinc-950 border-zinc-800/50'
            }`}>
              <Activity className={`h-5 w-5 ${isLagging ? 'text-amber-400' : 'text-zinc-300'}`} />
            </div>
          </div>
          <p className="text-xs text-zinc-500">
            {isLagging ? '⚠️ Worker is lagging behind ingestion' : 'Awaiting DeepSeek AI Processing'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-zinc-400">Total Processed (PostgreSQL)</p>
              <h2 className="text-4xl font-bold text-white mt-1">{totalProcessed}</h2>
            </div>
            <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800/50 shadow-inner">
              <Database className="h-5 w-5 text-emerald-400" />
            </div>
          </div>
          <p className="text-xs text-zinc-500">Successfully extracted & synced</p>
        </motion.div>
      </div>

      {/* The Intelligence Feed */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-[#0a0a0a] border border-zinc-800/80 rounded-xl overflow-hidden backdrop-blur-sm"
      >
        <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between">
          <h2 className="font-semibold text-white flex items-center gap-2">
            <Cpu className="h-4 w-4 text-lime-400" />
            Live Intelligence Feed
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left font-mono">
            <thead className="text-xs text-zinc-400 bg-zinc-900/80 uppercase border-b border-zinc-800">
              <tr>
                <th className="px-6 py-3 font-medium">Timestamp</th>
                <th className="px-6 py-3 font-medium">Source URL</th>
                <th className="px-6 py-3 font-medium">Sentiment</th>
                <th className="px-6 py-3 font-medium">Extracted Entities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {recentData.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-zinc-500 font-sans">
                    No data processed yet. Wait for the next cron cycle.
                  </td>
                </tr>
              ) : (
                recentData.map((data) => (
                  <tr key={data.id} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="px-6 py-4 text-zinc-500 text-xs">
                      {new Date(data.createdAt).toISOString()}
                    </td>
                    <td className="px-6 py-4 text-zinc-300 truncate max-w-[200px]">
                      <a href={data.sourceUrl} target="_blank" rel="noreferrer" className="hover:text-lime-400 underline decoration-zinc-700 underline-offset-4">
                        {data.sourceUrl}
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        data.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        data.sentiment === 'Negative' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                      }`}>
                        {data.sentiment}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {Array.isArray(data.extractedEntities) && data.extractedEntities.map((entity: any, i: number) => (
                          <span key={i} className="px-2 py-0.5 bg-zinc-900 text-lime-400/80 border border-lime-500/20 rounded text-[10px] tracking-wide">
                            {typeof entity === 'string' ? entity : JSON.stringify(entity)}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
