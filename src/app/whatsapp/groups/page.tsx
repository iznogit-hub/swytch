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
  Volume2,
  Play,
  Layers,
  QrCode,
  Target,
  BarChart3,
  Flame,
  Radio,
  Clock,
  Send,
  Zap,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';
import { FlowsBuilder } from '@/components/whatsapp/FlowsBuilder';
import { QRStudio } from '@/components/whatsapp/QRStudio';

interface VIPGroup {
  id: string;
  name: string;
  cohort: string;
  participants: number;
  max: number;
  obaVerified: boolean;
  members: { name: string; avatar: string; role: string }[];
  dailyCard: string;
  voiceNote: { title: string; duration: string; deliveredAt: string };
  mmLiteBoost: string;
}

export default function WhatsAppGroupsPage() {
  const [activeTab, setActiveTab] = useState<'GROUPS' | 'FLOWS' | 'QR' | 'MARKETING'>('GROUPS');

  // 10 VIP micro-groups (6-max each compliant with 2026 Meta WhatsApp groups policy)
  const [groups, setGroups] = useState<VIPGroup[]>([
    {
      id: 'wg_1',
      name: 'Tarot Mastery VIP Cohort 1',
      cohort: 'Cohort A • Daily Sadhana',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Priya M.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Rohan K.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Ananya S.', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Vikram S.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Sneha D.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Fool (Ashwini)',
      voiceNote: { title: 'Bhaiya 6AM Transit Voice Note', duration: '2m 14s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.4% Delivery vs Cloud API',
    },
    {
      id: 'wg_2',
      name: 'Vedic Sadhana Inner Circle',
      cohort: 'Cohort B • Mantra & Jyotish',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Naina 850k', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces', role: 'VIP Co-creator' },
        { name: 'Kavita R.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Aarav J.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Meera P.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Dev N.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Magician (Krittika)',
      voiceNote: { title: 'Mercury Direct Guidance', duration: '3m 05s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.2% Delivery vs Cloud API',
    },
    {
      id: 'wg_3',
      name: 'Wealth & Career Matrix VIP',
      cohort: 'Cohort C • HNI & Founders',
      participants: 5,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Siddharth M.', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Neha G.', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Aditya C.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Tanvi B.', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Emperor (Aries)',
      voiceNote: { title: '10th House Transit Action', duration: '1m 48s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.5% Delivery vs Cloud API',
    },
    {
      id: 'wg_4',
      name: 'Relationship Healing Sanctum',
      cohort: 'Cohort D • Soul Connections',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Simran K.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Varun T.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Kritika D.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Gaurav B.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Ishita R.', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Lovers (Gemini)',
      voiceNote: { title: 'Venus-Ketu Remedial Chants', duration: '2m 30s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.1% Delivery vs Cloud API',
    },
    {
      id: 'wg_5',
      name: 'Smt. Shakti Singh Memorial Cohort',
      cohort: 'Cohort E • Sacred Memorial',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Rajesh S.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Sunita S.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Alok P.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Divya M.', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Karan J.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The High Priestess (Moon)',
      voiceNote: { title: '1968-2022 Matriarch Blessing', duration: '3m 12s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.8% Delivery vs Cloud API',
    },
    {
      id: 'wg_6',
      name: 'Delhi NCR High-Net-Worth Seekers',
      cohort: 'Cohort F • NCR Regional',
      participants: 4,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Manish A.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Pallavi G.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Nitin S.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Chariot (Cancer)',
      voiceNote: { title: 'NCR Temple Darshan Invite', duration: '1m 55s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.3% Delivery vs Cloud API',
    },
    {
      id: 'wg_7',
      name: 'Bengaluru Tech Founders Karma Cohort',
      cohort: 'Cohort G • SaaS & AI Karma',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Arjun V.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Shreya T.', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Abhishek K.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Deepa N.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Pranav L.', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Wheel of Fortune (Jupiter)',
      voiceNote: { title: 'Founder Burnout & Transit', duration: '2m 45s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.6% Delivery vs Cloud API',
    },
    {
      id: 'wg_8',
      name: 'Mumbai HNI Spiritual Circle',
      cohort: 'Cohort H • South Bombay Sanctum',
      participants: 5,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Ritu Z.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Samir B.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Komal S.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Jayesh D.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Sun (Leo)',
      voiceNote: { title: 'Bhairav Siddhi Guidance', duration: '2m 10s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.4% Delivery vs Cloud API',
    },
    {
      id: 'wg_9',
      name: 'Kundli Transits Mastermind',
      cohort: 'Cohort I • Advanced Ephemeris',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Harish M.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Rashmi C.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Virendra S.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Pooja T.', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Sanjay G.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'Judgement (Fire)',
      voiceNote: { title: 'Drik Ephemeris Analysis', duration: '3m 22s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.7% Delivery vs Cloud API',
    },
    {
      id: 'wg_10',
      name: 'Pratipada Awakening VIPs',
      cohort: 'Cohort J • Lunar Cycles',
      participants: 6,
      max: 6,
      obaVerified: true,
      members: [
        { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
        { name: 'Ankita P.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Girish K.', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Bhavna S.', avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Raghav M.', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        { name: 'Isha N.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
      ],
      dailyCard: 'The Star (Aquarius)',
      voiceNote: { title: 'Shukla Pratipada Manifestation', duration: '2m 38s', deliveredAt: '06:00 AM' },
      mmLiteBoost: '+9.9% Delivery vs Cloud API',
    },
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
        cohort: 'Cohort K • Custom VIP',
        participants: 2,
        max: 6,
        obaVerified: true,
        members: [
          { name: 'Bhaiya (Mentor)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces', role: 'Admin' },
          { name: 'New Seeker', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces', role: 'Seeker' },
        ],
        dailyCard: 'The Fool (New Start)',
        voiceNote: { title: 'Welcome Voice Guidance', duration: '1m 30s', deliveredAt: 'Just now' },
        mmLiteBoost: '+9.2% Delivery vs Cloud API',
      },
      ...groups,
    ]);
    setGroupName('');
    setCreating(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0d] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Navigation & Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/system"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span>Chakra 4 • App ID: 861547121610932</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
              MM LITE ACTIVE (+9%)
            </span>
          </div>
        </div>

        {/* Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-500/40 bg-gradient-to-r from-[#0d1e15] via-[#0f1414] to-[#12111a] p-6 sm:p-7 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <Users className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-black bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  CHAKRA 4
                </span>
                <h1 className="text-xl font-black text-white tracking-wide">
                  VIP Community Architecture (6-Max Micro-Groups)
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30">
                  OFFICIAL 2026 GROUPS API
                </span>
              </div>
              <p className="text-xs text-zinc-300 mt-1">
                10 VIP Cohorts (6-max each compliant with 2026 Meta policy), OBA blue tick verified, daily card &amp; voice notes, MM Lite +9% delivery boost, Flows 3Q intake, QR Studio, &amp; Retargeting Audiences.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold">
            <ShieldCheck className="h-4 w-4" /> Official Business Account (OBA) Verified
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#14141a] border border-zinc-800 w-fit">
          <button
            onClick={() => setActiveTab('GROUPS')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'GROUPS'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            Section A: 10 VIP Groups (6-Max)
          </button>
          <button
            onClick={() => setActiveTab('FLOWS')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'FLOWS'
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Section B: WhatsApp Flows (3Q Intake)
          </button>
          <button
            onClick={() => setActiveTab('QR')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'QR'
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Section C: QR Studio (12 Scans Today)
          </button>
          <button
            onClick={() => setActiveTab('MARKETING')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'MARKETING'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4" />
            Section D: Marketing API Audiences
          </button>
        </div>

        {/* TAB 1: SECTION A - 10 VIP GROUPS (6-MAX) */}
        {activeTab === 'GROUPS' && (
          <div className="space-y-6">
            {/* Create VIP Cohort */}
            <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 shadow-xl space-y-4">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="h-4 w-4 text-emerald-400" />
                Create New 6-Participant VIP Cohort
              </h2>
              <form onSubmit={handleCreateGroup} className="flex flex-wrap gap-3">
                <input
                  type="text"
                  required
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="e.g. Navratri 2026 Kundalini VIP Circle"
                  className="flex-1 min-w-[260px] rounded-xl bg-zinc-900 border border-zinc-800 p-3 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition"
                >
                  {creating ? 'Creating Cohort...' : 'Create 6-Max VIP Group'}
                </button>
              </form>
            </div>

            {/* 10 Groups Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {groups.map((g) => (
                <div
                  key={g.id}
                  className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 shadow-xl space-y-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          OBA Verified
                        </span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                          {g.mmLiteBoost}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-zinc-300 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
                        {g.participants} / {g.max} Members
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-white">{g.name}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{g.cohort}</p>
                    </div>

                    {/* 6 Participants with Profile Pictures */}
                    <div className="space-y-1.5 pt-2">
                      <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                        Participants (Business Asset Profile Enriched)
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        {g.members.map((m, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-full pr-2.5 pl-1 py-1"
                          >
                            <img
                              src={m.avatar}
                              alt={m.name}
                              className="w-5 h-5 rounded-full object-cover border border-zinc-700"
                            />
                            <span className="text-[11px] font-medium text-zinc-200">{m.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Daily Card & Voice Note History */}
                  <div className="p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/80 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-zinc-300">
                      <span className="flex items-center gap-1.5 font-semibold text-amber-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        Today's Card: {g.dailyCard}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">Auto-Dispatched 6AM</span>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-zinc-950 border border-zinc-800/80">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <div className="w-6 h-6 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                          <Play className="w-3 h-3 fill-current" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">{g.voiceNote.title}</p>
                          <p className="text-[10px] text-zinc-400">Opus Audio • {g.voiceNote.duration}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        Delivered
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SECTION B - WHATSAPP FLOWS 3Q INTAKE */}
        {activeTab === 'FLOWS' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-violet-500/30 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-violet-400" />
                  WhatsApp Flows 3Q Intake Architecture (v3.1)
                </h3>
                <p className="text-xs text-zinc-300 mt-1">
                  Native encrypted WhatsApp form with date picker, time picker, birth place, and question dropdown for direct Drik ephemeris calculation.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30">
                SCHEMA: flow_vedic_kundli_9921
              </span>
            </div>
            <FlowsBuilder />
          </div>
        )}

        {/* TAB 3: SECTION C - QR STUDIO & SCAN TRACKING */}
        {activeTab === 'QR' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-400" />
                  Business Management QR Studio (Live Scan Tracking)
                </h3>
                <p className="text-xs text-zinc-300 mt-1">
                  wa.me QR codes with UTM telemetry. Today's live attribution: 12 scans originating from Daily Darshan Stories.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  12 Scans Today
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Source: Daily Darshan Story
                </span>
              </div>
            </div>
            <QRStudio />
          </div>
        )}

        {/* TAB 4: SECTION D - MARKETING API TIER & RETARGETING AUDIENCES */}
        {activeTab === 'MARKETING' && (
          <div className="space-y-6">
            {/* Standard Access Status Card */}
            <div className="rounded-2xl border border-blue-500/40 bg-gradient-to-r from-[#0e1726] to-[#121217] p-6 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Meta Marketing API Tier: Standard Access
                    </h3>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      Permissions: <code className="text-blue-300 font-mono">ads_management</code>, <code className="text-blue-300 font-mono">ads_read</code> &bull; 200 calls/hr rate limit &bull; App ID: 861547121610932
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30">
                  100% OPERATIONAL
                </span>
              </div>

              {/* Retargeting Custom Audiences Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Audience 1: Love Seekers */}
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-pink-400 uppercase tracking-wider font-mono">
                      Custom Audience A
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      CAPI Synced
                    </span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Love &amp; Relationship Seekers</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Derived from data-science-engine.ts &bull; algo-matrix.test.ts intent clustering
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs">
                    <span className="text-zinc-300">Audience Size:</span>
                    <span className="font-mono text-white font-bold">3,420 Seeker Profiles</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">ROAS on ₹999 Sadhana:</span>
                    <span className="font-mono text-[#00ff88] font-bold">4.8x (Razorpay Verified)</span>
                  </div>
                </div>

                {/* Audience 2: Career Seekers */}
                <div className="p-5 rounded-xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider font-mono">
                      Custom Audience B
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      CAPI Synced
                    </span>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Career &amp; Wealth Karma Seekers</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Targeting Founders, HNI investors and 10th house Saturn Sade Sati transits
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs">
                    <span className="text-zinc-300">Audience Size:</span>
                    <span className="font-mono text-white font-bold">5,890 Seeker Profiles</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">Retargeting Status:</span>
                    <span className="font-mono text-[#00ff88] font-bold">Active (7-Day Dynamic DPA)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
