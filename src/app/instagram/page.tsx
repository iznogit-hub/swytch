'use client';

import React from 'react';
import Link from 'next/link';
import {
  Instagram,
  Video,
  Users,
  MessageSquare,
  BarChart3,
  Bot,
  Zap,
  Sparkles,
  AtSign,
  Gift,
  ArrowRight,
  Send
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function InstagramHubPage() {
  const modules = [
    {
      title: 'Story Mention Triggers',
      description: 'If a fan tags your account in their Story, instantly auto-DM them a "Thank You" & discount code.',
      icon: <AtSign className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Giveaway & Contest Automator',
      description: 'AI verifies if users followed, liked, and tagged 3 friends before entering them into giveaways.',
      icon: <Gift className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      title: 'Comment-to-DM Funnels',
      description: 'Auto-DM leads when they comment a specific keyword on your posts.',
      icon: <Zap className="h-6 w-6 text-pink-400" />,
      href: '/instagram/engagement',
      status: 'Live & Active',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Llama 3 Caption Alchemist',
      description: 'AI analyzes media intent to generate viral captions and trending hashtag clusters.',
      icon: <Sparkles className="h-6 w-6 text-purple-400" />,
      href: '/instagram/publishing',
      status: 'Live & Active',
      statusColor: 'text-purple-400 bg-purple-500/10 border border-purple-500/20',
      gradient: 'from-purple-500/10 to-purple-500/5 hover:border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.05)]'
    },
    {
      title: 'Reels Trend Radar',
      description: 'Scrapes trending audio and visual formats the algorithm is currently pushing.',
      icon: <Video className="h-6 w-6 text-blue-400" />,
      href: '/instagram/publishing',
      status: 'In Development',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-blue-500/10 to-blue-500/5 hover:border-blue-500/30'
    },
    {
      title: 'Influencer & Collab CRM',
      description: 'Track ROI on shoutouts and automate outreach to micro-influencers.',
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      href: '/instagram/publishing',
      status: 'In Development',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Unified Inbox (AI Support)',
      description: 'Centralized CRM for Instagram DMs with Llama 3 suggested replies.',
      icon: <MessageSquare className="h-6 w-6 text-rose-400" />,
      href: '/instagram/engagement',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/30'
    },
    {
      title: 'Audience Analytics',
      description: 'Track reach, saves, profile visits, and 24h heatmaps.',
      icon: <BarChart3 className="h-6 w-6 text-sky-400" />,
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
        {/* Hub Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-pink-600/20 text-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.2)]">
                <Instagram className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Instagram Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for orchestrating Meta Graph API interactions for the Shining Tarot Instagram Account. Manage Reels, automated DMs, and Collabs.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">API Status</span>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold text-emerald-400">Connected & Listening</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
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

                  <div className="flex items-center text-xs font-semibold text-zinc-500 group-hover:text-white transition-colors mt-auto">
                    {mod.href !== '#' ? (
                      <>
                        <span>Enter Module</span>
                        <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </>
                    ) : (
                      <span>Awaiting Implementation</span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
