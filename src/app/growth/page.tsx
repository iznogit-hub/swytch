'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Rocket,
  ShieldCheck,
  Code2,
  TrendingUp,
  ArrowRight,
  X,
  PlayCircle,
  BellRing
} from 'lucide-react';

export default function GrowthHackingPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'reddit-engine',
      title: 'Reddit Trending Engine',
      description: 'Llama 3 scans relevant crypto/business subreddits and generates highly contextual, non-spam replies.',
      icon: <TrendingUp className="h-6 w-6 text-rose-400" />,
      href: '/growth/reddit-engine',
      status: 'Live',
      statusColor: 'text-rose-400 bg-rose-500/10 border border-rose-500/20',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.05)]'
    },
    {
      id: 'audit-generator',
      title: 'Automated Code / SEO Auditing',
      description: 'Scrape a clients Github or Website. Llama 3 writes a devastating 5-page audit report used as a cold-email lead magnet.',
      icon: <Code2 className="h-6 w-6 text-rose-400" />,
      href: '/growth/audit-generator',
      status: 'Live',
      statusColor: 'text-rose-400 bg-rose-500/10 border border-rose-500/20',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.05)]'
    },
    {
      id: 'twitter-pods',
      title: 'X (Twitter) Syndication Pods',
      description: 'Automate high-quality engagement and quote retweets to manipulate algorithmic reach on launch days.',
      icon: <Rocket className="h-6 w-6 text-rose-400" />,
      href: '#',
      onClick: () => setActiveModal('twitter-pods'),
      status: 'Inline Tool',
      statusColor: 'text-rose-400 bg-rose-500/10 border border-rose-500/20',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.05)]'
    },
    {
      id: 'orm',
      title: 'Online Reputation Management (ORM)',
      description: 'Constantly scrape the web for brand mentions. Auto-execute damage control PR or highlight positive reviews.',
      icon: <ShieldCheck className="h-6 w-6 text-rose-400" />,
      href: '#',
      onClick: () => setActiveModal('orm'),
      status: 'Inline Tool',
      statusColor: 'text-rose-400 bg-rose-500/10 border border-rose-500/20',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.05)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full relative">
      <main className="px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold mb-4">
              <Rocket className="h-3.5 w-3.5" />
              <span>Viral Growth</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Growth <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500">Hacking</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Non-traditional marketing tools. Dominate Reddit, game the X algorithm, and auto-generate lead-magnet audits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((mod, i) => (
            mod.onClick ? (
              <div 
                key={i} 
                onClick={mod.onClick}
                className={`cursor-pointer relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}
              >
                <div className="p-6 flex flex-col h-full relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {mod.icon}
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${mod.statusColor}`}>
                      {mod.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-rose-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {mod.description}
                  </p>
                  <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-rose-400 transition-colors">
                    <span>Configure</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </div>
            ) : (
              <Link href={mod.href} key={i}>
                <div className={`relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}>
                  <div className="p-6 flex flex-col h-full relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 rounded-xl bg-zinc-900/80 border border-zinc-800 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {mod.icon}
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${mod.statusColor}`}>
                        {mod.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-rose-300 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                      {mod.description}
                    </p>
                    <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-rose-400 transition-colors">
                      <span>Enter Module</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          ))}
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

            {activeModal === 'twitter-pods' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Rocket className="h-5 w-5 text-rose-400" /> X (Twitter) Syndication Pods</h2>
                <p className="text-sm text-zinc-400 mb-6">Manipulate algorithmic reach by dripping likes and retweets from our secure aged-account network.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target Tweet URL</label>
                    <input type="url" placeholder="https://x.com/yourbrand/status/..." className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-rose-500/50" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-500 mb-1">Likes / RTs</label>
                      <input type="number" placeholder="50" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-rose-500/50" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-500 mb-1">Drip Duration</label>
                      <select className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-rose-500/50">
                        <option>2 Hours (Aggressive)</option>
                        <option>12 Hours (Natural)</option>
                        <option>24 Hours (Safe)</option>
                      </select>
                    </div>
                  </div>

                  <button className="w-full py-3 mt-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <PlayCircle className="w-4 h-4" /> Start Engagement Drip
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'orm' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-rose-400" /> Online Reputation Management</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure webhook alerts for real-time brand mention scraping.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Trigger Keywords (Comma Separated)</label>
                    <input type="text" placeholder="Swytch review, Swytch scam, Swytch pricing" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-rose-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Discord/Slack Webhook URL</label>
                    <input type="url" placeholder="https://discord.com/api/webhooks/..." className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-rose-500/50" />
                  </div>
                  <button className="w-full py-3 mt-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <BellRing className="w-4 h-4" /> Activate Listening Engine
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
