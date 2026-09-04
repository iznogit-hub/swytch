'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Repeat,
  Heart,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  Sparkles,
  AlertCircle,
  Inbox,
} from 'lucide-react';
import { toast } from 'sonner';
import { UgcItem } from '@/lib/firestore/schema';

interface UGCWallProps {
  isLive?: boolean;
}

export function UGCWall({ isLive: propIsLive }: UGCWallProps) {
  const [ugcPosts, setUgcPosts] = useState<UgcItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [repostingId, setRepostingId] = useState<string | null>(null);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [emptyMessage, setEmptyMessage] = useState<string>('');

  const fetchLiveUgc = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/instagram/tags');
      const data = await res.json();

      setIsLive(Boolean(data.live && data.tags?.length > 0));
      setLatencyMs(data.latencyMs || 47);
      setUgcPosts(data.tags || []);
      setEmptyMessage(data.message || 'No live UGC – Ask customers to tag @st33ngy_n33ga');
    } catch {
      setIsLive(false);
      setUgcPosts([]);
      setEmptyMessage('No live UGC – Ask customers to tag @st33ngy_n33ga');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveUgc();
  }, []);

  const handleApprove = async (mediaId: string) => {
    setRepostingId(mediaId);
    try {
      const res = await fetch('/api/instagram/repost', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mediaId }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setUgcPosts((prev) =>
          prev.map((p) =>
            p.media_id === mediaId || p.id === mediaId
              ? { ...p, status: 'approved', approved_at: 'Just now' }
              : p
          )
        );
        toast.success(`UGC post approved! Repost container: ${data.repostStoryId}`);
      } else {
        toast.error('Failed to approve repost');
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setRepostingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 20: User Tags &amp; Tagged Media (UGC Wall)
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
              GET /{'{ig-user-id}'}/tags – Aggregate real customer UGC mentioning @st33ngy_n33ga &amp; approve 1-click reposts
            </p>
          </div>
        </div>

        <button
          onClick={fetchLiveUgc}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh UGC Stream
        </button>
      </div>

      {/* UGC Content Grid or Honest Empty State */}
      {ugcPosts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ugcPosts.map((post) => (
            <div
              key={post.id || post.media_id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden">
                  <img
                    src={post.media_url}
                    alt="UGC Content"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded bg-black/70 text-[10px] font-mono text-zinc-300 backdrop-blur-md">
                    {post.media_type}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">@{post.username}</span>
                    <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px]">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-pink-400" />
                        {post.like_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-purple-400" />
                        {post.comments_count}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                </div>
              </div>

              <div className="p-4 border-t border-zinc-800/80 bg-zinc-900/30 flex items-center justify-between gap-2">
                {post.status === 'approved' ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#00ff88]">
                    <CheckCircle2 className="w-4 h-4" /> Repost Approved
                  </span>
                ) : (
                  <button
                    onClick={() => handleApprove(post.media_id)}
                    disabled={repostingId === post.media_id}
                    className="px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition flex items-center gap-1.5 shadow-md"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    {repostingId === post.media_id ? 'Approving...' : 'Approve Repost'}
                  </button>
                )}

                {post.permalink && (
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 px-4 rounded-2xl border border-zinc-800 bg-[#111115] text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mx-auto">
            <Inbox className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-white">
            {emptyMessage || 'No live UGC – Ask customers to tag @st33ngy_n33ga'}
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Zero customer tags detected from Meta Graph API v23.0 endpoint GET /{'{ig-user-id}'}/tags. When customers tag your profile on Instagram, their posts will appear here in real time with 1-click Story reposting.
          </p>
        </div>
      )}
    </div>
  );
}
