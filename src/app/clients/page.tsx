import React from 'react';
import Link from 'next/link';
import {
  Users,
  KeyRound,
  FileText,
  BadgeDollarSign,
  ShieldAlert,
  Presentation,
  Database,
  ArrowRight
} from 'lucide-react';

export default function ClientsPage() {
  const modules = [
    {
      title: 'Client Onboarding Flow',
      description: 'Securely capture Facebook/Instagram API tokens from authors without exposing your master app keys.',
      icon: <KeyRound className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-violet-400 bg-violet-500/10 border border-violet-500/20',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/40 shadow-[0_0_15px_rgba(139,92,246,0.05)]'
    },
    {
      title: 'Automated PDF Reporting',
      description: 'Llama 3 generates weekly ROAS and engagement reports and emails them directly to clients.',
      icon: <FileText className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-violet-400 bg-violet-500/10 border border-violet-500/20',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/40 shadow-[0_0_15px_rgba(139,92,246,0.05)]'
    },
    {
      title: 'Llama 3 Pitch Deck Generator',
      description: 'Llama 3 builds 40-slide market research and investor pitch decks tailored to the client’s specific niche and financial projections.',
      icon: <Presentation className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-violet-400 bg-violet-500/10 border border-violet-500/20',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/40 shadow-[0_0_15px_rgba(139,92,246,0.05)]'
    },
    {
      title: 'VC & Angel Database Scraper',
      description: 'Scrape, verify, and automate cold-outreach to Crypto VC and Angel investors for clients seeking funding.',
      icon: <Database className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-violet-400 bg-violet-500/10 border border-violet-500/20',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/40 shadow-[0_0_15px_rgba(139,92,246,0.05)]'
    },
    {
      title: 'Invoice Generator',
      description: 'Auto-bill clients via Stripe for ad-spend usage, software retainers, and AI token consumption.',
      icon: <BadgeDollarSign className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/30'
    },
    {
      title: 'Access Revocation',
      description: 'Instantly cut off API connections, pause ads, and lock dashboards for non-paying clients.',
      icon: <ShieldAlert className="h-6 w-6 text-violet-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-violet-500/10 to-violet-500/5 hover:border-violet-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full">
      <main className="px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold mb-4">
              <Users className="h-3.5 w-3.5" />
              <span>Agency CRM</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-500">Manager</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl">
              White-label your agency. Offer PRO packages ($60k/mo) by automating pitch decks, VC lead gen, and reporting.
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
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {mod.description}
                  </p>
                  <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-violet-400 transition-colors">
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
