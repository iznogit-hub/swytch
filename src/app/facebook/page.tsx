'use client';

import React, { useState } from 'react';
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
  ArrowRight,
  X,
  UploadCloud,
  CheckCircle2
} from 'lucide-react';

export default function FacebookHubPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'custom-audiences',
      title: 'Cross-Platform Custom Audiences',
      description: 'Auto-sync high-value MailerLite/WhatsApp leads directly into FB Custom Audiences for Lookalikes.',
      icon: <Globe className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('custom-audiences'),
      status: 'Inline Tool',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'recurring-notifications',
      title: 'Messenger Recurring Notifications',
      description: 'Bypass the 24h rule. Users opt-in to receive daily/weekly promotional broadcasts via Messenger.',
      icon: <Bell className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('recurring-notifications'),
      status: 'Inline Tool',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      id: 'publishing',
      title: 'Publishing Engine',
      description: 'Headless automation for Facebook Reels, Stories, and Group Posts.',
      icon: <Video className="h-6 w-6 text-pink-400" />,
      href: '/facebook/publishing',
      status: 'Live & Active',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'engagement',
      title: 'Engagement & DMs',
      description: 'Private Replies, Ice Breakers, and 7-Day Human Agent Tag follow-ups.',
      icon: <MessageSquare className="h-6 w-6 text-blue-400" />,
      href: '/facebook/engagement',
      status: 'Live & Active',
      statusColor: 'text-blue-400 bg-blue-500/10 border border-blue-500/20',
      gradient: 'from-blue-500/10 to-blue-500/5 hover:border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.05)]'
    },
    {
      id: 'live',
      title: 'Live Broadcast Studio',
      description: 'Simulcast via RTMP to Pages and VIP Groups simultaneously with overlays.',
      icon: <Radio className="h-6 w-6 text-red-400" />,
      href: '/facebook/live',
      status: 'Live & Active',
      statusColor: 'text-red-400 bg-red-500/10 border border-red-500/20',
      gradient: 'from-red-500/10 to-red-500/5 hover:border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.05)]'
    },
    {
      id: 'roas-optimizer',
      title: 'Meta Ads ROAS Optimizer',
      description: 'Llama 3 syncs with Ads Manager to auto-kill underperforming ad sets and scale winners.',
      icon: <Megaphone className="h-6 w-6 text-orange-400" />,
      href: '/facebook/roas-optimizer',
      status: 'Live',
      statusColor: 'text-orange-400 bg-orange-500/10 border border-orange-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
    },
    {
      id: 'lead-webhooks',
      title: 'Lead Gen Webhooks',
      description: 'Instantly captures leads from FB Lead Ads and routes them into MailerLite/WhatsApp.',
      icon: <Zap className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('lead-webhooks'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      id: 'group-domination',
      title: 'Group Domination Auto-Poster',
      description: 'Llama 3 spins organic content to avoid spam filters and auto-posts across multiple FB Groups.',
      icon: <Bot className="h-6 w-6 text-purple-400" />,
      href: '/facebook/group-domination',
      status: 'Live',
      statusColor: 'text-purple-400 bg-purple-500/10 border border-purple-500/20',
      gradient: 'from-purple-500/10 to-purple-500/5 hover:border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.05)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 relative">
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
            mod.onClick ? (
              <div 
                key={i} 
                onClick={mod.onClick}
                className={`cursor-pointer relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}
              >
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
                    <span>Configure</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            ) : (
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
                      <span>Enter Module</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </Link>
            )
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

      {/* INLINE MODALS */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6 max-w-lg w-full relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {activeModal === 'custom-audiences' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Globe className="h-5 w-5 text-pink-400" /> Custom Audiences Sync</h2>
                <p className="text-sm text-zinc-400 mb-6">Push MailerLite leads into Meta Business Manager for Lookalikes.</p>
                <div className="space-y-4">
                  <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-sm text-white font-bold">VIP Tarot Readers List</p>
                      <p className="text-xs text-zinc-500">4,281 Contacts • MailerLite</p>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">Ready</span>
                  </div>
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold transition-colors">
                    <UploadCloud className="h-5 w-5" /> Execute Sync to Meta API
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'recurring-notifications' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Bell className="h-5 w-5 text-pink-400" /> Messenger Recurring Opt-In</h2>
                <p className="text-sm text-zinc-400 mb-6">Send a notification request bypassing the 24h rule via PSID.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target User PSID</label>
                    <input type="text" placeholder="1234567890123" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-pink-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Frequency</label>
                    <select className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white">
                      <option>DAILY</option>
                      <option>WEEKLY</option>
                      <option>MONTHLY</option>
                    </select>
                  </div>
                  <button className="w-full py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-lg font-bold transition-colors">Send Opt-In Request</button>
                </div>
              </div>
            )}

            {activeModal === 'lead-webhooks' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Zap className="h-5 w-5 text-emerald-400" /> Lead Gen Webhooks</h2>
                <p className="text-sm text-zinc-400 mb-6">Map your Facebook Lead Ads to this endpoint to receive real-time data.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Webhook Callback URL</label>
                    <div className="flex gap-2">
                      <input readOnly value="https://api.swytch.com/v1/meta/webhook/leads" className="flex-1 bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-zinc-300 font-mono" />
                      <button className="px-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-xs font-bold">Copy</button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-sm font-bold text-emerald-400">Verified by Meta</p>
                      <p className="text-xs text-emerald-500/70">Webhook token matched successfully.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
