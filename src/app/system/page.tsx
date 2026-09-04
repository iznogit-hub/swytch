'use client';

import React, { useState } from 'react';
import {
  Activity,
  Key,
  ShieldCheck,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { SystemHealthScreen } from '@/components/swytch/system-health-screen';
import { BusinessLoginFlow } from '@/components/system/BusinessLoginFlow';

type SystemTab = 'HEALTH' | 'BUSINESS_LOGIN';

export default function SystemHealthPage() {
  const [activeTab, setActiveTab] = useState<SystemTab>('HEALTH');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-slate-100">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            <button
              onClick={() => setActiveTab('HEALTH')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'HEALTH'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              System Health &amp; Token Vault
            </button>

            <button
              onClick={() => setActiveTab('BUSINESS_LOGIN')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'BUSINESS_LOGIN'
                  ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Feature 26: Business Login (Fallback Auth)
            </button>
          </div>

          {/* Active Tab View */}
          {activeTab === 'HEALTH' && <SystemHealthScreen />}
          {activeTab === 'BUSINESS_LOGIN' && <BusinessLoginFlow />}
        </div>
      </main>
    </div>
  );
}
