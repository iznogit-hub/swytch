'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Activity, Crosshair, Smartphone, Globe, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { TelemetryPayload } from '@/app/(dashboard)/telemetry/page';

interface LiveTelemetryHUDProps {
  initialData: TelemetryPayload;
}

const maskPhone = (phone: string | null) => {
  if (!phone) return 'Unknown';
  if (phone.length <= 4) return phone;
  return `+${phone.substring(0, 4)} ****${phone.substring(phone.length - 2)}`;
};

export function LiveTelemetryHUD({ initialData }: LiveTelemetryHUDProps) {
  const router = useRouter();
  const { queues, crm } = initialData;

  // Auto-Refresh Logic (15 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, 15000);
    return () => clearInterval(interval);
  }, [router]);

  // Determine System Health based on processing queue
  let healthStatus = 'bg-emerald-500';
  let healthIcon = <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
  let healthText = 'Optimal Velocity';

  if (queues.processingQueue > 500) {
    healthStatus = 'bg-yellow-500';
    healthIcon = <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    healthText = 'Queue Stalled / High Load';
  } else if (queues.processingQueue > 2000) {
    healthStatus = 'bg-red-500';
    healthIcon = <AlertTriangle className="w-5 h-5 text-red-500" />;
    healthText = 'System Overloaded';
  }

  // Calculate total audience hits for progress bars
  const totalAudienceHits = crm.audienceSegments.reduce((sum, seg) => sum + (seg._sum.hitCount || 0), 0);

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Health Status */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white">
              Mission Control <span className="text-emerald-500">HUD</span>
            </h1>
            <p className="text-zinc-500 font-mono text-sm mt-2 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              REAL-TIME ORCHESTRATION LAYER
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-[#111] border border-zinc-800 px-4 py-2 rounded-lg">
            {healthIcon}
            <span className="text-sm font-semibold text-white tracking-wide">{healthText}</span>
            <span className="text-xs text-zinc-500 font-mono">P_Q: {queues.processingQueue}</span>
          </div>
        </div>

        {/* Top Metrics Bar (The Radar) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Activity className="w-24 h-24 text-emerald-500" />
            </div>
            <p className="text-sm font-semibold text-zinc-500 mb-1">Active Firehose</p>
            <h3 className="text-4xl font-black text-white font-mono tracking-tight">{queues.liveIntentQueue.toLocaleString()}</h3>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-sky-500/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Crosshair className="w-24 h-24 text-sky-500" />
            </div>
            <p className="text-sm font-semibold text-zinc-500 mb-1">Outreach Queue</p>
            <h3 className="text-4xl font-black text-white font-mono tracking-tight">{queues.executionQueue.toLocaleString()}</h3>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-violet-500/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Smartphone className="w-24 h-24 text-violet-500" />
            </div>
            <p className="text-sm font-semibold text-zinc-500 mb-1">Verified Captures</p>
            <h3 className="text-4xl font-black text-white font-mono tracking-tight">{crm.totalConverted.toLocaleString()}</h3>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-orange-500/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Globe className="w-24 h-24 text-orange-500" />
            </div>
            <p className="text-sm font-semibold text-zinc-500 mb-1">Global Intent Stream</p>
            <h3 className="text-4xl font-black text-white font-mono tracking-tight">{queues.telemetryStream.toLocaleString()}</h3>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* The Sniper Feed (Recent Conversions) */}
          <div className="lg:col-span-2 bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-emerald-500" />
              The Sniper Feed
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-sm">
                <thead className="text-zinc-500 border-b border-zinc-800 uppercase text-xs">
                  <tr>
                    <th className="py-3 px-2">Time</th>
                    <th className="py-3 px-2">Source</th>
                    <th className="py-3 px-2">Target Intent</th>
                    <th className="py-3 px-2">Contact Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {crm.recentLeads.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-zinc-600">No recent conversions found.</td>
                    </tr>
                  )}
                  {crm.recentLeads.map((lead, idx) => (
                    <motion.tr 
                      key={idx} 
                      initial={{ opacity: 0, x: -10 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: 0.1 * idx }}
                      className="hover:bg-zinc-900/50 transition-colors"
                    >
                      <td className="py-4 px-2 text-zinc-500">
                        {new Date(lead.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="py-4 px-2">
                        <span className="px-2 py-1 bg-zinc-800 text-zinc-300 rounded text-xs">
                          {lead.source}
                        </span>
                      </td>
                      <td className="py-4 px-2">
                        <span className="text-emerald-400 font-semibold truncate max-w-[150px] inline-block">
                          {lead.topic}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-zinc-300">
                        {maskPhone(lead.phoneNumber)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Audience Distribution Matrix */}
          <div className="bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-sky-500" />
              Audience Demand Matrix
            </h3>
            
            <div className="space-y-6">
              {crm.audienceSegments.length === 0 ? (
                <div className="text-center text-zinc-600 py-8 font-mono text-sm">Awaiting telemetry...</div>
              ) : (
                crm.audienceSegments.map((segment, idx) => {
                  const count = segment._sum.hitCount || 0;
                  const percentage = totalAudienceHits > 0 ? Math.round((count / totalAudienceHits) * 100) : 0;
                  
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-300 font-medium truncate max-w-[200px]">{segment.dominantIntent}</span>
                        <span className="text-emerald-500 font-mono font-bold">{percentage}%</span>
                      </div>
                      <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="bg-emerald-500 h-2 rounded-full"
                        />
                      </div>
                      <div className="text-xs text-zinc-600 font-mono text-right">{count.toLocaleString()} hits</div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
