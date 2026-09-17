'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  LayoutGrid,
  TrendingUp,
  Activity,
  Users,
  Zap,
  Gem,
  ArrowRight,
  X,
  BarChart,
  RefreshCcw,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export default function DashboardPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const metrics = [
    { label: 'Total ROAS', value: '4.2x', trend: '+12%', color: 'text-emerald-400' },
    { label: 'Leads Captured', value: '2,841', trend: '+8%', color: 'text-blue-400' },
    { label: 'Active Campaigns', value: '14', trend: 'Stable', color: 'text-pink-400' },
    { label: 'Llama 3 Interventions', value: '3', trend: '-2', color: 'text-violet-400' }
  ];

  const modules = [
    {
      id: 'performance-radar',
      title: 'Global Performance Radar',
      description: 'Aggregated view of ad spend, conversion rates, and engagement across all 6 connected platforms.',
      icon: <Activity className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('performance-radar'),
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'lead-sync',
      title: 'Cross-Platform Lead Sync',
      description: 'Monitor real-time lead flow from WhatsApp, Messenger, and MailerLite into your central CRM.',
      icon: <Users className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('lead-sync'),
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'tier-provisioning',
      title: 'Tier Provisioning & Quotas',
      description: 'Monitor LITE / CLASSIC / PRO package allocations (Social Reach, Keywords, Live Investors).',
      icon: <Gem className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('tier-provisioning'),
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'ai-health',
      title: 'AI Health Diagnostics',
      description: 'Review Llama 3 decision logs, sentiment overrides, and automated DM success rates.',
      icon: <Zap className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('ai-health'),
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    },
    {
      id: 'revenue-projections',
      title: 'Revenue Projections',
      description: 'Predictive modeling based on current ROAS trends to forecast end-of-month earnings.',
      icon: <TrendingUp className="h-6 w-6 text-pink-400" />,
      href: '#',
      onClick: () => setActiveModal('revenue-projections'),
      status: 'Live',
      statusColor: 'text-pink-400 bg-pink-500/10 border border-pink-500/20',
      gradient: 'from-pink-500/10 to-pink-500/5 hover:border-pink-500/40 shadow-[0_0_15px_rgba(236,72,153,0.05)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 w-full relative">
      <main className="px-4 md:px-8 py-8 md:py-12">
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
            <div key={i} className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] shadow-lg flex flex-col justify-between hover:border-pink-500/30 transition-colors">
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
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed flex-1">
                  {mod.description}
                </p>
                <div className="mt-6 flex items-center text-xs font-semibold text-zinc-500 group-hover:text-pink-400 transition-colors">
                  <span>View Analytics</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* INLINE MODALS */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6 max-w-2xl w-full relative">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {activeModal === 'performance-radar' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Activity className="h-5 w-5 text-pink-400" /> Global Performance Radar</h2>
                <p className="text-sm text-zinc-400 mb-6">Aggregated view of ad spend, conversion rates, and engagement across all 6 connected platforms.</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                      <p className="text-xs text-zinc-500">Facebook Spend</p>
                      <p className="text-lg font-bold text-blue-400">$1,240.50</p>
                    </div>
                    <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                      <p className="text-xs text-zinc-500">Instagram Spend</p>
                      <p className="text-lg font-bold text-pink-400">$890.00</p>
                    </div>
                    <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                      <p className="text-xs text-zinc-500">Global ROAS</p>
                      <p className="text-lg font-bold text-emerald-400">4.2x</p>
                    </div>
                  </div>
                  <div className="h-48 border border-zinc-800 bg-black/40 rounded-xl flex items-center justify-center flex-col text-zinc-600">
                    <BarChart className="h-8 w-8 mb-2 opacity-50" />
                    <span className="text-xs">Live Multi-channel Chart Loading...</span>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'lead-sync' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Users className="h-5 w-5 text-pink-400" /> Cross-Platform Lead Sync</h2>
                <p className="text-sm text-zinc-400 mb-6">Monitor real-time lead flow from WhatsApp, Messenger, and MailerLite into your central CRM.</p>
                <div className="space-y-4">
                   <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    <div>
                      <p className="text-sm font-bold text-emerald-400">Central CRM Sync: Active</p>
                      <p className="text-xs text-emerald-500/70">Last synced 12 seconds ago</p>
                    </div>
                  </div>
                  <div className="space-y-2 border border-zinc-800 bg-black/40 rounded-xl p-4 max-h-48 overflow-y-auto">
                    <div className="flex justify-between text-xs text-zinc-300 py-1 border-b border-zinc-800">
                      <span>WhatsApp API</span> <span className="text-emerald-400">+12 Leads</span>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-300 py-1 border-b border-zinc-800">
                      <span>Instagram DM Hook</span> <span className="text-emerald-400">+8 Leads</span>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-300 py-1">
                      <span>MailerLite Form</span> <span className="text-emerald-400">+25 Leads</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'tier-provisioning' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Gem className="h-5 w-5 text-pink-400" /> Tier Provisioning & Quotas</h2>
                <p className="text-sm text-zinc-400 mb-6">Monitor your LITE, CLASSIC, or PRO package allocations.</p>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-zinc-400">AI Generation Tokens (Pro)</span>
                      <span className="text-pink-400">450k / 500k</span>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-2">
                      <div className="bg-pink-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-zinc-400">Automated DM Sends (Pro)</span>
                      <span className="text-emerald-400">12,050 / 25,000</span>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '48%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'ai-health' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Zap className="h-5 w-5 text-pink-400" /> AI Health Diagnostics</h2>
                <p className="text-sm text-zinc-400 mb-6">Review Llama 3 decision logs and automated success rates.</p>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                      <p className="text-xs text-zinc-500">Autonomous DM Success</p>
                      <p className="text-lg font-bold text-emerald-400">94.2%</p>
                    </div>
                     <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl">
                      <p className="text-xs text-zinc-500">Human Handoffs</p>
                      <p className="text-lg font-bold text-amber-400">14</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400">
                    <RefreshCcw className="h-4 w-4 animate-spin text-violet-400 shrink-0" />
                    <span>Llama 3 Neural Engine is healthy and processing real-time intents across WhatsApp and Instagram.</span>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'revenue-projections' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-pink-400" /> Revenue Projections</h2>
                <p className="text-sm text-zinc-400 mb-6">Predictive modeling based on current ROAS trends to forecast end-of-month earnings.</p>
                <div className="p-6 border border-zinc-800 bg-black/40 rounded-xl text-center space-y-2">
                   <p className="text-sm text-zinc-400">Forecasted Monthly Recurring Revenue (MRR)</p>
                   <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">
                     $12,450.00
                   </p>
                   <p className="text-xs text-emerald-500/70 flex items-center justify-center gap-1 mt-2">
                     <TrendingUp className="h-3 w-3" /> +14% Month over Month Growth
                   </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
