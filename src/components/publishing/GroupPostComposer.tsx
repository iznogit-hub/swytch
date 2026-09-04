'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Send,
  Shield,
  EyeOff,
  Building,
  RefreshCw,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { toast } from 'sonner';
import { GroupPostLog } from '@/lib/firestore/schema';

interface GroupPostComposerProps {
  isLive?: boolean;
}

export function GroupPostComposer({ isLive: propIsLive }: GroupPostComposerProps) {
  const [groupId, setGroupId] = useState('grp_shining_vip_1');
  const [message, setMessage] = useState('Weekly community tarot spread is now live for all VIP Inner Circle members! Share your card insights below.');
  const [postedAs, setPostedAs] = useState<'PAGE' | 'ANONYMOUS' | 'PERSONAL'>('PAGE');
  const [asPageId, setAsPageId] = useState('shiningtarot');
  const [isPosting, setIsPosting] = useState(false);
  const [publishedPostId, setPublishedPostId] = useState<string | null>(null);
  const [logs, setLogs] = useState<GroupPostLog[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchGroupLogs = async () => {
    try {
      const res = await fetch('/api/facebook/groups');
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch {}
  };

  useEffect(() => {
    fetchGroupLogs();
  }, []);

  const handlePost = async () => {
    if (!message.trim()) {
      toast.error('Post message is required');
      return;
    }

    setIsPosting(true);
    try {
      const res = await fetch('/api/facebook/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupId,
          message,
          postedAs,
          asPageId: postedAs === 'PAGE' ? asPageId : undefined,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        setPublishedPostId(data.postId);
        toast.success(`Dispatched post to Facebook Group as ${postedAs}! Post ID: ${data.postId}`);
        fetchGroupLogs();
      } else {
        setIsLive(false);
        toast.error(data.error || 'Failed to dispatch group post');
      }
    } catch (err: any) {
      setIsLive(false);
      toast.error(err.message || 'Network error');
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 35: Groups — Posting as Page &amp; Anonymous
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
              POST /{'{group-id}'}/feed with as_page_id or anonymous post parameter for VIP community groups
            </p>
          </div>
        </div>

        <button
          onClick={fetchGroupLogs}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Group Logs
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Identity & Composer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Select Posting Identity &amp; Group Target
            </h3>

            {/* 3 Identity Options */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPostedAs('PAGE')}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                  postedAs === 'PAGE'
                    ? 'bg-blue-600/15 border-blue-500 text-white'
                    : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400 hover:border-slate-600'
                }`}
              >
                <Building className="w-4 h-4 mb-2 text-blue-400" />
                <span className="text-xs font-bold block">Post as Page</span>
                <span className="text-[10px] text-slate-400">Official Brand Voice</span>
              </button>

              <button
                type="button"
                onClick={() => setPostedAs('ANONYMOUS')}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                  postedAs === 'ANONYMOUS'
                    ? 'bg-purple-600/15 border-purple-500 text-white'
                    : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400 hover:border-slate-600'
                }`}
              >
                <EyeOff className="w-4 h-4 mb-2 text-purple-400" />
                <span className="text-xs font-bold block">Anonymous Post</span>
                <span className="text-[10px] text-slate-400">Hidden Author ID</span>
              </button>

              <button
                type="button"
                onClick={() => setPostedAs('PERSONAL')}
                className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${
                  postedAs === 'PERSONAL'
                    ? 'bg-emerald-600/15 border-emerald-500 text-white'
                    : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400 hover:border-slate-600'
                }`}
              >
                <Shield className="w-4 h-4 mb-2 text-emerald-400" />
                <span className="text-xs font-bold block">Personal Profile</span>
                <span className="text-[10px] text-slate-400">Creator Amber</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Target Facebook Group ID</label>
                <input
                  type="text"
                  value={groupId}
                  onChange={(e) => setGroupId(e.target.value)}
                  placeholder="grp_shining_vip_1"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
              </div>

              {postedAs === 'PAGE' && (
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Page ID (as_page_id)</label>
                  <input
                    type="text"
                    value={asPageId}
                    onChange={(e) => setAsPageId(e.target.value)}
                    placeholder="shiningtarot"
                    className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Community Discussion Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={handlePost}
              disabled={isPosting}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-[#8b5cf6] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Send className="w-4 h-4" />
              {isPosting ? 'Dispatching to Group...' : `Dispatch Group Post (${postedAs})`}
            </button>

            {publishedPostId && (
              <div className="p-3 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 text-xs font-mono text-[#00ff88] flex items-center justify-between">
                <span>✓ Post Published: {publishedPostId}</span>
                <span>Mode: {postedAs}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (5 cols): Group Post History */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" />
              Recent Group Dispatches ({logs.length})
            </h3>

            {logs.length > 0 ? (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-purple-300 font-bold truncate max-w-[140px]">
                        {log.post_id}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {log.posted_as}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 line-clamp-2">
                      &quot;{log.message}&quot;
                    </p>

                    <div className="pt-1.5 border-t border-[#2a2a35] flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Group: {log.group_id}</span>
                      <span className="text-[#00ff88] font-bold">{log.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <Users className="w-6 h-6 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No group posts dispatched yet</p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Select identity and target group to post via Meta Graph API v23.0.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
