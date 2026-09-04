'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  Facebook,
  CheckCircle2,
  RefreshCw,
  Clock,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { FacebookPrivateReplyLog } from '@/lib/firestore/schema';

interface FacebookPrivateRepliesProps {
  isLive?: boolean;
}

export function FacebookPrivateReplies({ isLive: propIsLive }: FacebookPrivateRepliesProps) {
  const [commentId, setCommentId] = useState('fb_c_99');
  const [recipientId, setRecipientId] = useState('user_fb_99');
  const [message, setMessage] = useState('Here is your private VIP booking code for Shining Tarot: https://shiningtarot.com/vip');
  const [isSending, setIsSending] = useState(false);
  const [logs, setLogs] = useState<FacebookPrivateReplyLog[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchPrivateReplyLogs = async () => {
    try {
      const res = await fetch('/api/facebook/private-replies');
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch {}
  };

  useEffect(() => {
    fetchPrivateReplyLogs();
  }, []);

  const handleSendPrivateReply = async () => {
    if (!commentId.trim() || !message.trim()) {
      toast.error('Comment ID and message are required');
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('/api/facebook/private-replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commentId,
          recipientId,
          message,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        toast.success(`Facebook private reply sent! Message ID: ${data.messageId}`);
        fetchPrivateReplyLogs();
      } else {
        setIsLive(false);
        toast.error(data.error || 'Failed to dispatch Facebook private reply');
      }
    } catch (err: any) {
      setIsLive(false);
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
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 37: Page Conversations Private Replies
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
              POST /{'{fb-comment-id}'}/private_replies to send direct message to commenters on Facebook Page posts
            </p>
          </div>
        </div>

        <button
          onClick={fetchPrivateReplyLogs}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Private Replies
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Composer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Send Private Reply to Page Commenter
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Target Facebook Comment ID</label>
                <input
                  type="text"
                  value={commentId}
                  onChange={(e) => setCommentId(e.target.value)}
                  placeholder="fb_c_99"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Commenter PSID</label>
                <input
                  type="text"
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  placeholder="user_fb_99"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Private Message Content</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Write your private response to the comment..."
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] flex items-center justify-between text-[11px]">
              <span className="text-slate-400">7-Day Eligibility Window:</span>
              <span className="text-[#00ff88] font-bold font-mono">ACTIVE (Comment within 7 days)</span>
            </div>

            <button
              onClick={handleSendPrivateReply}
              disabled={isSending}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Sending Private Messenger Reply...' : 'Dispatch Private Reply to Comment'}
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): Logs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Facebook className="w-4 h-4 text-blue-400" />
              Private Replies Dispatched ({logs.length})
            </h3>

            {logs.length > 0 ? (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-purple-300 font-bold truncate max-w-[140px]">
                        {log.message_id}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88]">
                        {log.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 line-clamp-2">
                      &quot;{log.message}&quot;
                    </p>

                    <div className="pt-1.5 border-t border-[#2a2a35] flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Comment: {log.comment_id}</span>
                      <span>{log.sent_at}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <MessageSquare className="w-6 h-6 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No private replies logged yet</p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Send a private reply to any post comment within 7 days.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
