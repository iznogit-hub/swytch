'use client';

import React, { useState } from 'react';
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
  Send,
  X,
  UploadCloud,
  CheckCircle2
} from 'lucide-react';

export default function InstagramHubPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'story-mentions',
      title: 'Story Mention Triggers',
      description: 'If a fan tags your account in their Story, instantly auto-DM them a "Thank You" & discount code.',
      icon: <AtSign className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('story-mentions'),
      status: 'Inline Tool',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'giveaway-automator',
      title: 'Giveaway & Contest Automator',
      description: 'AI verifies if users followed, liked, and tagged 3 friends before entering them into giveaways.',
      icon: <Gift className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('giveaway-automator'),
      status: 'Inline Tool',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      id: 'comment-dm',
      title: 'Comment-to-DM Funnels',
      description: 'Auto-DM leads when they comment a specific keyword on your posts.',
      icon: <Zap className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('comment-dm'),
      status: 'Inline Tool',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'caption-alchemist',
      title: 'Llama 3 Caption Alchemist',
      description: 'AI analyzes media intent to generate viral captions and trending hashtag clusters.',
      icon: <Sparkles className="h-6 w-6 text-purple-400" />,
      href: '/instagram/caption-alchemist',
      status: 'Live',
      statusColor: 'text-purple-400 bg-purple-500/10 border border-purple-500/20',
      gradient: 'from-purple-500/10 to-purple-500/5 hover:border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.05)]'
    },
    {
      id: 'trend-radar',
      title: 'Reels Trend Radar',
      description: 'Scrapes trending audio and visual formats the algorithm is currently pushing.',
      icon: <Video className="h-6 w-6 text-blue-400" />,
      href: '/instagram/trend-radar',
      status: 'Live',
      statusColor: 'text-blue-400 bg-blue-500/10 border border-blue-500/20',
      gradient: 'from-blue-500/10 to-blue-500/5 hover:border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.05)]'
    },
    {
      id: 'influencer-crm',
      title: 'Influencer & Collab CRM',
      description: 'Track ROI on shoutouts and automate outreach to micro-influencers.',
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      href: '/instagram/publishing',
      status: 'In Development',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'unified-inbox',
      title: 'Unified Inbox (AI Support)',
      description: 'Centralized CRM for Instagram DMs with Llama 3 suggested replies.',
      icon: <MessageSquare className="h-6 w-6 text-rose-400" />,
      href: '/instagram/engagement',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-rose-500/10 to-rose-500/5 hover:border-rose-500/30'
    },
    {
      id: 'analytics',
      title: 'Audience Analytics',
      description: 'Track reach, saves, profile visits, and 24h heatmaps.',
      icon: <BarChart3 className="h-6 w-6 text-sky-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/30'
    },
    {
      id: 'faceless-reels',
      title: 'AI Faceless Reel Studio',
      description: 'Generate aesthetic looping videos with TTS voiceovers using xAI (Grok).',
      icon: <Sparkles className="h-6 w-6 text-pink-400" />,
      href: '/instagram/faceless-reels',
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 relative">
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

            {activeModal === 'story-mentions' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><AtSign className="h-5 w-5 text-pink-400" /> Story Mention Triggers</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure the auto-DM payload sent when a user tags you in an IG Story.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Direct Message Payload</label>
                    <textarea 
                      placeholder="Thanks so much for the shoutout! 🌟 Here is your 20% off code: STORY20"
                      className="w-full bg-black/40 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-pink-500/50 h-24" 
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-emerald-500/20 bg-emerald-500/10 rounded-xl">
                    <div>
                      <p className="text-sm text-emerald-400 font-bold">Webhook Listener: Active</p>
                      <p className="text-xs text-emerald-500/70">Subscribed to `instagram_story_mentions`</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <div className="w-9 h-5 bg-emerald-500 rounded-full"></div>
                      <div className="absolute left-[18px] top-[2px] bg-white w-4 h-4 rounded-full transition"></div>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold transition-colors">Save Payload</button>
                </div>
              </div>
            )}

            {activeModal === 'giveaway-automator' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Gift className="h-5 w-5 text-pink-400" /> Giveaway Automator</h2>
                <p className="text-sm text-zinc-400 mb-6">Verify rules (Follow, Like, Comment) for a specific user against a post.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">IG Media URL or ID</label>
                    <input type="text" placeholder="https://instagram.com/p/..." className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-pink-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target Username</label>
                    <input type="text" placeholder="@username" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-pink-500/50" />
                  </div>
                  <button className="w-full py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <CheckCircle2 className="w-4 h-4" /> Verify Graph API Rules
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'comment-dm' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Zap className="h-5 w-5 text-pink-400" /> Comment-to-DM Funnel</h2>
                <p className="text-sm text-zinc-400 mb-6">Set up a keyword trigger for a specific post.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Trigger Keyword</label>
                    <input type="text" placeholder="e.g. LINK or TAROT" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-pink-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Auto-Reply DM Content</label>
                    <textarea 
                      placeholder="Hey! As promised, here is the link to the course: https://..."
                      className="w-full bg-black/40 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-pink-500/50 h-24" 
                    />
                  </div>
                  <button className="w-full py-3 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold transition-colors">Deploy Webhook Listener</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
