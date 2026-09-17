import React from 'react';
import Link from 'next/link';
import {
  LayoutGrid,
  TrendingUp,
  Activity,
  Users,
  Zap,
  Gem,
  ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
  const metrics = [
    { label: 'Total ROAS', value: '4.2x', trend: '+12%', color: 'text-emerald-400' },
    { label: 'Leads Captured', value: '2,841', trend: '+8%', color: 'text-blue-400' },
    { label: 'Active Campaigns', value: '14', trend: 'Stable', color: 'text-pink-400' },
    { label: 'Llama 3 Interventions', value: '3', trend: '-2', color: 'text-violet-400' }
  ];

  const modules = [
    {
      title: 'Global Performance Radar',
      description: 'Aggregated view of ad spend, conversion rates, and engagement across all 6 connected platforms.',
      icon: <Activity className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Cross-Platform Lead Sync',
      description: 'Monitor real-time lead flow from WhatsApp, Messenger, and MailerLite into your central CRM.',
      icon: <Users className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      title: 'Global Performance Radar',
      description: 'Aggregated view of ad spend, conversion rates, and engagement across all 6 connected platforms.',
      icon: <Activity className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'Tier Provisioning & Quotas',
      description: 'Monitor LITE / CLASSIC / PRO package allocations (Social Reach, Keywords, Live Investors).',
      icon: <Gem className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      title: 'AI Health Diagnostics',
      description: 'Review Llama 3 decision logs, sentiment overrides, and automated DM success rates.',
      icon: <Zap className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    },
    {
      title: 'Revenue Projections',
      description: 'Predictive modeling based on current ROAS trends to forecast end-of-month earnings.',
      icon: <TrendingUp className="h-6 w-6 text-pink-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full">
      <main className="px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold mb-4">
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>God-Eye View</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-500">Dashboard</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Centralized agency overview. Monitor real-time performance across all 6 distribution hubs.
            </p>
          </div>
        </div>

        {/* Top Level Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, i) => (
            <div key={i} className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] shadow-lg flex flex-col justify-between">
              <span className="text-sm font-medium text-zinc-400 mb-2">{metric.label}</span>
              <div className="flex items-end justify-between">
                <span className={`text-3xl font-bold ${metric.color}`}>{metric.value}</span>
                <span className="text-xs font-mono text-zinc-500 bg-zinc-800/50 px-2 py-1 rounded-md">{metric.trend}</span>
              </div>
            </div>
          ))}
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
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                    {mod.description}
                  </p>
                  <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-pink-400 transition-colors">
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
