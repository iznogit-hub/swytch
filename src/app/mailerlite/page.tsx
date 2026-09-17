'use client';

import React from 'react';
import Link from 'next/link';
import {
  Mail,
  Send,
  Users,
  Sparkles,
  Zap,
  Bot,
  TrendingUp,
  Layers,
  Split,
  ArrowRight
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function MailerLiteHubPage() {
  const modules = [
    {
      title: 'Lead Scoring & Heatmaps',
      description: 'Score users based on open/click rates. Trigger high-ticket upsells for top engaged users.',
      icon: <TrendingUp className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-orange-400 bg-orange-500/10 border border-orange-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
    },
    {
      title: 'Dynamic Content Blocks',
      description: 'Show customized email text depending on the user\'s CRM tags (e.g., specific genres).',
      icon: <Layers className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'A/B Testing Engine',
      description: 'Auto-test subject lines on 10% of the list, then deploy the winner to the remaining 80%.',
      icon: <Split className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Llama 3 Auto-Pilot Newsletters',
      description: 'Draft witty, engaging newsletters in your unique author voice from just a few bullet points.',
      icon: <Sparkles className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-orange-400 bg-orange-500/10 border border-orange-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
    },
    {
      title: 'Reader Magnet Funnels',
      description: 'Onboarding sequences that automatically tag new subscribers based on genre/book clicked.',
      icon: <Zap className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Llama 3 Auto-Responder',
      description: 'AI reads replies from mega-fans and drafts personalized responses for your approval.',
      icon: <Bot className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'High-Velocity Promo Blasts',
      description: '1-Click deployment of 99-cent sale alerts exclusively to non-buyers.',
      icon: <Send className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Subscriber CRM Sync',
      description: 'Manage advanced audience segments and sync cross-platform.',
      icon: <Users className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-orange-600/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Mail className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">MailerLite Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for email automation and newsletter distribution via the MailerLite API.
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
