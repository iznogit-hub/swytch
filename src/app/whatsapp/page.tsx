'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  ShoppingBag,
  QrCode,
  Layers,
  Sparkles,
  ArrowLeft,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { CallingDashboard } from '@/components/whatsapp/CallingDashboard';
import { CommerceBuilder } from '@/components/whatsapp/CommerceBuilder';
import { QRStudio } from '@/components/whatsapp/QRStudio';
import { FlowsBuilder } from '@/components/whatsapp/FlowsBuilder';

type ActiveTab = 'CALLS' | 'COMMERCE' | 'QR' | 'FLOWS';

export default function WhatsAppHubPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('CALLS');

  return (
    <div className="min-h-screen bg-[#0e0e12] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/system"
              className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="h-4 w-4" /> System Health
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-xs font-semibold text-white">WhatsApp Revenue Machine (Batch 3)</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              WABA +91 93688 12047 (Sandbox Ready)
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30 text-xs font-mono font-medium">
              Graph API v23.0
            </div>
          </div>
        </div>

        {/* Feature Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35]">
          <button
            onClick={() => setActiveTab('CALLS')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'CALLS'
                ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                : 'text-slate-400 hover:text-white hover:bg-[#252530]'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            Feature 41: Calling &amp; CSW Reset
          </button>

          <button
            onClick={() => setActiveTab('COMMERCE')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'COMMERCE'
                ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                : 'text-slate-400 hover:text-white hover:bg-[#252530]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Feature 44: Commerce &amp; UPI
          </button>

          <button
            onClick={() => setActiveTab('QR')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'QR'
                ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                : 'text-slate-400 hover:text-white hover:bg-[#252530]'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Feature 45: QR Studio (wa.me)
          </button>

          <button
            onClick={() => setActiveTab('FLOWS')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'FLOWS'
                ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                : 'text-slate-400 hover:text-white hover:bg-[#252530]'
            }`}
          >
            <Layers className="w-4 h-4" />
            Feature 46: Flows API (Nakshatra)
          </button>
        </div>

        {/* Tab View */}
        {activeTab === 'CALLS' && <CallingDashboard />}
        {activeTab === 'COMMERCE' && <CommerceBuilder />}
        {activeTab === 'QR' && <QRStudio />}
        {activeTab === 'FLOWS' && <FlowsBuilder />}
      </main>
    </div>
  );
}
