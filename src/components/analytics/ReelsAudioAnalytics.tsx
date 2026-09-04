'use client';

import React, { useState, useEffect } from 'react';
import {
  Music,
  TrendingUp,
  Share2,
  RefreshCw,
  Sparkles,
  BarChart3,
  Play,
  Volume2,
} from 'lucide-react';
import { toast } from 'sonner';
import { ReelsAudioLog } from '@/lib/firestore/schema';

interface ReelsAudioAnalyticsProps {
  isLive?: boolean;
}

export function ReelsAudioAnalytics({ isLive: propIsLive }: ReelsAudioAnalyticsProps) {
  const [mediaId, setMediaId] = useState('179492802481');
  const [audioData, setAudioData] = useState<ReelsAudioLog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchAudioAnalytics = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/instagram/reels-audio?mediaId=${mediaId}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      if (data.audio) {
        setAudioData(data.audio);
        setIsLive(true);
      } else {
        setAudioData(null);
        setIsLive(false);
      }
    } catch {
      setIsLive(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAudioAnalytics();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 28: Reels Audio &amp; Remix Analytics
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
              GET /{'{ig-media-id}'}?fields=audio_title,artist_name – Track trending sounds, viral remix volume &amp; sound reach attribution
            </p>
          </div>
        </div>

        <button
          onClick={fetchAudioAnalytics}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Audio Stats
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Target (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Query Media Audio Telemetry
            </h3>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Reel Media ID</label>
              <input
                type="text"
                value={mediaId}
                onChange={(e) => setMediaId(e.target.value)}
                placeholder="179492802481"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            <button
              onClick={fetchAudioAnalytics}
              disabled={isLoading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Music className="w-4 h-4" />
              {isLoading ? 'Querying Graph API Audio...' : 'Query Audio Telemetry'}
            </button>
          </div>
        </div>

        {/* Right Stats (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {audioData ? (
            <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 text-white flex items-center justify-center shadow-lg">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{audioData.audio_title}</h4>
                    <p className="text-xs text-violet-300 font-mono">By {audioData.artist_name}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-[#00ff88] border border-emerald-500/30 font-bold">
                  TRENDING SOUND
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-center">
                  <span className="text-[10px] text-slate-400 block">Remix Posts</span>
                  <span className="text-base font-bold font-mono text-white">
                    {audioData.remix_count?.toLocaleString()}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-center">
                  <span className="text-[10px] text-slate-400 block">Avg Reach / Sound</span>
                  <span className="text-base font-bold font-mono text-[#00ff88]">
                    {audioData.avg_reach?.toLocaleString()}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-center">
                  <span className="text-[10px] text-slate-400 block">Queried</span>
                  <span className="text-xs font-mono text-slate-300 mt-1 block">
                    {audioData.queried_at}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#111115] border border-[#2a2a35] text-center space-y-2">
              <Music className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs font-semibold text-white">No live audio telemetry loaded</p>
              <p className="text-[10px] text-zinc-500 font-mono max-w-sm mx-auto">
                Query Reel 179492802481 above to pull live sound titles and remix reach.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
