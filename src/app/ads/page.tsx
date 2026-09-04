'use client';

import React from 'react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { MarketingApiTierInspector } from '@/components/ads/MarketingApiTierInspector';

export default function AdsManagerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e12] text-white">
      <SWYTCHHeader />
      <main className="flex-1 pb-16">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          <MarketingApiTierInspector />
        </div>
      </main>
    </div>
  );
}
