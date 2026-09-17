import React from 'react';
import Link from 'next/link';
import {
  Newspaper,
  PenTool,
  Network,
  Megaphone,
  Globe,
  Award,
  ListTree,
  ArrowRight
} from 'lucide-react';

export default function PRDistributionPage() {
  const modules = [
    {
      title: 'Llama 3 AP Press Writer',
      description: 'Auto-format your updates and product launches into AP Style press releases ready for journalists.',
      icon: <PenTool className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      title: 'Domain Backlink Network',
      description: 'Push PR articles across your network of free built websites to generate high-quality SEO backlinks.',
      icon: <Network className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      title: 'Premium Syndication Network',
      description: 'Distribute Llama 3 AP-Style articles directly to Nasdaq, Yahoo Finance, Forbes, and Morningstar.',
      icon: <Award className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      title: 'SEO Content Planner',
      description: 'Llama 3 generates an entire month of SEO-optimized blogs and schedules them to WordPress/Webflow automatically.',
      icon: <ListTree className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/40 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
    },
    {
      title: 'Journalist Scraper & Pitcher',
      description: 'Scrape reporter emails in your niche and automate hyper-personalized email pitch sequences.',
      icon: <Megaphone className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/30'
    },
    {
      title: 'Global Syndication Ping',
      description: 'Ping 50+ RSS directories and free PR submission engines instantly with one click.',
      icon: <Globe className="h-6 w-6 text-amber-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-amber-500/10 to-amber-500/5 hover:border-amber-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full">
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
                    <span>Configure</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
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
