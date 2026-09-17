'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Mail,
  ShoppingCart,
  TrendingUp,
  MessageSquareHeart,
  Users,
  Sparkles,
  ImagePlus,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export default function BookClickerHubPage() {
  const modules = [
    {
      title: 'A+ Content Generator',
      description: 'Llama 3 auto-generates text and prompts imagery for high-converting Amazon A+ rich media sections.',
      icon: <ImagePlus className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/40 shadow-[0_0_15px_rgba(250,204,21,0.05)]'
    },
    {
      title: 'Piracy & Trademark Scanner',
      description: 'Automated scraping detects if someone uploaded a plagiarized or pirated version of your book to Kindle.',
      icon: <ShieldAlert className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/30'
    },
    {
      title: 'Review Sentiment Matrix',
      description: 'Llama 3 reads incoming Amazon reviews and categorizes reader sentiment instantly.',
      icon: <MessageSquareHeart className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/40 shadow-[0_0_15px_rgba(250,204,21,0.05)]'
    },
    {
      title: 'ARC Team Tracker',
      description: 'Manage Advance Review Copy readers and ensure they drop reviews on launch day.',
      icon: <Users className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/30'
    },
    {
      title: 'Llama 3 Blurb Optimizer',
      description: 'AI engine tuned to write high-converting Amazon HTML book descriptions.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/blurb-optimizer',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'KDP Royalties & KENP',
      description: 'Real-time tracking of Kindle Unlimited page reads and daily sales across marketplaces.',
      icon: <TrendingUp className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/30'
    },
    {
      title: 'AMS Auto-Bidder',
      description: 'Monitors Amazon Ads ACOS. Alerts or auto-pauses campaigns bleeding money.',
      icon: <ShoppingCart className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/30'
    },
    {
      title: 'MailerLite Funnel Bridge',
      description: 'Auto-subscribe readers and trigger sequences for new releases.',
      icon: <Mail className="h-6 w-6 text-yellow-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-yellow-500/10 to-yellow-500/5 hover:border-yellow-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-yellow-600/20 text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.2)]">
                <BookOpen className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">BookClicker Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for Amazon Author metrics and seamless MailerLite newsletter integration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
