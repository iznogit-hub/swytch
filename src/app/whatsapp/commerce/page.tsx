'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { CommerceBuilder } from '@/components/whatsapp/CommerceBuilder';

export default function WhatsAppCommercePage() {
  return (
    <div className="min-h-screen bg-[#0e0e12] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/system"
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <span className="text-xs font-mono text-slate-400">
            Feature 44: WhatsApp Commerce, Orders &amp; India UPI Payments
          </span>
        </div>

        <CommerceBuilder />
      </main>
    </div>
  );
}
