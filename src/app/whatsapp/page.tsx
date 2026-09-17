'use client';

import React from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  Users,
  Activity,
  Webhook,
  Bot,
  ShoppingCart,
  CreditCard,
  Headset,
  RefreshCw
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function WhatsAppHubPage() {
  const modules = [
    {
      title: 'WhatsApp Commerce Catalogs',
      description: 'Sync Shopify directly into WA. Users browse products, add to cart, and checkout natively.',
      icon: <ShoppingCart className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
    },
    {
      title: 'In-Chat Payment Gateways',
      description: 'Direct integration with Stripe/UPI so users pay inside the WhatsApp chat UI instantly.',
      icon: <CreditCard className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Drip Campaigns & Nurture',
      description: 'Multi-day automated sequences (e.g., a "7-Day Tarot Journey" delivered daily via WA).',
      icon: <RefreshCw className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Native Flow Lead Capture',
      description: 'Build interactive, in-chat forms (WhatsApp Flows) so users can book readings or buy products.',
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'In Development',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
    },
    {
      title: 'Multi-Agent Inbox Routing',
      description: 'When Llama 3 gets stumped, it automatically routes the chat to a specific human agent\'s dashboard.',
      icon: <Headset className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Llama 3 Support Agent',
      description: 'Autonomous AI bot loaded with your knowledge base (RAG) to handle 90% of inquiries 24/7.',
      icon: <Bot className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Bulk Broadcast Campaigns',
      description: 'Send mass, personalized promotional messages to thousands of opted-in users (e.g., Daily Drops).',
      icon: <MessageCircle className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      title: 'Abandoned Cart Recovery',
      description: 'Automated WA messages triggered when a user drops off at a checkout page.',
      icon: <Activity className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Planned',
      statusColor: 'text-zinc-500 bg-zinc-800/50',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <Phone className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">WhatsApp Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for WhatsApp Business API interactions. The ultimate high-ticket conversion engine.
            </p>
          </div>
        </div>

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
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
