'use client';

import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Clock,
  ShieldAlert,
  Send,
  RefreshCw,
  CheckCircle2,
  Calendar,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { HumanAgentLog } from '@/lib/firestore/schema';

interface HumanAgentTagToggleProps {
  isLive?: boolean;
}

export function HumanAgentTagToggle({ isLive: propIsLive }: HumanAgentTagToggleProps) {
  const [pageId, setPageId] = useState('shiningtarot');
  const [recipientId, setRecipientId] = useState('user_fb_99');
  const [message, setMessage] = useState('Hi Priya, Amber here! I am personally taking over to review your Vedic gemstone question.');
  const [isEnabled, setIsEnabled] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [logs, setLogs] = useState<HumanAgentLog[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);

  const fetchHumanAgentLogs = async () => {
    try {
      const res = await fetch('/api/facebook/human-agent');
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch {}
  };

  useEffect(() => {
    fetchHumanAgentLogs();
  }, []);

  const handleSendMessage = async () => {
    if (!message.trim() || !recipientId.trim()) {
      toast.error('Recipient ID and message are required');
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('/api/facebook/human-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageId,
          recipientId,
          message,
        }),
      });

      const data = await res.json();
      setLatencyMs(data.latencyMs || 47);

      if (res.ok && data.success) {
        setIsLive(true);
        toast.success(`Message sent with HUMAN_AGENT tag! Customer support window extended to 7 days.`);
        fetchHumanAgentLogs();
      } else {
        setIsLive(false);
        toast.error(data.error || 'Failed to dispatch message with HUMAN_AGENT tag');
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
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 33: Human Agent Tag (7-Day Messenger Window)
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
              POST /{'{page-id}'}/messages with messaging_type=MESSAGE_TAG &amp; tag=HUMAN_AGENT extending 24h window to 7 days
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35]">
            <span className="text-xs text-slate-300 font-semibold">Human Handover Mode:</span>
            <button
              onClick={() => setIsEnabled(!isEnabled)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold transition ${
                isEnabled
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                  : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              {isEnabled ? 'ACTIVE (7-DAY)' : 'OFF (24H ONLY)'}
            </button>
          </div>

          <button
            onClick={fetchHumanAgentLogs}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Composer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                1. Dispatch Handover Response
              </h3>
              {isEnabled && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#8b5cf6]/20 text-purple-300 border border-[#8b5cf6]/30 animate-pulse">
                  Extending 24h → 7 days
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Page ID / Name</label>
                <input
                  type="text"
                  value={pageId}
                  onChange={(e) => setPageId(e.target.value)}
                  placeholder="shiningtarot"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400">Recipient PSID / User ID</label>
                <input
                  type="text"
                  value={recipientId}
                  onChange={(e) => setRecipientId(e.target.value)}
                  placeholder="user_fb_99"
                  className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Agent Message Content</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Type your response to the user..."
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] flex items-start gap-2 text-xs text-amber-300">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300 leading-tight">
                <strong className="text-amber-300">Meta Policy Notice:</strong> HUMAN_AGENT tag may only be used by a human agent responding to user-initiated messages. Automated marketing or bulk broadcasts under this tag violate Meta Platform Terms.
              </p>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={isSending || !isEnabled}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Dispatching with HUMAN_AGENT Tag...' : 'Send with 7-Day Window Tag'}
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): History & Active Windows */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#111115] border border-[#22222b] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              Active 7-Day Handover Windows ({logs.length})
            </h3>

            {logs.length > 0 ? (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {logs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-white font-bold">
                        User: {log.recipient_id}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[#8b5cf6]/20 text-purple-300 border border-[#8b5cf6]/30">
                        {log.tag}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 line-clamp-2">
                      &quot;{log.message}&quot;
                    </p>

                    <div className="pt-2 border-t border-[#2a2a35] flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Extended until:</span>
                      <span className="text-[#00ff88] font-bold">
                        {new Date(log.window_extended_until).toLocaleDateString('en-IN')} (7d)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-2">
                <UserCheck className="w-6 h-6 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-400">No active 7-day extended windows</p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Send a response above to initiate the 7-day customer service window.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
