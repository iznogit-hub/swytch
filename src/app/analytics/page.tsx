'use client';

import React, { useState } from 'react';
import {
  BarChart3,
  Search,
  Music,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { AnalyticsScreen } from '@/components/swytch/analytics-screen';
import { HashtagHistoryCache } from '@/components/analytics/HashtagHistoryCache';
import { ReelsAudioAnalytics } from '@/components/analytics/ReelsAudioAnalytics';

type AnalyticsTab = 'MATRIX' | 'HASHTAGS' | 'REELS_AUDIO';

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('MATRIX');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            <button
              onClick={() => setActiveTab('MATRIX')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'MATRIX'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Algo-Matrix &amp; Predictions
            </button>

            <button
              onClick={() => setActiveTab('HASHTAGS')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'HASHTAGS'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              Feature 25: Hashtag Cache (30/7d)
            </button>

            <button
              onClick={() => setActiveTab('REELS_AUDIO')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'REELS_AUDIO'
                  ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              Feature 28: Reels Audio &amp; Remixes
            </button>
          </div>

          {/* Active Tab View */}
          {activeTab === 'MATRIX' && <AnalyticsScreen />}
          {activeTab === 'HASHTAGS' && <HashtagHistoryCache />}
          {activeTab === 'REELS_AUDIO' && <ReelsAudioAnalytics />}
        </div>
      </main>
    </div>
  );
}
