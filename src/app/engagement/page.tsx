'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Sparkles,
  Lock,
  Layers,
  Inbox,
  UserCheck,
  User,
  Facebook,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { EngagementScreen } from '@/components/swytch/engagement-screen';
import { IceBreakersEditor } from '@/components/engagement/IceBreakersEditor';
import { PrivateRepliesV2 } from '@/components/engagement/PrivateRepliesV2';
import { HumanAgentTagToggle } from '@/components/engagement/HumanAgentTagToggle';
import { BusinessAssetProfileEnricher } from '@/components/engagement/BusinessAssetProfileEnricher';
import { FacebookPrivateReplies } from '@/components/engagement/FacebookPrivateReplies';

type EngagementTab =
  | 'INBOX'
  | 'ICE_BREAKERS'
  | 'PRIVATE_REPLIES'
  | 'HUMAN_AGENT'
  | 'BUSINESS_ASSET'
  | 'FB_PRIVATE_REPLIES';

export default function EngagementPage() {
  const [activeTab, setActiveTab] = useState<EngagementTab>('INBOX');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            <button
              onClick={() => setActiveTab('INBOX')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'INBOX'
                  ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              Unified Inbox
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
              onClick={() => setActiveTab('ICE_BREAKERS')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'ICE_BREAKERS'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Feature 22: IG Ice Breakers
            </button>

            <button
              onClick={() => setActiveTab('PRIVATE_REPLIES')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'PRIVATE_REPLIES'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Feature 23: IG Private Replies
            </button>
          </div>

          {/* Active Tab View */}
          {activeTab === 'INBOX' && <EngagementScreen />}
          {activeTab === 'HUMAN_AGENT' && <HumanAgentTagToggle />}
          {activeTab === 'BUSINESS_ASSET' && <BusinessAssetProfileEnricher />}
          {activeTab === 'FB_PRIVATE_REPLIES' && <FacebookPrivateReplies />}
          {activeTab === 'ICE_BREAKERS' && <IceBreakersEditor />}
          {activeTab === 'PRIVATE_REPLIES' && <PrivateRepliesV2 />}
        </div>
      </main>
    </div>
  );
}
