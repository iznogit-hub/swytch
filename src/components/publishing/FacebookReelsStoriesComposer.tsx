'use client';

import React, { useState, useEffect } from 'react';
import {
  Film,
  Sparkles,
  Upload,
  Send,
  RefreshCw,
  Layers,
  Facebook,
  Play,
  Image as ImageIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { FacebookReelStoryLog } from '@/lib/firestore/schema';

interface FacebookReelsStoriesComposerProps {
  isLive?: boolean;
}

export function FacebookReelsStoriesComposer({ isLive: propIsLive }: FacebookReelsStoriesComposerProps) {
  const [pageId, setPageId] = useState('shiningtarot');
  const [type, setType] = useState<'REEL' | 'STORY'>('REEL');
  const [mediaUrl, setMediaUrl] = useState('https://cdn.loyalties.space/test-fb-reel.mp4');
  const [caption, setCaption] = useState('Daily Vedic Transit Predictions & Tarot Card of the Day! ✨ #ShiningTarot #VedicAstrology');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedMediaId, setPublishedMediaId] = useState<string | null>(null);
  const [logs, setLogs] = useState<FacebookReelStoryLog[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/facebook/reels-stories');
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch {}
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handlePublish = async () => {
    if (!mediaUrl.trim()) {
      toast.error('Media URL is required');
      return;
    }

    setIsPublishing(true);
    try {
      const res = await fetch('/api/facebook/reels-stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId,
          type,
          mediaUrl,
          caption,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        setPublishedMediaId(data.mediaId);
        toast.success(`Published Facebook ${type}! Media ID: ${data.mediaId}`);
        fetchLogs();
      } else {
        setIsLive(false);
        toast.error(data.error || `Failed to publish Facebook ${type}`);
      }
    } catch (err: any) {
      setIsLive(false);
      toast.error(err.message || 'Network error');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 38: Facebook Reels &amp; Stories via Page API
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
              POST /{'{page-id}'}/video_reels and POST /{'{page-id}'}/photos for Facebook Reels &amp; 24h Stories
            </p>
          </div>
        </div>

        <button
          onClick={fetchLogs}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Media
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Composer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            {/* Format Selector */}
            <div className="flex items-center gap-2 p-1 rounded-xl bg-[#0e0e12] border border-[#2a2a35]">
              <button
                type="button"
                onClick={() => setType('REEL')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 ${
                  type === 'REEL'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-4 h-4" />
                Facebook 9:16 Video Reel
              </button>
              <button
                type="button"
                onClick={() => setType('STORY')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-2 ${
                  type === 'STORY'
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                24h Facebook Page Story
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Target Facebook Page ID</label>
              <input
                type="text"
                value={pageId}
                onChange={(e) => setPageId(e.target.value)}
                placeholder="shiningtarot"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Public CDN Media URL (.mp4 or .jpg)</label>
              <input
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://shiningtarot.com/media/video.mp4"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
              />
            </div>

            {type === 'REEL' && (
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Reel Caption</label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}

            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Upload className="w-4 h-4" />
              {isPublishing ? `Publishing Facebook ${type}...` : `Publish Facebook ${type}`}
            </button>

            {publishedMediaId && (
              <div className="p-3 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 text-xs font-mono text-[#00ff88] flex items-center justify-between">
                <span>✓ Media Published Live: {publishedMediaId}</span>
                <span>Type: {type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (5 cols): Media History */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Facebook className="w-4 h-4 text-blue-400" />
              Published Facebook Media ({logs.length})
            </h3>

            {logs.length > 0 ? (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-white font-bold truncate max-w-[140px]">
                        {log.media_id}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {log.type}
                      </span>
                    </div>

                    {log.caption && (
                      <p className="text-[11px] text-slate-300 line-clamp-2">
                        {log.caption}
                      </p>
                    )}

                    <div className="pt-1.5 border-t border-[#2a2a35] flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Status: {log.status}</span>
                      <span>{log.created_at}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <Film className="w-6 h-6 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No Facebook Reels or Stories logged yet</p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Publish a vertical 9:16 Reel or 24h Story to start tracking.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
