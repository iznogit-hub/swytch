'use client';

import React from 'react';
import Link from 'next/link';
import {
  Facebook,
  Radio,
  Video,
  MessageSquare,
  BarChart3,
  Megaphone,
  Activity,
  Bot,
  Zap,
  Globe,
  Bell,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function FacebookHubPage() {
  const modules = [
    {
      title: 'Cross-Platform Custom Audiences',
      description: 'Auto-sync high-value MailerLite/WhatsApp leads directly into FB Custom Audiences for Lookalikes.',
      icon: <Globe className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Messenger Recurring Notifications',
      description: 'Bypass the 24h rule. Users opt-in to receive daily/weekly promotional broadcasts via Messenger.',
      icon: <Bell className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      title: 'Publishing Engine',
      description: 'Headless automation for Facebook Reels, Stories, and Group Posts.',
      icon: <Video className="h-6 w-6 text-pink-400" />,
      href: '/facebook/publishing',
      status: 'Live & Active',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Engagement & DMs',
      description: 'Private Replies, Ice Breakers, and 7-Day Human Agent Tag follow-ups.',
      icon: <MessageSquare className="h-6 w-6 text-blue-400" />,
      href: '/facebook/engagement',
      status: 'Live & Active',
      statusColor: 'text-blue-400 bg-blue-500/10 border border-blue-500/20',
      gradient: 'from-blue-500/10 to-blue-500/5 hover:border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.05)]'
    },
    {
      title: 'Live Broadcast Studio',
      description: 'Simulcast via RTMP to Pages and VIP Groups simultaneously with overlays.',
      icon: <Radio className="h-6 w-6 text-red-400" />,
      href: '/facebook/live',
      status: 'Live & Active',
      statusColor: 'text-red-400 bg-red-500/10 border border-red-500/20',
      gradient: 'from-red-500/10 to-red-500/5 hover:border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.05)]'
    },
    {
      title: 'Meta Ads ROAS Optimizer',
      description: 'Llama 3 syncs with Ads Manager to auto-kill underperforming ad sets and scale winners.',
      icon: <Megaphone className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Lead Gen Webhooks',
      description: 'Instantly captures leads from FB Lead Ads and routes them into MailerLite/WhatsApp.',
      icon: <Zap className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Group Domination Auto-Poster',
      description: 'Llama 3 spins organic content to avoid spam filters and auto-posts across multiple FB Groups.',
      icon: <Bot className="h-6 w-6 text-purple-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-purple-500/10 to-purple-500/5 hover:border-purple-500/30'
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
              <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <Facebook className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Facebook Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for orchestrating Meta Graph API v23.0 interactions for the Shining Tarot Facebook Page. All operational modules reside here.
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

        {/* Global Security Check */}
        <div className="mt-12 p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ShieldCheck className="h-8 w-8 text-emerald-400" />
            <div>
              <h4 className="text-sm font-bold text-emerald-300">Meta Graph API Rate Limits Optimal</h4>
              <p className="text-xs text-emerald-400/70">Current payload limits are under 2% capacity. Queue-first architecture is active.</p>
            </div>
          </div>
          <Activity className="h-6 w-6 text-emerald-500/50" />
        </div>
      </main>
    </div>
  );
}
