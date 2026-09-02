'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  CreditCard,
  FileText,
  CheckCircle2,
  Send,
  ExternalLink,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function WhatsAppShopPage() {
  const [products, setProducts] = useState([
    {
      id: 'prod_panchang_pdf_04',
      name: 'Personalized Daily Panchang PDF (2026 Edition)',
      price: '₹51',
      description: 'Custom Nakshatra, Tithi, Rahu Kaal & Auspicious Muhurat calculated for your exact birth coordinates.',
      isDigital: true,
      instantDelivery: 'Instant WhatsApp PDF Document',
    },
    {
      id: 'prod_tarot_deck_01',
      name: '78-Card Luxury Gold-Foil Tarot Deck',
      price: '₹1,499',
      description: 'Original Rider-Waite artwork with matte velvet touch finish and gold-embossed edges.',
      isDigital: false,
      instantDelivery: 'Physical Delivery across India',
    },
    {
      id: 'prod_vedic_chart_02',
      name: '45-Page Comprehensive Kundli & Remedy Dossier',
      price: '₹999',
      description: 'Deep planetary transit analysis and gemstone recommendations prepared by Vedic astrologers.',
      isDigital: true,
      instantDelivery: 'Instant WhatsApp PDF Document',
    },
  ]);

  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [purchasedOrder, setPurchasedOrder] = useState<any | null>(null);

  const handleBuyWithUPI = async (product: any) => {
    setBuyingId(product.id);
    setPurchasedOrder(null);

    const res = await metaGraph.processWhatsAppUPIOrder({
      customerPhone: '+91 98765 43210',
      productId: product.id,
      amount: parseInt(product.price.replace(/[^\d]/g, '')),
    });

    setTimeout(() => {
      setPurchasedOrder(res);
      setBuyingId(null);
    }, 800);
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
          <div className="flex items-center gap-2">
            <Link
              href="/whatsapp/commerce"
              className="text-xs text-violet-400 hover:text-violet-300 font-semibold"
            >
              View Commerce Orders Log →
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">WhatsApp Commerce & India UPI Checkout (Feature 44)</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Native interactive Product List (SPM/MPM). Users click Buy &rarr; Pay via UPI &rarr; Instant PDF auto-delivery.
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> India UPI Payments Live
          </span>
        </div>

        {/* Success Banner */}
        {purchasedOrder && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 space-y-3 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="h-5 w-5" />
              <span>UPI Payment Verified! Order ID: {purchasedOrder.orderId}</span>
            </div>
            <p className="text-xs text-zinc-300">
              WhatsApp Order webhook triggered. <strong>{purchasedOrder.documentDelivered}</strong> automatically delivered as an encrypted PDF document message to +91 98765 43210 within 0.8s.
            </p>
          </div>
        )}

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                    UPI Instant Buy
                  </span>
                  <span className="text-base font-bold text-white font-mono">{p.price}</span>
                </div>

                <h2 className="text-sm font-bold text-white leading-snug">{p.name}</h2>
                <p className="text-xs text-zinc-400 leading-relaxed">{p.description}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-zinc-800">
                <span className="text-[11px] text-zinc-500 flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-violet-400" />
                  {p.instantDelivery}
                </span>

                <button
                  onClick={() => handleBuyWithUPI(p)}
                  disabled={buyingId === p.id}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] transition flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  {buyingId === p.id ? 'Processing UPI Payment...' : `Buy for ${p.price} via UPI`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
