'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Send,
  MessageSquare,
  BarChart3,
  Activity,
  BookOpen,
  Search,
  Check,
  ChevronDown,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Users,
  Instagram,
  Facebook,
  Phone,
  LayoutGrid,
  Radio,
  Sparkles,
  Layers,
  Key,
  Rocket,
} from 'lucide-react';
import { INITIAL_ACCOUNTS, SWYTCHAccount } from '@/lib/swytch-store';
import { firebaseAuth } from '@/lib/firebase-auth';

interface HeaderProps {
  accounts?: SWYTCHAccount[];
  onAccountSelect?: (accountId: string) => void;
}

export function SWYTCHHeader({ accounts = INITIAL_ACCOUNTS, onAccountSelect }: HeaderProps) {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pipelineOpen, setPipelineOpen] = useState(false);
  const [selectedAcc, setSelectedAcc] = useState<SWYTCHAccount>(accounts[0]);
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [memberCount, setMemberCount] = useState(firebaseAuth.getTeamMembers().length);
  const [connections, setConnections] = useState<any>(null);

  useEffect(() => {
    fetch('/api/connections')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.connections) setConnections(d.connections);
      })
      .catch(() => {});

    const unsub = firebaseAuth.onAuthStateChange((user) => {
      if (user) setCurrentUser(user);
      setMemberCount(firebaseAuth.getTeamMembers().length);
    });
    return unsub;
  }, []);

  const isNaina = selectedAcc.id === 'naina_850k' || currentUser.role === 'creator';
  const isOwner = currentUser.role === 'owner';

  const handleSelectAccount = (acc: SWYTCHAccount) => {
    setSelectedAcc(acc);
    setDropdownOpen(false);
    if (onAccountSelect) onAccountSelect(acc.id);
  };

  const openCommandMenu = () => {
    window.dispatchEvent(new CustomEvent('open-command-menu'));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-[#0e0e12]/95 backdrop-blur-xl transition-colors">
      {/* Top 3-Platform Status Glow Bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#ff2d78] via-pink-400 to-emerald-400 opacity-80" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 gap-3">
        {/* Brand & 3-Platform Badges */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-600 to-[#ff2d78] text-white shadow-[0_0_18px_rgba(255,45,120,0.45)] group-hover:scale-105 transition-transform">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">SWYTCH</span>
                <span className="rounded-full bg-pink-500/15 px-2 py-0.5 text-[9px] font-mono font-bold text-pink-200 border border-pink-300/30">
                  {isNaina ? 'CREATOR' : 'OS v3.2'}
                </span>
              </div>
              <span className="text-[9px] text-zinc-400 font-mono tracking-wider">
                APP: 861417216100392
              </span>
            </div>
          </Link>
        </div>

        {/* Center: 3 Core Social Pillars & Workspaces Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 text-xs font-medium">
          {/* Main Dashboard */}
          <Link
            href="/dashboard"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/dashboard'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>

          {/* Core Social Pillars Separator */}
          <div className="h-4 w-px bg-zinc-800 mx-1" />

          {/* 1. INSTAGRAM PILLAR */}
          <Link
            href="/publishing"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/publishing'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <Instagram className="h-3.5 w-3.5 text-pink-400" />
            <span>Instagram</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                connections?.instagram?.status === 'CONNECTED' ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
              }`}
            />
          </Link>

          {/* 2. FACEBOOK PILLAR */}
          <Link
            href="/live"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/live'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <Facebook className="h-3.5 w-3.5 text-blue-400" />
            <span>Facebook</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                connections?.facebook?.status === 'CONNECTED' ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
              }`}
            />
          </Link>

          {/* 3. WHATSAPP PILLAR */}
          <Link
            href="/whatsapp"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname.startsWith('/whatsapp')
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-emerald-400" />
            <span>WhatsApp</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                connections?.whatsapp?.status === 'CONNECTED' ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'
              }`}
            />
          </Link>

          {/* Core Social Pillars Separator */}
          <div className="h-4 w-px bg-zinc-800 mx-1" />

          {/* Analytics & Algo-Matrix */}
          <Link
            href="/analytics"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname.startsWith('/analytics')
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Analytics</span>
          </Link>

          {/* Engagement Inbox */}
          <Link
            href="/engagement"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/engagement'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Inbox</span>
          </Link>

          {/* Launch Readiness & App Review */}
          <Link
            href="/launch-readiness"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/launch-readiness'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>Launch Review</span>
          </Link>

          {/* First Campaign Ever */}
          <Link
            href="/campaigns/first-campaign"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
              pathname === '/campaigns/first-campaign'
                ? 'bg-pink-500/15 text-pink-300 border border-pink-500/30 shadow-[0_0_12px_rgba(236,72,153,0.2)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
            }`}
          >
            <Rocket className="h-3.5 w-3.5 text-pink-400" />
            <span>First Campaign</span>
          </Link>

          {/* Pipeline Mega-Menu Toggle */}
          <div className="relative">
            <button
              onClick={() => setPipelineOpen(!pipelineOpen)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border transition cursor-pointer ${
                pipelineOpen
                  ? 'border-pink-500/40 bg-pink-500/10 text-pink-300'
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>All Workspaces</span>
              <ChevronDown className="h-3 w-3 ml-0.5" />
            </button>

            {pipelineOpen && (
              <div
                className="absolute left-0 mt-2 w-[480px] rounded-2xl border border-zinc-800 bg-[#0c0c10] p-4 shadow-2xl backdrop-blur-2xl z-50 grid grid-cols-2 gap-3 animate-in fade-in zoom-in-95 duration-150"
                onMouseLeave={() => setPipelineOpen(false)}
              >
                {/* Section 1: Ingest & Keyring */}
                <div className="space-y-1">
                  <p className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-wider px-2">
                    1. Ingestion &amp; Keyring
                  </p>
                  <Link
                    href="/settings/connections"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Key className="h-4 w-4 text-emerald-400" />
                    <div>
                      <p className="font-semibold leading-tight">Token Vault</p>
                      <p className="text-[10px] text-zinc-500">AES-256 Keyring</p>
                    </div>
                  </Link>
                  <Link
                    href="/team"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Users className="h-4 w-4 text-pink-400" />
                    <div>
                      <p className="font-semibold leading-tight">Team &amp; Profiles</p>
                      <p className="text-[10px] text-zinc-500">{memberCount} Members Active</p>
                    </div>
                  </Link>
                </div>

                {/* Section 2: Studio & Staging */}
                <div className="space-y-1">
                  <p className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-wider px-2">
                    2. Studio &amp; AI Copilot
                  </p>
                  <Link
                    href="/"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Zap className="h-4 w-4 text-violet-400" />
                    <div>
                      <p className="font-semibold leading-tight">Command Center</p>
                      <p className="text-[10px] text-zinc-500">1-Intent Quick Mode</p>
                    </div>
                  </Link>
                  <Link
                    href="/advisor"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Sparkles className="h-4 w-4 text-pink-400" />
                    <div>
                      <p className="font-semibold leading-tight">Llama 3 AI Advisor</p>
                      <p className="text-[10px] text-zinc-500">Viral 3-Hook Engine</p>
                    </div>
                  </Link>
                </div>

                {/* Section 3: Distribution & Streams */}
                <div className="space-y-1 border-t border-zinc-800/80 pt-2">
                  <p className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-wider px-2">
                    3. Distribution &amp; Live
                  </p>
                  <Link
                    href="/publishing"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Send className="h-4 w-4 text-blue-400" />
                    <div>
                      <p className="font-semibold leading-tight">Reels Publisher</p>
                      <p className="text-[10px] text-zinc-500">Dual-Tenant Collab</p>
                    </div>
                  </Link>
                  <Link
                    href="/live"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Radio className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="font-semibold leading-tight">Live RTMP Studio</p>
                      <p className="text-[10px] text-zinc-500">Multi-Channel Cast</p>
                    </div>
                  </Link>
                </div>

                {/* Section 4: System Diagnostics */}
                <div className="space-y-1 border-t border-zinc-800/80 pt-2">
                  <p className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-wider px-2">
                    4. Telemetry &amp; System
                  </p>
                  <Link
                    href="/analytics/algo-matrix"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <BarChart3 className="h-4 w-4 text-purple-400" />
                    <div>
                      <p className="font-semibold leading-tight">Algo-Matrix Radar</p>
                      <p className="text-[10px] text-zinc-500">Retention Curves</p>
                    </div>
                  </Link>
                  <Link
                    href="/system"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <div>
                      <p className="font-semibold leading-tight">System Overseer</p>
                      <p className="text-[10px] text-zinc-500">90-Check Master Suite</p>
                    </div>
                  </Link>
                </div>

                {/* Section 5: Launch & Brand Engine */}
                <div className="col-span-2 border-t border-zinc-800/80 pt-2 grid grid-cols-3 gap-2">
                  <Link
                    href="/launch-readiness"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <div>
                      <p className="font-semibold leading-tight">Launch Readiness</p>
                      <p className="text-[10px] text-zinc-500">5-Check Review</p>
                    </div>
                  </Link>
                  <Link
                    href="/campaigns/first-campaign"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Rocket className="h-4 w-4 text-pink-400" />
                    <div>
                      <p className="font-semibold leading-tight">First Campaign</p>
                      <p className="text-[10px] text-zinc-500">100% Live Launch</p>
                    </div>
                  </Link>
                  <Link
                    href="/settings/brands"
                    onClick={() => setPipelineOpen(false)}
                    className="flex items-center gap-2 p-2 rounded-xl text-zinc-300 hover:bg-zinc-800/60 hover:text-white transition text-xs"
                  >
                    <Sparkles className="h-4 w-4 text-violet-400" />
                    <div>
                      <p className="font-semibold leading-tight">Brand Engine</p>
                      <p className="text-[10px] text-zinc-500">Dynamic Products</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions: Cmd+K, 90-Check Badge, Multi-Account Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Cmd+K Quick Search Button */}
          <button
            onClick={openCommandMenu}
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 text-xs text-zinc-400 hover:text-white hover:border-zinc-700 transition"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>

          {/* 90/90 Live Check Shortcut */}
          <Link
            href="/system/check/all"
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 transition shadow-[0_0_12px_rgba(16,185,129,0.15)]"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>90/90</span>
          </Link>

          {/* Multi-Account Profile Switcher */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-200 hover:border-zinc-700 transition"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 to-rose-600 text-[10px] font-bold text-white shadow">
                {selectedAcc.handle[1].toUpperCase()}
              </div>
              <div className="text-left hidden sm:block">
                <p className="font-semibold leading-none text-zinc-100">{selectedAcc.name.split(' ')[0]}</p>
                <p className="text-[10px] text-zinc-400">{selectedAcc.handle}</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-zinc-800 bg-[#0c0c10] p-2 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2 py-1.5 text-[10px] font-mono font-bold text-pink-400 uppercase tracking-wider">
                  Active Creator Profile
                </div>
                <div className="space-y-1">
                  {accounts.map((acc) => (
                    <button
                      key={acc.id}
                      onClick={() => handleSelectAccount(acc)}
                      className={`flex w-full items-center justify-between rounded-xl p-2 text-xs transition ${
                        selectedAcc.id === acc.id
                          ? 'bg-pink-500/15 text-pink-200 border border-pink-500/30'
                          : 'text-zinc-300 hover:bg-zinc-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-left">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-pink-600 to-rose-500 font-bold text-[10px] text-white">
                          {acc.handle[1].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-white">{acc.name}</p>
                          <p className="text-[10px] text-zinc-400">{acc.handle}</p>
                        </div>
                      </div>
                      {selectedAcc.id === acc.id && <Check className="h-4 w-4 text-pink-400" />}
                    </button>
                  ))}
                </div>
                <div className="mt-2 border-t border-zinc-800/80 pt-2 px-2 flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="h-3 w-3" /> Token Keyring v1
                  </span>
                  <Link href="/settings/connections" className="text-pink-400 hover:text-pink-300 font-bold">
                    Vault &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
