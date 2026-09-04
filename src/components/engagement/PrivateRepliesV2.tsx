'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  User,
  Heart,
  Clock,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { toast } from 'sonner';
import { firestoreLogs, PrivateReplyLog } from '@/lib/firestore-logs';

interface PrivateRepliesV2Props {
  isLive?: boolean;
}

export function PrivateRepliesV2({ isLive: propIsLive }: PrivateRepliesV2Props) {
  const [comments, setComments] = useState<any[]>([]);
  const [selectedComment, setSelectedComment] = useState<any | null>(null);
  const [replyText, setReplyText] = useState(
    'Hey {username}! Thanks for your comment on our daily Reel — here is your private link: https://shiningtarot.com/daily'
  );
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [dispatchedLogs, setDispatchedLogs] = useState<PrivateReplyLog[]>([]);

  const fetchLiveComments = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/instagram/private-replies?mediaId=179492802481');
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      if (data.comments && data.comments.length > 0) {
        setComments(data.comments);
        setSelectedComment(data.comments[0]);
        setIsLive(true);
      } else {
        setComments([]);
        setSelectedComment(null);
        setIsLive(Boolean(data.live));
      }
    } catch {
      setIsLive(false);
      setComments([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveComments();
    setDispatchedLogs(firestoreLogs.getPrivateReplies());

    const unsub = firestoreLogs.onSnapshot(() => {
      setDispatchedLogs([...firestoreLogs.getPrivateReplies()]);
    });
    return () => unsub();
  }, []);

  const handleSendPrivateReply = async () => {
    if (!selectedComment) {
      toast.error('Please select an inbound comment first');
      return;
    }

    setIsSending(true);
    try {
      const compiledMessage = replyText.replace('{username}', selectedComment.username);
      const res = await fetch('/api/instagram/private-replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commentId: selectedComment.id,
          recipientUsername: selectedComment.username,
          message: compiledMessage,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Private reply dispatched! WAMID: ${data.wamid}`);
      } else {
        toast.error(data.error || 'Failed to dispatch private reply');
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 23: Private Replies (Comment to DM v2)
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
              POST /{'{ig-comment-id}'}/private_replies – Dispatches a 1-to-1 private DM thread directly to public Reel commenters
            </p>
          </div>
        </div>

        <button
          onClick={fetchLiveComments}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Comments
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (6 cols): Comments Feed */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white uppercase tracking-wider">
              1. Inbound Public Comments (Reel 179492802481)
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              {comments.length} Comments
            </span>
          </div>

          {comments.length > 0 ? (
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {comments.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedComment(c)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    selectedComment?.id === c.id
                      ? 'bg-[#8b5cf6]/15 border-[#8b5cf6] shadow-sm'
                      : 'bg-[#1a1a1f] border-[#2a2a35] hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-violet-400" />
                      @{c.username}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      ID: {c.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{c.text}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-zinc-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-pink-400" /> {c.likeCount || 0}
                    </span>
                    <span>{c.timestamp ? new Date(c.timestamp).toLocaleTimeString() : 'Just now'}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-[#111115] border border-[#2a2a35] text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs font-semibold text-zinc-300">
                No live comments detected on Reel 179492802481
              </p>
              <p className="text-[10px] text-zinc-500 max-w-sm mx-auto font-mono">
                When followers comment &quot;price please&quot; or &quot;link&quot; on your live Reel, they will stream here in real time.
              </p>
            </div>
          )}
        </div>

        {/* Right Column (6 cols): Private Reply Composer & Audit */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              2. Compose Direct Thread Private Reply
            </h3>

            {selectedComment ? (
              <div className="p-2.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs">
                <span className="text-slate-400 text-[10px]">Replying Privately to:</span>
                <p className="font-semibold text-white">@{selectedComment.username}</p>
                <p className="text-[11px] text-slate-400 truncate">&ldquo;{selectedComment.text}&rdquo;</p>
              </div>
            ) : (
              <div className="text-xs text-amber-300 p-2.5 rounded bg-amber-500/10 border border-amber-500/20">
                Select a comment from the left to target
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Message (Supports {'{username}'} variable)</label>
              <textarea
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            <button
              onClick={handleSendPrivateReply}
              disabled={isSending || !selectedComment}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Dispatching Private Reply...' : 'Send Private Reply (Comment to DM)'}
            </button>
          </div>

          {/* Audit Trail */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Live Dispatched Private Replies ({dispatchedLogs.length})
              </h3>
              <span className="text-[10px] font-mono text-[#00ff88]">onSnapshot Active</span>
            </div>

            {dispatchedLogs.length > 0 ? (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {dispatchedLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-2.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-white">@{log.recipient_username}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">{log.wamid}</p>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-500 text-center py-4">
                No private replies dispatched yet today
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
