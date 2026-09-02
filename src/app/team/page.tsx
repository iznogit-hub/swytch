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
} from 'lucide-react';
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
                  <td className="py-2.5 px-3 font-bold text-pink-400">Creator (Naina)</td>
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
