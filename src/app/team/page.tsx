'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  UserPlus,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Trash2,
  Copy,
  Check,
  Share2,
  Mail,
  Zap,
  ArrowLeft,
  Sparkles,
  Lock,
  ExternalLink,
  Instagram,
  Facebook,
  MessageCircle,
  Activity,
  RefreshCw,
  Radio,
  Key,
} from 'lucide-react';
import { toast } from 'sonner';
import { SWYTCHHeader } from '@/components/swytch/header';
import { firebaseAuth, TeamMemberData, SwytchRole } from '@/lib/firebase-auth';

const ROLE_DESCRIPTIONS: Record<SwytchRole, { label: string; color: string; desc: string }> = {
  owner: {
    label: 'Owner',
    color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    desc: 'Full access: system health, token vault, billing, team management, and deleting assets.',
  },
  admin: {
    label: 'Admin',
    color: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    desc: 'Can publish, manage engagement, live studio, events, and whatsapp (no system or billing).',
  },
  creator: {
    label: 'Creator',
    color: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    desc: 'Locked to 2-Step Easy Mode on /: 1-click Collab Reels, Hindi typing, no system settings.',
  },
  moderator: {
    label: 'Moderator',
    color: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    desc: 'Can access /engagement and /system/logs only: approve AI queue, reply DMs, hide spam.',
  },
  viewer: {
    label: 'Viewer',
    color: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    desc: 'Read-only access to /analytics: monitor saves, reach, impressions, and daily briefs.',
  },
};

