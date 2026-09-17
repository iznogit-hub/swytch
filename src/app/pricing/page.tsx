import React from 'react';
import { Check, Shield, Zap, Gem, Rocket, Building2 } from 'lucide-react';

export default function PricingPage() {
  const tiers = [
    {
      name: 'LITE',
      target: 'Startups & Solo Creators',
      setupFee: '$5,000',
      monthlyFee: '$1,500',
      icon: <Zap className="h-6 w-6 text-zinc-400" />,
      color: 'zinc',
      features: [
        'Dashboard: Global Performance Radar',
        'Social: IG & FB Basic Publishing',
        'WhatsApp: VIP Broadcast Groups',
        'MailerLite: Automated Newsletters',
        'BookClicker: Author Promotions'
      ],
      cta: 'Deploy Lite Engine',
      border: 'border-zinc-800 hover:border-zinc-500',
      bg: 'bg-[#111115]',
      button: 'bg-zinc-800 hover:bg-zinc-700 text-white'
    },
    {
      name: 'CLASSIC',
      target: 'Funded Startups & Mid-Size Agencies',
      setupFee: '$15,000',
      monthlyFee: '$4,500',
      icon: <Rocket className="h-6 w-6 text-rose-400" />,
      color: 'rose',
      popular: true,
      features: [
        'Everything in LITE',
        'Growth Hacking: Reddit & X Syndication',
        'PR: Global Syndication & Journalist Scraper',
        'Telegram: 24/7 Community Hype Bot',
        'Facebook: Live RTMP Broadcast Studio',
        'Dashboard: AI Health Diagnostics'
      ],
      cta: 'Deploy Classic Engine',
      border: 'border-rose-500/50 hover:border-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.15)]',
      bg: 'bg-gradient-to-b from-[#181115] to-[#111115]',
      button: 'bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-bold'
    },
    {
      name: 'PRO (God-Mode)',
      target: 'Web3 Protocols & Enterprise Brands',
      setupFee: '$40,000',
      monthlyFee: '$12,000',
      icon: <Gem className="h-6 w-6 text-violet-400" />,
      color: 'violet',
      features: [
        'Everything in CLASSIC',
        'Clients Hub: Llama 3 Pitch Decks & VC Scraper',
        'Premium PR: Nasdaq, Yahoo Finance, Forbes',
        'Growth: Auto Code/SEO Audits & ORM',
        'Telegram: Web3 Token Gating (TON/Solana)',
        'Dashboard: Predictive Revenue Projections'
      ],
      cta: 'Request Enterprise Access',
      border: 'border-violet-500/30 hover:border-violet-400 shadow-[0_0_30px_rgba(139,92,246,0.1)]',
      bg: 'bg-gradient-to-b from-[#14111a] to-[#111115]',
      button: 'bg-violet-600 hover:bg-violet-500 text-white font-bold'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
            <Building2 className="h-3.5 w-3.5" />
            <span>SWYTCH OS Provisioning</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            High-Ticket <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Agency Packages</span>
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Automate massive marketing operations using Llama 3. Select a tier to provision dedicated SWYTCH infrastructure for your client's domain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl border transition-all duration-300 p-8 flex flex-col h-full ${tier.border} ${tier.bg}`}
            >
              {tier.popular && (
                <div className="absolute -top-4 inset-x-0 flex justify-center">
                  <span className="bg-gradient-to-r from-rose-500 to-red-600 text-white text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-black text-white tracking-tight">{tier.name}</h3>
                  <p className="text-xs text-zinc-400 font-medium mt-1">{tier.target}</p>
                </div>
                <div className={`p-3 rounded-2xl bg-${tier.color}-500/10 border border-${tier.color}-500/20`}>
                  {tier.icon}
                </div>
              </div>

              <div className="mb-6 pb-6 border-b border-zinc-800/80">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-black text-white">{tier.monthlyFee}</span>
                  <span className="text-sm text-zinc-400 font-medium">/ month</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <Shield className="h-4 w-4 text-emerald-400" />
                  <span>+ {tier.setupFee} One-Time Setup (Down Payment)</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className={`h-5 w-5 shrink-0 text-${tier.color}-400 mt-0.5`} />
                    <span className="text-sm text-zinc-300 leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl transition-all duration-200 active:scale-95 ${tier.button}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
