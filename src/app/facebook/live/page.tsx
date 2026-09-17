'use client';

import React, { useState } from 'react';
import {
  Radio,
  Play,
  Square,
  Copy,
  CheckCircle2,
  Users,
  MessageSquare,
  Video,
  Share2,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function LiveStudioPage() {
  const [liveTitle, setLiveTitle] = useState('Daily Live Tarot Spread & Vedic Q&A with Amber');
  const [targetType, setTargetType] = useState<'PAGE' | 'GROUP' | 'BOTH'>('BOTH');
  const [isLive, setIsLive] = useState(false);
  const [streamInfo, setStreamInfo] = useState<{
    liveVideoId: string;
    streamUrl: string;
    secureStreamUrl: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [viewers, setViewers] = useState(184);

  const [liveComments, setLiveComments] = useState([
    { id: 'lc_1', user: 'priya_m', text: 'Card #3 resonated so deeply 🙏', time: '10s ago' },
    { id: 'lc_2', user: 'vikram_growth', text: 'Can you draw a card for career growth?', time: '25s ago' },
    { id: 'lc_3', user: 'ananya_tarot', text: 'Is the 78-card deck restocked on shiningtarot.com?', time: '40s ago' },
  ]);

  const handleStartLive = async () => {
    const res = await metaGraph.createLiveVideo(targetType, liveTitle);
    setStreamInfo(res);
    setIsLive(true);
  };

  const handleEndLive = () => {
    setIsLive(false);
    setStreamInfo(null);
    alert('Live broadcast ended! Saved to Facebook Page VOD archive.');
  };

  const handleCopyRtmp = () => {
    if (streamInfo) {
      navigator.clipboard.writeText(streamInfo.secureStreamUrl);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-red-600/20 text-red-400">
                <Radio className="h-5 w-5 animate-pulse" />
              </div>
              <h1 className="text-xl font-bold text-white">SWYTCH Live Studio (Feature 31)</h1>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Stream live video simultaneously to Facebook Pages and Groups with RTMP and live comment moderation.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isLive ? (
              <span className="flex items-center gap-1.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 text-xs font-bold animate-pulse">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                LIVE STREAMING • {viewers} VIEWERS
              </span>
            ) : (
              <span className="rounded-full bg-zinc-800 text-zinc-400 px-3 py-1 text-xs font-semibold">
                Studio Offline
              </span>
            )}
          </div>
        </div>

        {/* Live Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Stream Controller & Setup (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-6 shadow-xl">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Video className="h-4 w-4 text-violet-400" />
                Live Broadcast Setup
              </h2>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Broadcast Title
                </label>
                <input
                  type="text"
                  value={liveTitle}
                  onChange={(e) => setLiveTitle(e.target.value)}
                  disabled={isLive}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-3 text-xs text-zinc-100 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Target Destination
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setTargetType('PAGE')}
                    disabled={isLive}
                    className={`p-2.5 rounded-xl text-xs font-semibold border transition ${
                      targetType === 'PAGE'
                        ? 'bg-violet-600 text-white border-violet-500 shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    FB Page Only
                  </button>
                  <button
                    onClick={() => setTargetType('GROUP')}
                    disabled={isLive}
                    className={`p-2.5 rounded-xl text-xs font-semibold border transition ${
                      targetType === 'GROUP'
                        ? 'bg-violet-600 text-white border-violet-500 shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    FB Group Only
                  </button>
                  <button
                    onClick={() => setTargetType('BOTH')}
                    disabled={isLive}
                    className={`p-2.5 rounded-xl text-xs font-semibold border transition ${
                      targetType === 'BOTH'
                        ? 'bg-violet-600 text-white border-violet-500 shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                    }`}
                  >
                    Page + Group (Simulcast)
                  </button>
                </div>
              </div>

              {/* Start / Stop Broadcast Action */}
              {!isLive ? (
                <button
                  onClick={handleStartLive}
                  className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(239,68,68,0.4)] transition flex items-center justify-center gap-2"
                >
                  <Play className="h-4 w-4 fill-white" />
                  Generate Stream Key & Go Live
                </button>
              ) : (
                <button
                  onClick={handleEndLive}
                  className="w-full py-3.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-red-400 font-bold text-sm border border-red-500/30 transition flex items-center justify-center gap-2"
                >
                  <Square className="h-4 w-4 fill-red-400" />
                  End Live Broadcast
                </button>
              )}

              {/* RTMP Credentials */}
              {streamInfo && (
                <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">OBS / StreamYard RTMP URL</span>
                    <button
                      onClick={handleCopyRtmp}
                      className="text-xs text-violet-400 hover:underline flex items-center gap-1"
                    >
                      {copiedKey ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedKey ? 'Copied Secure URL' : 'Copy Stream URL'}
                    </button>
                  </div>
                  <input
                    readOnly
                    value={streamInfo.secureStreamUrl}
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 p-2 text-[11px] font-mono text-zinc-300"
                  />
                  <p className="text-[10px] text-zinc-500">
                    Paste this into OBS Studio or StreamYard to broadcast directly to SWYTCH connected destinations.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Comments Feed (5 Cols) */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl flex flex-col justify-between h-[520px]">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-violet-400" />
                  Live Chat Feed
                </h2>
                <span className="text-[10px] text-zinc-500 font-mono">Realtime Webhook Stream</span>
              </div>

              <div className="space-y-2.5 overflow-y-auto max-h-[380px] custom-scrollbar pr-1">
                {liveComments.map((comment) => (
                  <div key={comment.id} className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-violet-300">@{comment.user}</span>
                      <span className="text-[10px] text-zinc-500">{comment.time}</span>
                    </div>
                    <p className="text-zinc-200">{comment.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-800 text-[11px] text-zinc-500 text-center">
              Auto-moderator active • Toxic comments auto-muted
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
