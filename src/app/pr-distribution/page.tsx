'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  Newspaper,
  PenTool,
  Network,
  Megaphone,
  Globe,
  Award,
  ListTree,
  ArrowRight,
  X,
  UploadCloud,
  CheckCircle2,
  Mail,
  Rss
} from 'lucide-react';

export default function PRDistributionPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'ap-writer',
      title: 'Llama 3 AP Press Writer',
      description: 'Auto-format your updates and product launches into AP Style press releases ready for journalists.',
      icon: <PenTool className="h-6 w-6 text-amber-400" />,
      href: '/pr-distribution/ap-writer',
      status: 'Live',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      id: 'seo-planner',
      title: 'SEO Content Planner',
      description: 'Llama 3 generates an entire month of SEO-optimized blogs to build topical authority.',
      icon: <ListTree className="h-6 w-6 text-amber-400" />,
      href: '/pr-distribution/seo-planner',
      status: 'Live',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      id: 'domain-network',
      title: 'Domain Backlink Network',
      description: 'Push PR articles across your network of owned PBN websites to generate high-quality SEO backlinks.',
      icon: <Network className="h-6 w-6 text-amber-400" />,
      href: '#',
      onClick: () => setActiveModal('domain-network'),
      status: 'Inline Tool',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      id: 'premium-syndication',
      title: 'Premium Syndication Network',
      description: 'Distribute Llama 3 AP-Style articles directly to Nasdaq, Yahoo Finance, Forbes, and Morningstar.',
      icon: <Award className="h-6 w-6 text-amber-400" />,
      href: '#',
      onClick: () => setActiveModal('premium-syndication'),
      status: 'Inline Tool',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      id: 'journalist-pitcher',
      title: 'Journalist Scraper & Pitcher',
      description: 'Scrape reporter emails in your niche and automate hyper-personalized email pitch sequences.',
      icon: <Megaphone className="h-6 w-6 text-amber-400" />,
      href: '#',
      onClick: () => setActiveModal('journalist-pitcher'),
      status: 'Inline Tool',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/30'
    },
    {
      id: 'global-ping',
      title: 'Global Syndication Ping',
      description: 'Ping 50+ RSS directories and free PR submission engines instantly with one click.',
      icon: <Globe className="h-6 w-6 text-amber-400" />,
      href: '#',
      onClick: () => setActiveModal('global-ping'),
      status: 'Inline Tool',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full relative">
      <main className="px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-4">
              <Newspaper className="h-3.5 w-3.5" />
              <span>PR Engine</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              PR <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Distribution</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Leverage your free domain network to generate backlinks, hit Tier-1 publications (Nasdaq/Yahoo), and automate SEO.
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
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {mod.description}
                  </p>
                  <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-amber-400 transition-colors">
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
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                      {mod.description}
                    </p>
                    <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-amber-400 transition-colors">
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

            {activeModal === 'domain-network' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Network className="h-5 w-5 text-amber-400" /> Domain Backlink Network</h2>
                <p className="text-sm text-zinc-400 mb-6">Push your press release to your private blog network (PBN) via XML-RPC.</p>
                <div className="space-y-4">
                  <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                    <p className="text-sm text-white font-bold mb-2">Connected Domains</p>
                    <ul className="text-xs text-zinc-500 space-y-1">
                      <li className="flex justify-between"><span>tarotdaily.com</span> <span className="text-emerald-400">Ready</span></li>
                      <li className="flex justify-between"><span>mysticinsights.net</span> <span className="text-emerald-400">Ready</span></li>
                      <li className="flex justify-between"><span>astrologyhub.org</span> <span className="text-emerald-400">Ready</span></li>
                    </ul>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Post Title</label>
                    <input type="text" placeholder="Shining Tarot Launches New Platform" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-amber-500/50" />
                  </div>
                  <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <UploadCloud className="w-4 h-4" /> Syndicate to PBN
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'premium-syndication' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Award className="h-5 w-5 text-amber-400" /> Premium Syndication</h2>
                <p className="text-sm text-zinc-400 mb-6">Submit your AP-Style press release to Tier-1 financial and news circuits.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Select Target Circuit</label>
                    <select className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-amber-500/50">
                      <option>Global Business (Yahoo Finance, Bloomberg, WSJ) - $499</option>
                      <option>Tech & Crypto (CoinDesk, TechCrunch) - $299</option>
                      <option>US National Basic - $199</option>
                    </select>
                  </div>
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                    <p className="text-xs text-amber-400/80">API Balance: $1,250.00</p>
                  </div>
                  <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <CheckCircle2 className="w-4 h-4" /> Submit to Circuit API
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'journalist-pitcher' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Megaphone className="h-5 w-5 text-amber-400" /> Journalist Pitcher</h2>
                <p className="text-sm text-zinc-400 mb-6">Automate personalized email outreach to scraped reporter contacts.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target Niche / Publication</label>
                    <input type="text" placeholder="e.g., TechCrunch Crypto Writers" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-amber-500/50" />
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-sm font-bold text-emerald-400">SMTP Relay Active</p>
                      <p className="text-xs text-emerald-500/70">Connected to PR Mailer Endpoint</p>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                    <Mail className="w-4 h-4" /> Start Outreach Sequence
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'global-ping' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Globe className="h-5 w-5 text-amber-400" /> Global Syndication Ping</h2>
                <p className="text-sm text-zinc-400 mb-6">Instantly ping RSS directories to accelerate indexing of your new press release.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Source RSS / Article URL</label>
                    <input type="text" placeholder="https://yourdomain.com/press-release" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-amber-500/50" />
                  </div>
                  <button className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                    <Rss className="w-4 h-4" /> Broadcast Ping (50+ Networks)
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
