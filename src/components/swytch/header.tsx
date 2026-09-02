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
  Bell,
  Check,
  ChevronDown,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Users,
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
  const [selectedAcc, setSelectedAcc] = useState<SWYTCHAccount>(accounts[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [memberCount, setMemberCount] = useState(firebaseAuth.getTeamMembers().length);

  useEffect(() => {
    const unsub = firebaseAuth.onAuthStateChange((user) => {
      if (user) setCurrentUser(user);
      setMemberCount(firebaseAuth.getTeamMembers().length);
    });
    return unsub;
  }, []);

  const isNaina = selectedAcc.id === 'naina_850k' || currentUser.role === 'creator';
  const isOwner = currentUser.role === 'owner';

  const navItems = [
    { name: 'Command Center', href: '/', icon: Zap },
    ...(isNaina
      ? []
      : [
          { name: 'Publishing', href: '/publishing', icon: Send },
          { name: 'Engagement Inbox', href: '/engagement', icon: MessageSquare },
          { name: 'Analytics', href: '/analytics', icon: BarChart3 },
          { name: 'Real-Time Logs', href: '/system/logs', icon: Activity },
          ...(isOwner ? [{ name: `Team (${memberCount})`, href: '/team', icon: Users }] : []),
          { name: 'System Health', href: '/system', icon: ShieldCheck },
          { name: 'Playbooks', href: '/playbooks', icon: BookOpen },
        ]),
  ];

  const handleSelectAccount = (acc: SWYTCHAccount) => {
    setSelectedAcc(acc);
    setDropdownOpen(false);
    if (onAccountSelect) onAccountSelect(acc.id);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand & Dev Mode Badge */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">Swytch</span>
                <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-violet-300 border border-violet-500/30">
                  {isNaina ? 'Easy Mode' : 'OS v3.0 Fusion'}
                </span>
              </div>
              <span className="text-[10px] text-zinc-400 font-mono">App ID: 861417216100392 (Dev Mode)</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 ml-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 shadow-[0_0_12px_rgba(139,92,246,0.15)]'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions: 86-Check Shortcut, Bell, Multi-Account Switcher */}
        <div className="flex items-center gap-3">
          {/* Quick Check Shortcut for Amber / Team */}
          {!isNaina && (
            <Link
              href="/system/check/all"
              className="hidden sm:flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/20 transition shadow-[0_0_15px_rgba(16,185,129,0.15)]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              90/90 Live Check
            </Link>
          )}

          {/* Multi-Account Switcher */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5 text-xs text-zinc-200 hover:border-zinc-700 transition"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-indigo-500 text-[10px] font-bold text-white">
                {selectedAcc.handle[1].toUpperCase()}
              </div>
              <div className="text-left hidden sm:block">
                <p className="font-semibold leading-none text-zinc-100">{selectedAcc.name.split(' ')[0]}</p>
                <p className="text-[10px] text-zinc-400">{selectedAcc.handle}</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-zinc-800 bg-[#121217] p-2 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-2 py-1.5 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                  Select Active Tester
                </div>
                <div className="space-y-1">
                  {accounts.map((acc) => (
                    <button
                      key={acc.id}
                      onClick={() => handleSelectAccount(acc)}
                      className={`flex w-full items-center justify-between rounded-lg p-2 text-xs transition ${
                        selectedAcc.id === acc.id
                          ? 'bg-violet-600/20 text-violet-200 border border-violet-500/30'
                          : 'text-zinc-300 hover:bg-zinc-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-left">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 font-bold text-[10px] text-zinc-300">
                          {acc.handle[1].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-zinc-100">{acc.name}</p>
                          <p className="text-[10px] text-zinc-400">{acc.handle} • {acc.followers}</p>
                        </div>
                      </div>
                      {selectedAcc.id === acc.id && <Check className="h-4 w-4 text-violet-400" />}
                    </button>
                  ))}
                </div>
                <div className="mt-2 border-t border-zinc-800/80 pt-2 px-2 flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ShieldCheck className="h-3 w-3" /> Dev Mode Verified
                  </span>
                  <span>{isNaina ? 'Easy Mode Only' : 'Owner Access'}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
