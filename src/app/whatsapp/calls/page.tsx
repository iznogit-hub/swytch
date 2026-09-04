'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, PhoneCall, ShoppingBag, ShieldCheck } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { CallingDashboard } from '@/components/whatsapp/CallingDashboard';
import { CommerceBuilder } from '@/components/whatsapp/CommerceBuilder';

export default function WhatsAppCallsAndCommercePage() {
  const [activeTab, setActiveTab] = React.useState<'CALLS' | 'COMMERCE'>('CALLS');

  return (
    <div className="min-h-screen bg-[#0e0e12] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/system"
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">
              Shining Tarot • App ID: 861417216100392
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
              OBA VERIFIED
            </span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] w-fit">
          <button
            onClick={() => setActiveTab('CALLS')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'CALLS'
                ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            Feature 41: WebRTC Calling &amp; CSW Reset
          </button>
          <button
            onClick={() => setActiveTab('COMMERCE')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'COMMERCE'
                ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Feature 44: WhatsApp Commerce &amp; UPI
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'CALLS' ? <CallingDashboard /> : <CommerceBuilder />}
      </main>
    </div>
  );
}
