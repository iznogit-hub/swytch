'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';

export default function WhatsAppCommercePage() {
  const [orders, setOrders] = useState([
    { id: 'ord_1', orderId: 'UPI_ORD_99182', customer: 'Rohan Sharma', item: 'Personalized Panchang PDF', amount: '₹51', status: 'PAID & DELIVERED', time: '14m ago' },
    { id: 'ord_2', orderId: 'UPI_ORD_99183', customer: 'Ananya Verma', item: '78-Card Luxury Tarot Deck', amount: '₹1,499', status: 'PAID (Shipment Queued)', time: '42m ago' },
    { id: 'ord_3', orderId: 'UPI_ORD_99184', customer: 'Vikram Singh', item: '45-Page Kundli & Remedy Dossier', amount: '₹999', status: 'PAID & DELIVERED', time: '2h ago' },
  ]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/whatsapp/shop"
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to WhatsApp Shop
          </Link>
          <span className="text-xs font-mono text-zinc-500">Feature 44: WhatsApp Commerce Orders</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">WhatsApp India UPI Orders & Document Auto-Fulfillment</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Real-time tracking of single/multi-product messages (SPM/MPM) with automatic PDF delivery.
              </p>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-900/50 text-[11px] text-zinc-400 uppercase tracking-wider font-mono">
                <tr>
                  <th className="py-3 px-4 font-semibold">Order ID</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Item Purchased</th>
                  <th className="py-3 px-4 font-semibold">Amount</th>
                  <th className="py-3 px-4 font-semibold">Time</th>
                  <th className="py-3 px-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-zinc-900/40 transition">
                    <td className="py-3.5 px-4 font-mono text-violet-400 font-bold">{ord.orderId}</td>
                    <td className="py-3.5 px-4 font-semibold text-white">{ord.customer}</td>
                    <td className="py-3.5 px-4 text-zinc-300">{ord.item}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">{ord.amount}</td>
                    <td className="py-3.5 px-4 text-zinc-500 font-mono text-[11px]">{ord.time}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                        <CheckCircle2 className="h-3 w-3" /> {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
