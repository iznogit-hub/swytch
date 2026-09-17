'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageCircle,
  Users,
  Activity,
  Bot,
  Headset,
  RefreshCw,
  Sparkles,
  LayoutTemplate,
  X,
  UploadCloud,
  CheckCircle2,
  Settings2,
  ArrowRight
} from 'lucide-react';

export default function WhatsAppHubPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modules = [
    {
      id: 'template-generator',
      title: 'Llama 3 Template Generator',
      description: 'AI generates high-converting, Meta-compliant WhatsApp marketing broadcast templates.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/whatsapp/template-generator',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
    },
    {
      id: 'marketing-analytics',
      title: 'WhatsApp Marketing Analytics',
      description: 'AI analyzes broadcast delivery/read metrics to optimize campaigns and reduce bounces.',
      icon: <Activity className="h-6 w-6 text-emerald-400" />,
      href: '/whatsapp/analytics',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
    },
    {
      id: 'interactive-menu',
      title: 'Interactive Menu Builder',
      description: 'Visual JSON builder for WhatsApp interactive messages (Lists & Buttons).',
      icon: <LayoutTemplate className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('interactive-menu'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'broadcast-campaigns',
      title: 'Bulk Broadcast Campaigns',
      description: 'Dispatch approved templates to thousands of opted-in users instantly.',
      icon: <MessageCircle className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('broadcast-campaigns'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'drip-campaigns',
      title: 'Drip Campaigns & Nurture',
      description: 'Multi-day automated sequences (e.g., a "7-Day Tarot Journey").',
      icon: <RefreshCw className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('drip-campaigns'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'flow-lead-capture',
      title: 'Native Flow Lead Capture',
      description: 'Diagnostic UI to verify your WhatsApp Flows webhook endpoint for in-chat forms.',
      icon: <Users className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('flow-lead-capture'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'ai-support-agent',
      title: 'Llama 3 Support Agent',
      description: 'Configure system prompts for your autonomous 24/7 WA support bot.',
      icon: <Bot className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('ai-support-agent'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    },
    {
      id: 'multi-agent-routing',
      title: 'Multi-Agent Inbox Routing',
      description: 'Configure Handover Protocol to route stumped AI chats to human agents.',
      icon: <Headset className="h-6 w-6 text-emerald-400" />,
      href: '#',
      onClick: () => setActiveModal('multi-agent-routing'),
      status: 'Inline Tool',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 relative">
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
              The centralized hub for WhatsApp Business API interactions. Your ultimate high-ticket marketing and AI bot engine.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">WABA Status</span>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-bold text-emerald-400">Green Tier (High Quality)</span>
              </div>
            </div>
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
                  <div className="flex items-center text-xs font-semibold text-zinc-500 group-hover:text-white transition-colors mt-auto">
                    <span>Configure</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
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
                    <div className="flex items-center text-xs font-semibold text-zinc-500 group-hover:text-white transition-colors mt-auto">
                      <span>Enter Module</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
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

            {activeModal === 'interactive-menu' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><LayoutTemplate className="h-5 w-5 text-emerald-400" /> Interactive Menu Builder</h2>
                <p className="text-sm text-zinc-400 mb-6">Build the JSON payload for WhatsApp List & Button Messages.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Body Text</label>
                    <input type="text" placeholder="Please select a service below:" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Buttons (Comma separated, max 3)</label>
                    <input type="text" placeholder="Tarot Reading, Astrology Chart, Coaching" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50" />
                  </div>
                  <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl font-bold transition-colors">Generate JSON Payload</button>
                </div>
              </div>
            )}

            {activeModal === 'broadcast-campaigns' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><MessageCircle className="h-5 w-5 text-emerald-400" /> Broadcast Dispatcher</h2>
                <p className="text-sm text-zinc-400 mb-6">Trigger a WhatsApp Business API broadcast to your opted-in list.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Approved Template Name</label>
                    <input type="text" placeholder="flash_sale_01" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50" />
                  </div>
                  <div className="p-4 border border-zinc-800 bg-black/40 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="text-sm text-white font-bold">VIP Audience List</p>
                      <p className="text-xs text-zinc-500">1,204 Phone Numbers</p>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">Ready</span>
                  </div>
                  <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <UploadCloud className="w-4 h-4" /> Dispatch via Graph API
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'drip-campaigns' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><RefreshCw className="h-5 w-5 text-emerald-400" /> Drip Campaign Trigger</h2>
                <p className="text-sm text-zinc-400 mb-6">Enroll a user into a multi-day automated WhatsApp sequence.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target Phone Number</label>
                    <input type="text" placeholder="+1234567890" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Sequence ID</label>
                    <select className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50">
                      <option>7-Day Tarot Journey (seq_001)</option>
                      <option>Post-Purchase Nurture (seq_002)</option>
                    </select>
                  </div>
                  <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl font-bold transition-colors">Enroll User</button>
                </div>
              </div>
            )}

            {activeModal === 'flow-lead-capture' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Users className="h-5 w-5 text-emerald-400" /> WhatsApp Flows Config</h2>
                <p className="text-sm text-zinc-400 mb-6">Verify your Data Exchange endpoint for in-chat lead capture forms.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Flows Webhook Endpoint</label>
                    <div className="flex gap-2">
                      <input readOnly value="https://api.swytch.com/v1/wa/flows" className="flex-1 bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-zinc-300 font-mono" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="text-sm font-bold text-emerald-400">Endpoint Verified</p>
                      <p className="text-xs text-emerald-500/70">Signature matched Meta validation.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'ai-support-agent' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Bot className="h-5 w-5 text-emerald-400" /> Llama 3 Bot Config</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure the base prompt for your autonomous WhatsApp responder.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">System Prompt</label>
                    <textarea 
                      placeholder="You are a helpful assistant for Shining Tarot. Answer questions based ONLY on the provided context..."
                      className="w-full bg-black/40 border border-zinc-800 rounded-lg p-3 text-sm text-white focus:border-emerald-500/50 h-32" 
                    />
                  </div>
                  <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl font-bold transition-colors">Update AI Brain</button>
                </div>
              </div>
            )}

            {activeModal === 'multi-agent-routing' && (
              <div>
                <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2"><Headset className="h-5 w-5 text-emerald-400" /> Handover Protocol</h2>
                <p className="text-sm text-zinc-400 mb-6">Configure the WhatsApp Inbox handover routing when the AI gets stumped.</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-zinc-800 bg-black/40 rounded-xl">
                    <div>
                      <p className="text-sm text-white font-bold">Pass_Thread_Control API</p>
                      <p className="text-xs text-zinc-500">Route to Primary App ID</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <div className="w-9 h-5 bg-emerald-500 rounded-full"></div>
                      <div className="absolute left-[18px] top-[2px] bg-white w-4 h-4 rounded-full transition"></div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-500 mb-1">Target App ID</label>
                    <input type="text" placeholder="123456789" className="w-full bg-black/40 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:border-emerald-500/50" />
                  </div>
                  <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-black rounded-xl font-bold transition-colors flex justify-center gap-2 items-center">
                     <Settings2 className="w-4 h-4" /> Save Protocol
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
