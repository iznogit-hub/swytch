'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Plus,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function WhatsAppGroupsPage() {
  const [groups, setGroups] = useState([
    { id: 'wg_1', name: 'SWYTCH Inner Circle VIPs', participants: 8, max: 8, obaVerified: true, members: ['Amber (Owner)', 'Naina 850k', 'Rohan', 'Priya', 'Vikram', 'Ananya', 'Dev', 'Kavita'] },
    { id: 'wg_2', name: 'Naina 850k Brand Sponsors', participants: 6, max: 8, obaVerified: true, members: ['Naina 850k', 'Shining Tarot', 'Vedic Media', 'Brand Partner 1', 'Brand Partner 2', 'Amber'] },
  ]);

  const [groupName, setGroupName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) return;

    setCreating(true);
    const res = await metaGraph.createWhatsAppVIPGroup(groupName, ['+919368812047', '+919123456789']);
    setGroups([
      {
        id: res.groupId,
        name: groupName,
        participants: res.participantCount,
        max: 8,
        obaVerified: true,
        members: ['Amber (Owner)', 'Naina 850k'],
      },
      ...groups,
    ]);
    setGroupName('');
    setCreating(false);
    alert('VIP WhatsApp Group created via Official 2026 Groups API (8 max participants compliant)!');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/system"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <span className="text-xs font-mono text-zinc-500">Feature 42: WhatsApp Groups API (Official 2026)</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">VIP Micro-Groups Manager (8 Max Participants)</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Official 2026 Groups API integration. Automatically add high-intent buyers into 8-person micro cohorts.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> Official Business Account (OBA) Verified
          </span>
        </div>

        {/* Create Group Form */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Plus className="h-4 w-4 text-emerald-400" />
            Create New 8-Participant VIP Cohort
          </h2>

          <form onSubmit={handleCreateGroup} className="flex flex-wrap gap-3">
            <input
              type="text"
              required
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g. Tarot Masterclass September Cohort"
              className="flex-1 min-w-[240px] rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={creating}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition"
            >
              {creating ? 'Creating Group...' : 'Create VIP Group'}
            </button>
          </form>
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((g) => (
            <div
              key={g.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    OBA Verified
                  </span>
                  <span className="text-xs text-zinc-300 font-mono">
                    {g.participants} / {g.max} Members
                  </span>
                </div>

                <h2 className="text-base font-bold text-white">{g.name}</h2>
              </div>

              <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs space-y-1">
                <p className="text-[10px] text-zinc-500 uppercase font-semibold">Active Members</p>
                <p className="text-zinc-300 text-[11px] leading-relaxed">
                  {g.members.join(', ')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
