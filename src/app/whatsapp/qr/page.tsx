'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  QrCode,
  Plus,
  Copy,
  CheckCircle2,
  ExternalLink,
  ArrowLeft,
  ScanLine,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function WhatsAppQRStudioPage() {
  const [qrs, setQrs] = useState([
    { id: 'qr_1', title: 'Daily Free Tarot Card', prefilled: 'Hi Amber, please send my daily Tarot card!', scans: 412, url: 'https://wa.me/message/qr1' },
    { id: 'qr_2', title: 'Personalized Daily Panchang', prefilled: 'PANCHANG 2026', scans: 289, url: 'https://wa.me/message/qr2' },
  ]);

  const [title, setTitle] = useState('');
  const [prefilled, setPrefilled] = useState('');
  const [generating, setGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreateQR = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prefilled.trim()) return;

    setGenerating(true);
    const res = await metaGraph.generateWhatsAppQRCode(prefilled);
    setQrs([
      {
        id: res.qrId,
        title: title || 'Custom Campaign QR',
        prefilled: res.prefilledMessage,
        scans: 0,
        url: res.deepLinkUrl,
      },
      ...qrs,
    ]);

    setGenerating(false);
    setTitle('');
    setPrefilled('');
    alert('WhatsApp QR Code & Deep Link created successfully!');
  };

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/system"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <span className="text-xs font-mono text-zinc-500">Feature 45: QR Code Deep Links (message_qrdls)</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <QrCode className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">WhatsApp QR Studio & Deep-Link Generator</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Generate pre-filled wa.me QR codes for physical product packaging, YouTube descriptions, and reels.
              </p>
            </div>
          </div>
        </div>

        {/* Create QR Form */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Plus className="h-4 w-4 text-emerald-400" />
            Generate New WhatsApp Campaign QR
          </h2>

          <form onSubmit={handleCreateQR} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Campaign Title (e.g. YouTube Panchang Giveaway)"
              className="rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="text"
              required
              value={prefilled}
              onChange={(e) => setPrefilled(e.target.value)}
              placeholder="Pre-filled message (e.g. Send my free Panchang)"
              className="rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none"
            />
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={generating}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition"
              >
                {generating ? 'Generating QR...' : 'Generate WhatsApp QR Code'}
              </button>
            </div>
          </form>
        </div>

        {/* QR Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {qrs.map((qr) => (
            <div
              key={qr.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{qr.title}</span>
                  <span className="text-xs text-emerald-400 font-bold font-mono flex items-center gap-1">
                    <ScanLine className="h-3.5 w-3.5" /> {qr.scans} Scans
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-mono bg-zinc-900/80 p-2 rounded-lg border border-zinc-800">
                  "{qr.prefilled}"
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500 truncate max-w-[240px]">
                  {qr.url}
                </span>
                <button
                  onClick={() => handleCopy(qr.url, qr.id)}
                  className="px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-semibold text-zinc-300 hover:text-white transition flex items-center gap-1"
                >
                  {copiedId === qr.id ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === qr.id ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
