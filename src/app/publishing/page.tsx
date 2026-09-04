'use client';

import React, { useState } from 'react';
import {
  Send,
  Tag,
  Clock,
  Users,
  Building,
  Sparkles,
  Layers,
  AtSign,
  Film,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { PublisherScreen } from '@/components/swytch/publisher-screen';
import { ProductTagOverlay } from '@/components/publishing/ProductTagOverlay';
import { StoriesComposer } from '@/components/publishing/StoriesComposer';
import { CollabManager } from '@/components/publishing/CollabManager';
import { BrandedContentManager } from '@/components/publishing/BrandedContentManager';
import { PageMentionComposer } from '@/components/publishing/PageMentionComposer';
import { GroupPostComposer } from '@/components/publishing/GroupPostComposer';
import { FacebookReelsStoriesComposer } from '@/components/publishing/FacebookReelsStoriesComposer';

type PublishingTab =
  | 'COMPOSER'
  | 'PRODUCT_TAGS'
  | 'STORIES'
  | 'COLLAB'
  | 'BRANDED'
  | 'PAGE_MENTIONS'
  | 'GROUP_POSTS'
  | 'FB_REELS_STORIES';

export default function PublishingPage() {
  const [activeTab, setActiveTab] = useState<PublishingTab>('COMPOSER');

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          {/* Subheader Feature Tabs for Publishing */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] mb-6">
            <button
              onClick={() => setActiveTab('COMPOSER')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'COMPOSER'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              Reels Composer
            </button>

            <button
              onClick={() => setActiveTab('PRODUCT_TAGS')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'PRODUCT_TAGS'
                  ? 'bg-[#ff2d78] text-white shadow-md shadow-[#ff2d78]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              Feature 18: Product Tags
            </button>

            <button
              onClick={() => setActiveTab('STORIES')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'STORIES'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Feature 19: IG Stories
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

            <button
              onClick={() => setActiveTab('FB_REELS_STORIES')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'FB_REELS_STORIES'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Feature 38: FB Reels &amp; Stories
            </button>

            <button
              onClick={() => setActiveTab('COLLAB')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'COLLAB'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Feature 24: Collabs
            </button>

            <button
              onClick={() => setActiveTab('BRANDED')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'BRANDED'
                  ? 'bg-[#8b5cf6] text-white shadow-md shadow-[#8b5cf6]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              Feature 27: Branded
            </button>
          </div>

          {/* Active Tab View */}
          {activeTab === 'COMPOSER' && <PublisherScreen />}
          {activeTab === 'PRODUCT_TAGS' && <ProductTagOverlay />}
          {activeTab === 'STORIES' && <StoriesComposer />}
          {activeTab === 'PAGE_MENTIONS' && <PageMentionComposer />}
          {activeTab === 'GROUP_POSTS' && <GroupPostComposer />}
          {activeTab === 'FB_REELS_STORIES' && <FacebookReelsStoriesComposer />}
          {activeTab === 'COLLAB' && <CollabManager />}
          {activeTab === 'BRANDED' && <BrandedContentManager />}
        </div>
      </main>
    </div>
  );
}
