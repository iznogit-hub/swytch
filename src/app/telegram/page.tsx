'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MessageCircle,
  Users,
  Bot,
  Send,
  ShieldCheck,
  LayoutGrid,
  Lock,
  AppWindow,
  Wallet,
  Coins,
  UserX,
  ArrowRight,
  X,
  Code2
} from 'lucide-react';

export default function TelegramHubPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'hype-bot',
      title: '24/7 Community Hype Bot',
      description: 'Llama 3 trained specifically to act as a community manager, dropping GIFs, answering FAQs, and maintaining hype.',
      icon: <Bot className="h-6 w-6 text-emerald-400" />,
      href: '/telegram/hype-bot',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      id: 'bounties',
      title: 'Bounty & Reward Automator',
      description: 'Automate viral referral loops. Check live Bot API webhook status and active campaigns.',
      icon: <Coins className="h-6 w-6 text-emerald-400" />,
      href: '/telegram/bounties',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      id: 'inline-keyboard',
      title: 'Inline Keyboard Menus',
      description: 'Build rich, app-like navigation menus directly inside Telegram chats. Generates valid JSON payloads.',
      icon: <LayoutGrid className="h-6 w-6 text-sky-400" />,
      href: '#',
      onClick: () => setActiveModal('inline-keyboard'),
      status: 'Inline Tool',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40'
    },
    {
      id: 'token-gate',
      title: 'Web3 Token Gating',
      description: 'Require users to hold a specific amount of tokens (Sol/ETH) to access VIP trading channels.',
      icon: <Wallet className="h-6 w-6 text-sky-400" />,
      href: '#',
      onClick: () => setActiveModal('token-gate'),
      status: 'Inline Tool',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40'
    },
    {
      id: 'lurker-purge',
      title: 'Group Lurker Purge',
      description: 'Auto-prune inactive members who haven’t messaged in 30 days to artificially boost engagement metrics.',
      icon: <UserX className="h-6 w-6 text-sky-400" />,
      href: '#',
      onClick: () => setActiveModal('lurker-purge'),
      status: 'Inline Tool',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40'
    },
    {
      id: 'mini-apps',
      title: 'Telegram Mini Apps',
      description: 'Launch complete React apps inside Telegram UI. Configuration and webhook bridging.',
      icon: <AppWindow className="h-6 w-6 text-sky-400" />,
      href: '#',
      onClick: () => setActiveModal('mini-apps'),
      status: 'Inline Tool',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40'
    },
    {
      id: 'paywall',
      title: 'Paywall Gatekeeper',
      description: 'Automatically kick users who haven\'t paid their monthly subscription fee for VIP groups.',
      icon: <Lock className="h-6 w-6 text-sky-400" />,
      href: '#',
      onClick: () => setActiveModal('paywall'),
      status: 'Inline Tool',
      statusColor: 'text-sky-400 bg-sky-500/10 border border-sky-500/20',
      gradient: 'from-sky-500/10 to-sky-500/5 hover:border-sky-500/40'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 relative">
      <main className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-sky-600/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">Telegram Command Center</h1>
            </div>
            <p className="text-lg text-zinc-400 max-w-2xl">
              Web3 & Community infrastructure. Build massive groups, run automated bounties, and deploy 24/7 AI hype bots.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

            {activeModal === 'inline-keyboard' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><LayoutGrid className="h-5 w-5 text-sky-400" /> Inline Keyboard Builder</h2>
                <p className="text-sm text-zinc-400 mb-6">Generate the JSON payload for reply_markup.</p>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input type="text" placeholder="Button Text (e.g. Visit Website)" className="flex-1 bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                    <input type="text" placeholder="URL or Callback Data" className="flex-1 bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                  </div>
                  <button className="text-sm text-sky-400 hover:text-sky-300 font-semibold">+ Add Button to Row</button>
                  <div className="p-4 bg-black rounded-xl border border-zinc-800 font-mono text-xs text-emerald-400 overflow-x-auto">
                    {`{\n  "inline_keyboard": [\n    [{"text": "Visit Website", "url": "https://swytch.com"}]\n  ]\n}`}
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'token-gate' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Wallet className="h-5 w-5 text-sky-400" /> Web3 Token Gating</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure access control via Wallet Connection.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Contract Address</label>
                    <input type="text" placeholder="0x..." className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Minimum Balance Required</label>
                    <input type="number" placeholder="1000" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                  </div>
                  <button className="w-full py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg font-bold transition-colors">Save Gatekeeper Rules</button>
                </div>
              </div>
            )}

            {activeModal === 'lurker-purge' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><UserX className="h-5 w-5 text-red-400" /> Group Lurker Purge</h2>
                <p className="text-sm text-zinc-400 mb-6">Analyze group and kick inactive users to boost CTR.</p>
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center mb-4">
                  <p className="text-3xl font-black text-red-400 mb-1">428</p>
                  <p className="text-xs text-red-400/80 font-bold uppercase tracking-wider">Estimated Inactive Users (&gt;30 days)</p>
                </div>
                <button className="w-full py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
                  <ShieldCheck className="h-5 w-5" /> Execute Purge
                </button>
              </div>
            )}

            {activeModal === 'paywall' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Lock className="h-5 w-5 text-yellow-400" /> Paywall Gatekeeper</h2>
                <p className="text-sm text-zinc-400 mb-6">Link Stripe Payment Links to Telegram Invite Links.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Stripe Payment Link URL</label>
                    <input type="text" placeholder="https://buy.stripe.com/..." className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                  </div>
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                    <p className="text-xs text-yellow-400 leading-relaxed">
                      When users pay via this link, they will automatically receive a single-use Telegram Invite Link via email. If their subscription cancels, the bot will auto-kick them.
                    </p>
                  </div>
                  <button className="w-full py-2 bg-yellow-600 text-black hover:bg-yellow-500 rounded-lg font-bold transition-colors">Sync with Stripe</button>
                </div>
              </div>
            )}

            {activeModal === 'mini-apps' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><AppWindow className="h-5 w-5 text-fuchsia-400" /> Telegram Mini Apps</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure your React application bridge.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Web App URL (Must be HTTPS)</label>
                    <input type="text" placeholder="https://swytch.com/telegram-app" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white" />
                  </div>
                  <div className="p-3 bg-black/40 border border-zinc-800 rounded-xl flex items-start gap-3">
                    <Code2 className="h-5 w-5 text-zinc-500 shrink-0" />
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Make sure to include `{"<script src=\"https://telegram.org/js/telegram-widget.js?22\" data-telegram-login=\"...\" />"}` in the `{"<head>"}` of your WordPress site.
                    </p>
                  </div>
                  <button className="w-full py-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-lg font-bold transition-colors">Deploy Bridge</button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

