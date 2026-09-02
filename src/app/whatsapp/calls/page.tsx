'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Clock,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  Sparkles,
  PhoneForwarded,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaGraph } from '@/lib/meta-graph';

export default function WhatsAppCallsPage() {
  const [callLogs, setCallLogs] = useState([
    { id: 'c_1', name: 'Rohan Sharma', phone: '+91 98765 43210', direction: 'INBOUND', duration: '3m 14s', cswReset: true, time: '12m ago', status: 'COMPLETED' },
    { id: 'c_2', name: 'Priya Mehra', phone: '+91 91234 56789', direction: 'OUTBOUND', duration: '5m 02s', cswReset: true, time: '1h ago', status: 'COMPLETED' },
    { id: 'c_3', name: 'Ananya Verma', phone: '+91 99887 76655', direction: 'INBOUND', duration: '1m 45s', cswReset: true, time: '3h ago', status: 'COMPLETED' },
  ]);

  const [testNumber, setTestNumber] = useState('+91 98765 43210');
  const [calling, setCalling] = useState(false);

  const handleTestCall = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalling(true);
    const res = await metaGraph.initiateWhatsAppCall(testNumber, 'OUTBOUND');
    setCallLogs([
      {
        id: res.callId,
        name: 'VIP Client (Live Test)',
        phone: testNumber,
        direction: 'OUTBOUND',
        duration: 'Live Connected',
        cswReset: true,
        time: 'Just now',
        status: 'COMPLETED',
      },
      ...callLogs,
    ]);
    setCalling(false);
    alert('Voice Call initiated via WhatsApp Calling API! CSW 24h Customer Service Window reset.');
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
          <span className="text-xs font-mono text-zinc-500">Feature 41: WhatsApp Calling API (GA July 2025)</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <PhoneCall className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">WhatsApp Voice Calling Hub & CSW Reset</h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Inbound/outbound WebRTC voice calling. Inbound calls automatically open a 24-hour Customer Service Window (CSW).
              </p>
            </div>
          </div>

          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" /> WebRTC Protocol Ready
          </span>
        </div>

        {/* Test Call Card */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <PhoneForwarded className="h-4 w-4 text-emerald-400" />
            Initiate Outbound VIP Call ("Talk to Bhaiya")
          </h2>

          <form onSubmit={handleTestCall} className="flex flex-wrap gap-3">
            <input
              type="text"
              required
              value={testNumber}
              onChange={(e) => setTestNumber(e.target.value)}
              placeholder="+91 Phone Number"
              className="flex-1 min-w-[240px] rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-xs text-zinc-100 focus:border-emerald-500 focus:outline-none font-mono"
            />
            <button
              type="submit"
              disabled={calling}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg transition"
            >
              {calling ? 'Connecting WebRTC...' : 'Start WhatsApp Voice Call'}
            </button>
          </form>
        </div>

        {/* Call Logs Table */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-900/50 text-[11px] text-zinc-400 uppercase tracking-wider font-mono">
                <tr>
                  <th className="py-3 px-4 font-semibold">Caller / Recipient</th>
                  <th className="py-3 px-4 font-semibold">Direction</th>
                  <th className="py-3 px-4 font-semibold">Duration</th>
                  <th className="py-3 px-4 font-semibold">CSW 24h Window</th>
                  <th className="py-3 px-4 font-semibold">Time</th>
                  <th className="py-3 px-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {callLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-zinc-900/40 transition">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <p>{log.name}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">{log.phone}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      {log.direction === 'INBOUND' ? (
                        <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                          <PhoneIncoming className="h-3.5 w-3.5" /> Inbound
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-blue-400 font-semibold text-[11px]">
                          <PhoneOutgoing className="h-3.5 w-3.5" /> Outbound
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-zinc-300">{log.duration}</td>
                    <td className="py-3.5 px-4">
                      <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                        24h CSW Active
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-500 font-mono text-[11px]">{log.time}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                        <CheckCircle2 className="h-3 w-3" /> {log.status}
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
