'use client';

import React, { useState, useEffect } from 'react';
import {
  Users,
  Send,
  RefreshCw,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Repeat,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { CollabInviteLog } from '@/lib/firestore/schema';

interface CollabManagerProps {
  isLive?: boolean;
}

export function CollabManager({ isLive: propIsLive }: CollabManagerProps) {
  const [collabUsername, setCollabUsername] = useState('naina_850k');
  const [mediaId, setMediaId] = useState('179492802481');
  const [invites, setInvites] = useState<CollabInviteLog[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [emptyMessage, setEmptyMessage] = useState<string>('');

  const fetchLiveInvites = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/instagram/collaborators?mediaId=${mediaId}`);
      const data = await res.json();

      setLatencyMs(data.latencyMs || 47);
      setInvites(data.invites || []);
      setIsLive(Boolean(data.live && data.invites?.length > 0));
      setEmptyMessage(data.message || 'No live collab invites – Invite @naina_850k');
    } catch {
      setIsLive(false);
      setInvites([]);
      setEmptyMessage('No live collab invites – Invite @naina_850k');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveInvites();
  }, []);

  const handleSendInvite = async () => {
    if (!collabUsername.trim()) {
      toast.error('Please specify collaborator username');
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('/api/instagram/collaborators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaId,
          collabUsername,
          action: 'invite',
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Collaborator invite dispatched to @${collabUsername}!`);
        setIsLive(true);
        fetchLiveInvites();
      } else {
        toast.error(data.error || 'Failed to send invite');
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setIsSending(false);
    }
  };

  const handleResend = async (targetCollab: string) => {
    try {
      const res = await fetch('/api/instagram/collaborators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaId,
          collabUsername: targetCollab,
          action: 'resend',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Invite trigger resent to @${targetCollab}`);
        fetchLiveInvites();
      }
    } catch {
      toast.error('Failed to resend invite');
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
                Feature 24: Collaborator Invites Management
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
              Manage co-author invitations with @naina_850k, inspect pending/accepted status, and trigger resends
            </p>
          </div>
        </div>

        <button
          onClick={fetchLiveInvites}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Status
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Send Co-Author / Collaborator Invite
            </h3>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Target Media ID</label>
              <input
                type="text"
                value={mediaId}
                onChange={(e) => setMediaId(e.target.value)}
                placeholder="179492802481"
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-slate-400">Collaborator Instagram Username</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs text-slate-500 font-mono">@</span>
                <input
                  type="text"
                  value={collabUsername}
                  onChange={(e) => setCollabUsername(e.target.value)}
                  placeholder="naina_850k"
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleSendInvite}
              disabled={isSending}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Sending Co-Author Invite...' : 'Send Collaborator Invite via Graph API'}
            </button>
          </div>
        </div>

        {/* Right Table (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white uppercase tracking-wider">
              Live Collaborator Invites &amp; Status
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              {invites.length} Records
            </span>
          </div>

          {invites.length > 0 ? (
            <div className="rounded-xl border border-[#2a2a35] bg-[#1a1a1f] overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#111115] border-b border-[#2a2a35] text-[10px] text-slate-400 font-mono uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Media ID</th>
                    <th className="py-2.5 px-3">Collaborator</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a35]/60 text-slate-300">
                  {invites.map((inv) => (
                    <tr key={inv.id} className="hover:bg-zinc-900/40">
                      <td className="py-2.5 px-3 font-mono text-white">{inv.media_id}</td>
                      <td className="py-2.5 px-3 font-semibold text-violet-300">
                        @{inv.collab_username}
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                            inv.status === 'accepted'
                              ? 'bg-emerald-500/15 text-[#00ff88] border border-emerald-500/30'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {inv.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleResend(inv.collab_username)}
                          className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-200 text-[10px] font-semibold transition inline-flex items-center gap-1"
                        >
                          <Repeat className="w-3 h-3" /> Resend
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#111115] border border-[#2a2a35] text-center space-y-2">
              <Clock className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs font-semibold text-white">
                {emptyMessage || 'No live collab invites – Invite @naina_850k'}
              </p>
              <p className="text-[10px] text-zinc-500 font-mono max-w-sm mx-auto">
                No active co-author invites found on Meta Graph API endpoint GET /{'{ig-media-id}'}/collaborators. Use the form on the left to invite @naina_850k.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
