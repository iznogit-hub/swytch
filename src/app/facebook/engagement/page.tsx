'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  User,
  Facebook,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { HumanAgentTagToggle } from '@/components/engagement/HumanAgentTagToggle';
import { BusinessAssetProfileEnricher } from '@/components/engagement/BusinessAssetProfileEnricher';
import { FacebookPrivateReplies } from '@/components/engagement/FacebookPrivateReplies';

type FBEngagementTab =
  | 'FB_PRIVATE_REPLIES'
  | 'HUMAN_AGENT'
  | 'BUSINESS_ASSET';

export default function FacebookEngagementPage() {
  const [activeTab, setActiveTab] = useState<FBEngagementTab>('FB_PRIVATE_REPLIES');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            
            <button
              onClick={() => setActiveTab('FB_PRIVATE_REPLIES')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'FB_PRIVATE_REPLIES'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Facebook className="w-3.5 h-3.5" />
              Feature 37: FB Private Replies
            </button>

            <button
              onClick={() => setActiveTab('HUMAN_AGENT')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'HUMAN_AGENT'
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Feature 33: Human Agent (7-Day)
            </button>

            <button
              onClick={() => setActiveTab('BUSINESS_ASSET')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'BUSINESS_ASSET'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              Feature 34: Business Asset Profiles
            </button>

          </div>

          {/* Active Tab View */}
          {activeTab === 'FB_PRIVATE_REPLIES' && <FacebookPrivateReplies />}
          {activeTab === 'HUMAN_AGENT' && <HumanAgentTagToggle />}
          {activeTab === 'BUSINESS_ASSET' && <BusinessAssetProfileEnricher />}
        </div>
      </main>
    </div>
  );
}
