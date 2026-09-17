'use client';

import React from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  Users,
  Bot,
  Send,
  ShieldCheck,
  LayoutGrid,
  Lock,
  AppWindow,
  Wallet,
  UserX,
  ArrowRight
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function TelegramHubPage() {
  const modules = [
    {
      title: 'Telegram Mini Apps',
      description: 'Launch complete React apps inside Telegram UI. Perfect for interactive Tarot draws or games.',
      icon: <AppWindow className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40 shadow-[0_0_15px_rgba(56,189,248,0.05)]'
    },
    {
      title: 'Web3 Token Gating',
      description: 'Verify TON/Solana wallet balances to grant exclusive access to VIP premium groups.',
      icon: <Wallet className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      title: 'Bot Father Broadcaster',
      description: 'Push notifications, daily content, and links instantly to thousands of channel subscribers.',
      icon: <Send className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40 shadow-[0_0_15px_rgba(56,189,248,0.05)]'
    },
    {
      title: 'Llama 3 Anti-Spam Mod',
      description: 'AI automatically detects and deletes scam messages, crypto bots, and offensive content.',
      icon: <ShieldCheck className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      title: 'Group Lurker Purge',
      description: 'Deep analytics on message volume. Auto-purge inactive members to inflate engagement rates.',
      icon: <UserX className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      title: 'Inline Keyboard Menus',
      description: 'Build rich, app-like navigation menus directly inside Telegram chats to drive conversions.',
      icon: <LayoutGrid className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      title: 'Paywall Gatekeeper',
      description: 'Automatically kick users who haven\'t paid their monthly subscription fee for VIP groups.',
      icon: <Lock className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-sky-600/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Telegram Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for Telegram Bot API operations. The ultimate community management engine.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <Link href={mod.href} key={i}>
              <div className={`relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}>
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-6 flex flex-col h-full z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-black/40 border border-zinc-800/50 shadow-inner">
                      {mod.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${mod.statusColor}`}>
                      {mod.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{mod.title}</h3>
                  <p className="text-sm text-zinc-400 mb-6 flex-grow">{mod.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
