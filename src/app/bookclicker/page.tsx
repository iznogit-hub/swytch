'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Mail,
  ShoppingCart,
  TrendingUp,
  MessageSquareHeart,
  Users,
  Sparkles,
  ImagePlus,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export default function BookClickerHubPage() {
  const modules = [
    {
      title: 'A+ Content Generator',
      description: 'Harness AI to instantly generate high-converting Amazon A+ rich media layouts, image prompts, and copy.',
      icon: <ImagePlus className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/aplus-generator',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'Review Sentiment Matrix',
      description: 'Automatically analyze reader feedback to discover popular tropes and streamline your next book.',
      icon: <MessageSquareHeart className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/sentiment-matrix',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'AI Blurb Optimizer',
      description: 'An AI engine fine-tuned to craft engaging, high-converting HTML book descriptions.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/blurb-optimizer',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'MailerLite Funnel Bridge',
      description: 'Seamlessly bridge your VIP readers into automated MailerLite sequences for new release campaigns.',
      icon: <Mail className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/funnel-bridge',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'Review Funnel Tracker',
      description: 'Monitor Amazon review conversions. Auto-dispatches Facebook DMs to ARC readers who forget to review.',
      icon: <TrendingUp className="h-6 w-6 text-emerald-400" />,
      href: '#',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      title: 'AI Book Trailer Studio',
      description: 'Generate cinematic book trailers with AI voiceovers (TTS) and aesthetic background videos.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/bookclicker/trailer-studio',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-yellow-600/20 text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.2)]">
                <BookOpen className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Author Automation Suite</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              Empower your author brand with AI-driven marketing tools and seamless cross-platform funnel integrations.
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
