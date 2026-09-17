'use client';

import React from 'react';
import Link from 'next/link';
import {
  Mail,
  Send,
  Users,
  Sparkles,
  Zap,
  Bot,
  TrendingUp,
  Layers,
  Split,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Activity,
  RefreshCw
} from 'lucide-react';

export default function MailerLiteHubPage() {
  const modules = [
    {
      title: 'Lead Scoring & Heatmaps',
      description: 'Score users based on open/click rates. Trigger high-ticket upsells for top engaged users.',
      icon: <TrendingUp className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-orange-400 bg-orange-500/10 border border-orange-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
    },
    {
      title: 'Dynamic Content Blocks',
      description: 'Show customized email text depending on the user\'s CRM tags (e.g., specific genres).',
      icon: <Layers className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'A/B Testing Engine',
      description: 'Auto-test subject lines on 10% of the list, then deploy the winner to the remaining 80%.',
      icon: <Split className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Llama 3 Auto-Pilot Newsletters',
      description: 'Draft witty, engaging newsletters in your unique author voice from just a few bullet points.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/mailerlite/newsletter-generator',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'Reader Magnet Funnels',
      description: 'Onboarding sequences that automatically tag new subscribers based on genre/book clicked.',
      icon: <Zap className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Llama 3 Auto-Responder',
      description: 'AI reads replies from mega-fans and drafts personalized responses for your approval.',
      icon: <Bot className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'High-Velocity Promo Blasts',
      description: '1-Click deployment of 99-cent sale alerts exclusively to non-buyers.',
      icon: <Send className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      title: 'Subscriber CRM Sync',
      description: 'Manage advanced audience segments and sync cross-platform.',
      icon: <Users className="h-6 w-6 text-orange-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    }
  ];

  const [liveData, setLiveData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('/api/mailerlite/stats')
      .then(res => res.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        setLiveData(data);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-orange-600/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Mail className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">MailerLite Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for email automation and newsletter distribution via the MailerLite API.
            </p>
          </div>
        </div>

        {/* Live Data Connection Status */}
        <div className="mb-12">
          {loading ? (
            <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex items-center justify-center gap-3 text-zinc-400">
              <RefreshCw className="h-5 w-5 animate-spin text-orange-500" />
              <span>Connecting to MailerLite API...</span>
            </div>
          ) : error ? (
            <div className="p-6 rounded-2xl border border-red-500/30 bg-red-500/10 flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-red-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-400 font-bold mb-1">API Connection Failed</h3>
                <p className="text-sm text-red-300/80 mb-3">{error}</p>
                <div className="inline-flex px-3 py-1.5 rounded-lg bg-black/40 border border-red-500/20 text-xs font-mono text-zinc-300">
                  Add MAILERLITE_API_KEY to your .env file
                </div>
              </div>
            </div>
          ) : liveData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="text-sm font-bold uppercase tracking-wider">Live Connection</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">Active</span>
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex flex-col justify-between">
                <span className="text-sm font-medium text-zinc-400 mb-2">Total Subscribers</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">{liveData.subscribers?.total?.toLocaleString() || '0'}</span>
                  <Users className="h-5 w-5 text-orange-500" />
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex flex-col justify-between">
                <span className="text-sm font-medium text-zinc-400 mb-2">Total Campaigns Sent</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">{liveData.campaigns?.totalSent?.toLocaleString() || '0'}</span>
                  <Send className="h-5 w-5 text-orange-500" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
