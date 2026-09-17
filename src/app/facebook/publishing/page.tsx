'use client';

import React, { useState } from 'react';
import {
  AtSign,
  Users,
  Film,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { PageMentionComposer } from '@/components/publishing/PageMentionComposer';
import { GroupPostComposer } from '@/components/publishing/GroupPostComposer';
import { FacebookReelsStoriesComposer } from '@/components/publishing/FacebookReelsStoriesComposer';

type FBPublishingTab =
  | 'PAGE_MENTIONS'
  | 'GROUP_POSTS'
  | 'FB_REELS_STORIES';

export default function FacebookPublishingPage() {
  const [activeTab, setActiveTab] = useState<FBPublishingTab>('FB_REELS_STORIES');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            
            <button
              onClick={() => setActiveTab('FB_REELS_STORIES')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'FB_REELS_STORIES'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Feature 38: FB Reels & Stories
            </button>

            <button
              onClick={() => setActiveTab('PAGE_MENTIONS')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'PAGE_MENTIONS'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <AtSign className="w-3.5 h-3.5" />
              Feature 30: Page Mentions
            </button>

            <button
              onClick={() => setActiveTab('GROUP_POSTS')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'GROUP_POSTS'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Feature 35: Groups Posting
            </button>

          </div>

          {/* Active Tab View */}
          {activeTab === 'FB_REELS_STORIES' && <FacebookReelsStoriesComposer />}
          {activeTab === 'PAGE_MENTIONS' && <PageMentionComposer />}
          {activeTab === 'GROUP_POSTS' && <GroupPostComposer />}
        </div>
      </main>
    </div>
  );
}