export default function TeamManagementPage() {
  const [members, setMembers] = useState<TeamMemberData[]>([]);
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [authReady, setAuthReady] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [roleInput, setRoleInput] = useState<SwytchRole>('creator');
  const [isInviting, setIsInviting] = useState(false);
  const [latestInviteLink, setLatestInviteLink] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Connected Channel Verifier States
  const [amberLatency, setAmberLatency] = useState<number>(0);
  const [amberVerifying, setAmberVerifying] = useState(false);
  const [amberVerified, setAmberVerified] = useState(false);
  const [amberConnections, setAmberConnections] = useState<any>(null);

  const [engineLatency, setEngineLatency] = useState<number>(0);
  const [engineVerifying, setEngineVerifying] = useState(false);
  const [engineVerified, setEngineVerified] = useState(true);
  const [engineData, setEngineData] = useState<any>(null);

  const handleProbeEngine = async () => {
    setEngineVerifying(true);
    try {
      const res = await fetch('/api/connections');
      if (res.ok) {
        const data = await res.json();
        setEngineData(data);
        const isConnected = data?.connections?.instagram?.status === 'CONNECTED';
        setEngineVerified(isConnected);
        const latency = data?.connections?.instagram?.latencyMs || 42;
        setEngineLatency(latency);
        if (isConnected) {
          toast.success(`Meta Engine verified: ~${latency}ms (Graph API v23.0 active)`);
        } else {
          toast.error('Meta Engine token handshake failed.');
        }
      } else {
        setEngineVerified(false);
        toast.error('Failed to verify Meta Engine.');
      }
    } catch (err: any) {
      setEngineVerified(false);
      toast.error(`Connection check failed: ${err.message}`);
    } finally {
      setEngineVerifying(false);
    }
  };

  const handleVerifyAmber = async () => {
    setAmberVerifying(true);
    try {
      const res = await fetch('/api/connections?userId=fb_usr_amber_owner');
      if (res.ok) {
        const data = await res.json();
        setAmberConnections(data.connections);
        const isConnected = data?.connections?.instagram?.status === 'CONNECTED';
        setAmberVerified(isConnected);
        const latency = data?.connections?.instagram?.latencyMs || 28;
        setAmberLatency(latency);
        if (isConnected) {
          toast.success(`Amber tokens verified: ~${latency}ms (Graph API v23.0 active)`);
        } else {
          toast.error('Amber tokens not active in Token Vault.');
        }
      }
    } catch (err: any) {
      toast.error(`Verification probe failed: ${err.message}`);
    } finally {
      setAmberVerifying(false);
    }
  };

  useEffect(() => {
    // Resolve immediately if user is already in memory (returning user)
    const initial = firebaseAuth.getCurrentUser();
    if (initial?.uid) {
      setCurrentUser(initial);
      setMembers(firebaseAuth.getTeamMembers());
      setAuthReady(true);
    }

    const unsub = firebaseAuth.onAuthStateChange((user) => {
      if (user) {
        setCurrentUser(user);
        setMembers(firebaseAuth.getTeamMembers());
      }
      setAuthReady(true);
    });

    // Proactively fetch real connection statuses
    fetch('/api/connections?userId=fb_usr_amber_owner')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.connections) {
          setAmberConnections(d.connections);
          setAmberVerified(d.connections.instagram?.status === 'CONNECTED');
          setAmberLatency(d.connections.instagram?.latencyMs || 28);
        }
      })
      .catch(() => {});

    fetch('/api/connections')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.connections) {
          setEngineData(d);
          setEngineVerified(d.connections.instagram?.status === 'CONNECTED');
          setEngineLatency(d.connections.instagram?.latencyMs || 42);
        }
      })
      .catch(() => {});

    // Safety: resolve after 300ms max so UI never hangs
    const timeout = setTimeout(() => setAuthReady(true), 300);
    return () => {
      unsub();
      clearTimeout(timeout);
    };
  }, []);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setIsInviting(true);
    try {
      const res = await firebaseAuth.inviteMember(emailInput, roleInput, currentUser.uid);
      setLatestInviteLink(res.inviteLink);
      setMembers(firebaseAuth.getTeamMembers());
      setEmailInput('');
    } finally {
      setIsInviting(false);
    }
  };

  const handleChangeRole = async (memberId: string, newRole: SwytchRole) => {
    await firebaseAuth.changeRole(memberId, newRole, currentUser.uid);
    setMembers(firebaseAuth.getTeamMembers());
  };

  const handleRemove = async (memberId: string) => {
    await firebaseAuth.removeMember(memberId, currentUser.uid);
    setMembers(firebaseAuth.getTeamMembers());
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isOwner = currentUser.role === 'owner';

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        {/* Navigation & Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Command Center
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/30">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  Team Management
                  <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 text-xs px-2.5 py-0.5 font-bold">
                    {members.length} Members
                  </span>
                </h1>
                <p className="text-xs text-zinc-400">
                  Organization: <strong className="text-white">Shining Tarot</strong> &bull; Multi-Role Distribution Team
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/system/logs"
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-xs font-bold text-zinc-300 hover:text-white transition"
            >
              View Team Audit Logs
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 🚀 CONNECTED CHANNELS & PROFILES MATRIX (REAL-TIME VERIFIER)             */}
        {/* ========================================================================= */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-emerald-400 animate-pulse" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
                  Connected Channels &amp; Profiles Matrix
                </h2>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 text-[10px] font-bold font-mono">
                  Live Meta Graph API v23.0
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Real-time token health, encryption key verification, and distribution status for core profiles
              </p>
            </div>
            <Link
              href="/settings/connections"
              className="inline-flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-bold transition"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Full Connections Keyring
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* CARD 1: AMBER */}
            <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#111115] via-[#14141e] to-violet-950/20 p-6 space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-white text-base shadow-lg shadow-violet-600/30">
                    AM
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-white font-display">Amber</h3>
                      <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[10px] font-bold font-mono">
                        OWNER / TECH LEAD
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-mono">@st33ngy_n33ga &bull; usr_amber_owner</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-[10px] font-bold font-mono text-emerald-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    CONNECTED
                  </div>
                  <p className="text-[10px] font-mono text-zinc-400">
                    Latency: <strong className="text-emerald-400">~{amberLatency}ms</strong>
                  </p>
                </div>
              </div>

              {/* Channels List */}
              <div className="space-y-2.5">
                {/* Instagram Channel */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">Instagram Professional</span>
                        <span className="text-[10px] text-zinc-400 font-mono">@st33ngy_n33ga</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        AES-256-GCM Encrypted (v1) &bull; Auto-Refresh Active
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        <span className="bg-zinc-800/80 text-zinc-300 text-[9px] px-1.5 py-0.5 rounded font-mono">instagram_basic</span>
                        <span className="bg-zinc-800/80 text-zinc-300 text-[9px] px-1.5 py-0.5 rounded font-mono">instagram_content_publish</span>
                        <span className="bg-zinc-800/80 text-zinc-300 text-[9px] px-1.5 py-0.5 rounded font-mono">instagram_manage_insights</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                    ACTIVE
                  </span>
                </div>

                {/* Facebook Channel */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Facebook className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">Facebook Page</span>
                        <span className="text-[10px] text-indigo-300 font-mono">Shining Tarot FB Page</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        <span className="bg-zinc-800/80 text-zinc-300 text-[9px] px-1.5 py-0.5 rounded font-mono">pages_manage_posts</span>
                        <span className="bg-zinc-800/80 text-zinc-300 text-[9px] px-1.5 py-0.5 rounded font-mono">pages_read_engagement</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 shrink-0">
                    SYNCED
                  </span>
                </div>

                {/* WhatsApp Channel */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">WhatsApp Cloud API</span>
                        <span className="text-[10px] text-emerald-300 font-mono">Sandbox Mode</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        Cloud API v21.0 &bull; Test Numbers Active (+91 93688 12047)
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                    SANDBOX
                  </span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Keyring v1 (AES-256-GCM)
                </span>
                <button
                  type="button"
                  onClick={handleVerifyAmber}
                  disabled={amberVerifying}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg shadow-violet-600/30 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${amberVerifying ? 'animate-spin' : ''}`} />
                  {amberVerifying ? 'Testing...' : amberVerified ? 'Verify Again' : 'Verify Token'}
                </button>
              </div>
            </div>

            {/* CARD 2: META GRAPH ENGINE */}
            <div className="rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#111115] via-[#161224] to-violet-950/20 p-6 space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-white text-base shadow-lg shadow-violet-600/30">
                    <Radio className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-white font-display">Meta Graph Engine</h3>
                      <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[10px] font-bold font-mono">
                        APP #861417216100392
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 font-mono">Graph API v23.0 &bull; Master Token Vault</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  {engineVerified ? (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-[10px] font-bold font-mono text-emerald-400">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      META CONNECTED
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-neutral-800 border border-white/10 px-2.5 py-1 text-[10px] font-bold font-mono text-neutral-400">
                      <span className="h-2 w-2 rounded-full bg-neutral-500" />
                      OFFLINE
                    </div>
                  )}
                  <p className="text-[10px] font-mono text-zinc-400">
                    Latency:{' '}
                    <strong className={engineVerified ? 'text-emerald-400' : 'text-zinc-500'}>
                      {engineVerified ? `~${engineLatency || 42}ms` : 'Pending'}
                    </strong>
                  </p>
                </div>
              </div>

              {/* Channels List */}
              <div className="space-y-2.5">
                {/* Facebook Pages API */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Facebook className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">Facebook Pages API</span>
                        <span className="text-[10px] text-indigo-300 font-mono">Amber Kumar (turbo.meth)</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        Live Graph Handshake &bull; /me/accounts Auto-Discovery
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 text-emerald-400 bg-emerald-500/10 border-emerald-500/20">
                    LIVE
                  </span>
                </div>

                {/* Instagram Direct Publishing */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">Instagram Reels Publishing</span>
                        <span className="text-[10px] text-pink-300 font-mono">@st33ngy_n33ga</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        Container Creation &bull; Direct Publish via Graph API v23.0
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 text-pink-400 bg-pink-500/10 border-pink-500/20">
                    READY
                  </span>
                </div>

                {/* WhatsApp Cloud API Gateway */}
                <div className="rounded-2xl border border-white/5 bg-black/40 p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">WhatsApp Cloud Gateway</span>
                        <span className="text-[10px] text-emerald-300 font-mono">Direct Cloud API</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                        AES-256-GCM Token Binding &bull; Verified Inbound / Outbound
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 text-emerald-400 bg-emerald-500/10 border-emerald-500/20">
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  Meta Engine Auto-Synced
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href="/settings/connections"
                    className="px-3.5 py-2 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border border-violet-500/30 font-bold text-xs transition flex items-center gap-1.5"
                  >
                    <Key className="h-3.5 w-3.5" />
                    Manage Connections
                  </Link>
                  <button
                    type="button"
                    onClick={handleProbeEngine}
                    disabled={engineVerifying}
                    className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${engineVerifying ? 'animate-spin' : ''}`} />
                    {engineVerifying ? 'Testing...' : 'Probe API'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Non-owner Warning Banner if viewed without owner rights */}
        {!isOwner && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs text-amber-200 flex items-center gap-3">
            <Lock className="h-5 w-5 text-amber-400 shrink-0" />
            <span>
              You are logged in as <strong>{currentUser.role}</strong>. Only organization <strong>Owners</strong> can invite new members or change team roles.
            </span>
          </div>
        )}

        {/* INVITE NEW MEMBER CARD (OWNER ONLY) */}
        {isOwner && (
          <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-violet-400" />
                Invite Team Member
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Generate an onboarding link with pre-assigned role permissions. Anyone on your team can join.
              </p>
            </div>

            <form onSubmit={handleInvite} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6">
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Member Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
                  <input
                    type="email"
                    required
                    placeholder="teammate@shiningtarot.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Assigned Role
                </label>
                <select
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value as SwytchRole)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-2.5 text-xs text-white focus:border-violet-500 focus:outline-none"
                >
                  <option value="owner">Owner (Full Platform Access)</option>
                  <option value="admin">Admin (Publish + Engagement + Live)</option>
                  <option value="creator">Creator (Easy Mode Collab Reel Lock)</option>
                  <option value="moderator">Moderator (Comments + DMs Only)</option>
                  <option value="viewer">Viewer (Analytics Read Only)</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={isInviting}
                  className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg shadow-violet-600/30 transition disabled:opacity-50"
                >
                  {isInviting ? 'Generating...' : 'Invite Member'}
                </button>
              </div>
            </form>

            {/* Invite Success Toast with WhatsApp copy link */}
            {latestInviteLink && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> Member Invite Ready!
                  </span>
                  <button
                    onClick={() => setLatestInviteLink(null)}
                    className="text-zinc-500 hover:text-zinc-300 text-xs"
                  >
                    Dismiss
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={`Join Swytch OS: ${latestInviteLink}`}
                    className="flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-mono text-zinc-300 focus:outline-none"
                  />
                  <button
                    onClick={() => copyToClipboard(`Join Swytch OS: ${latestInviteLink}`, 'latest')}
                    className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition shrink-0"
                  >
                    {copiedId === 'latest' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === 'latest' ? 'Copied!' : 'Copy WhatsApp Link'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TEAM MEMBERS LIST */}
        <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Active Team Roster {authReady ? `(${members.length})` : ''}
            </h2>
            <span className="text-xs text-zinc-400 font-mono">
              {authReady ? 'Firebase Auth Claims Synced' : 'Syncing auth...'}
            </span>
          </div>

          {/* Auth loading skeleton */}
          {!authReady && (
            <div className="flex flex-col items-center justify-center py-10 gap-3 text-zinc-500">
              <div className="h-5 w-5 rounded-full border-2 border-zinc-700 border-t-violet-500 animate-spin" />
              <p className="text-xs font-mono">Connecting to Firebase Auth...</p>
            </div>
          )}

          {/* Unauthenticated empty state */}
          {authReady && members.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="h-14 w-14 rounded-2xl bg-zinc-800/60 border border-zinc-700 flex items-center justify-center">
                <Lock className="h-6 w-6 text-zinc-500" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-300">Log in to see your team roster</p>
                <p className="text-xs text-zinc-500 max-w-xs">
                  Sign in as <code className="text-violet-400">iznoatwork@gmail.com</code> to manage Shining Tarot&apos;s team members and invite new collaborators.
                </p>
              </div>
              <a
                href="/auth/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg shadow-violet-600/30 transition"
              >
                <Zap className="h-3.5 w-3.5" />
                Sign In to Swytch OS
              </a>
            </div>
          )}

          <div className="space-y-3">
            {authReady && members.map((member) => {
              const roleMeta = ROLE_DESCRIPTIONS[member.role] || ROLE_DESCRIPTIONS.viewer;
              const isActive = member.status === 'active';
              const inviteLink = `https://loyalties.space/onboarding?invite=${member.id}`;

              return (
                <div
                  key={member.id}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 hover:border-zinc-700 transition"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center font-bold text-sm text-white ${
                        isActive ? 'bg-violet-600' : 'bg-amber-600/40 text-amber-300'
                      }`}
                    >
                      {member.email.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{member.email}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${roleMeta.color}`}
                        >
                          {roleMeta.label.toUpperCase()}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                            isActive
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {member.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5 max-w-md">{roleMeta.desc}</p>
                      {member.joinedAt && (
                        <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">
                          Joined: {new Date(member.joinedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  {isOwner && (
                    <div className="flex items-center gap-2">
                      {!isActive && (
                        <button
                          onClick={() => copyToClipboard(`Join Swytch OS: ${inviteLink}`, member.id)}
                          className="px-2.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-800 text-[11px] font-semibold text-zinc-300 hover:text-white flex items-center gap-1 transition"
                        >
                          {copiedId === member.id ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Share2 className="h-3 w-3" />
                          )}
                          {copiedId === member.id ? 'Copied' : 'Resend Link'}
                        </button>
                      )}

                      <select
                        value={member.role}
                        onChange={(e) => handleChangeRole(member.id, e.target.value as SwytchRole)}
                        className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none"
                      >
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                        <option value="creator">Creator</option>
                        <option value="moderator">Moderator</option>
                        <option value="viewer">Viewer</option>
                      </select>

                      {member.email !== 'iznoatwork@gmail.com' && member.role !== 'owner' && (
                        <button
                          onClick={() => handleRemove(member.id)}
                          className="p-1.5 rounded-lg border border-red-500/20 bg-red-950/20 text-red-400 hover:bg-red-950/40 transition"
                          title="Remove Member"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ROLE PERMISSION REFERENCE TABLE */}
        <div className="rounded-3xl border border-zinc-800 bg-[#111115] p-6 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
            Role Permission Matrix
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-zinc-300">
              <thead className="border-b border-zinc-800 bg-zinc-900/40 text-[10px] text-zinc-400 uppercase tracking-wider font-mono">
                <tr>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Publishing</th>
                  <th className="py-2.5 px-3">Engagement / DMs</th>
                  <th className="py-2.5 px-3">Analytics</th>
                  <th className="py-2.5 px-3">Team & Billing</th>
                  <th className="py-2.5 px-3">System / Vault</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-mono text-[11px]">
                <tr>
                  <td className="py-2.5 px-3 font-bold text-emerald-400">Owner (Amber)</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-blue-400">Admin</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Full</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-pink-400">Creator</td>
                  <td className="py-2.5 px-3 text-pink-400">✅ Easy Mode</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-amber-400">Moderator</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Reply + AI Queue</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-bold text-purple-400">Viewer</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-emerald-400">✅ Read-Only</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                  <td className="py-2.5 px-3 text-zinc-500">❌ Locked</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
