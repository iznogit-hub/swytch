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
  Coins,
  UserX,
  ArrowRight
} from 'lucide-react';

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
      title: 'Bounty & Reward Automator',
      description: 'Automate viral referral loops. If a user shares a link, the system verifies and issues a reward (Token or Discount).',
      icon: <Coins className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40 shadow-[0_0_15px_rgba(56,189,248,0.05)]'
    },
    {
      title: '24/7 Community Hype Bot',
      description: 'Llama 3 trained specifically to act as a community manager, dropping GIFs, answering FAQs, and maintaining hype.',
      icon: <Bot className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40 shadow-[0_0_15px_rgba(56,189,248,0.05)]'
    },
    {
      title: 'Web3 Token Gating',
      description: 'Require users to hold a specific amount of Swytch Token (or Sol/ETH) to access VIP trading channels.',
      icon: <Wallet className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      title: 'Group Lurker Purge',
      description: 'Auto-prune inactive members who haven’t messaged in 30 days to keep the engagement algorithm artificially high.',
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
      <main className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-sky-600/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Telegram Command Center</h1>
            </div>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Web3 & Community infrastructure. Build massive groups, run automated bounties, and deploy 24/7 AI hype bots.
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
