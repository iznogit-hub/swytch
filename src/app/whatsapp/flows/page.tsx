'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Layers,
  Plus,
  CheckCircle2,
  ArrowLeft,
  FormInput,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Send,
  Bot,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { metaAI, PanchangReadingResult } from '@/lib/meta-ai';

export default function WhatsAppFlowsPage() {
  const [flows, setFlows] = useState([
    {
      id: 'flow_kundli_01',
      name: 'Vedic Kundli & Nakshatra Native Form',
      fields: ['Birth Date (Date Picker)', 'Exact Birth Time (Time Picker)', 'City / Coordinates (Dropdown)'],
      submissions: 520,
      status: 'PUBLISHED',
    },
  ]);

  // Simulated Flow in-app tester
  const [testDate, setTestDate] = useState('1998-05-14');
  const [testTime, setTestTime] = useState('14:30');
  const [testPlace, setTestPlace] = useState('New Delhi, India');
  const [readingResult, setReadingResult] = useState<PanchangReadingResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleTestSubmitFlow = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const rawSubmission = `Date: ${testDate}, Time: ${testTime}, Place: ${testPlace}`;
    const extracted = await metaAI.extractBirthDetails(rawSubmission);
    const reading = await metaAI.generatePanchangReading('Ashwini', extracted.language);

    setReadingResult(reading);
    setSubmitting(false);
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
          <span className="text-xs font-mono text-zinc-500">Feature 46 & 60-61: WhatsApp Flows & Meta AI</span>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white">WhatsApp Flows & Meta AI Birth Extractor</h1>
                <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[10px] font-bold flex items-center gap-1">
                  <Bot className="h-3 w-3" /> Llama 3 Connected
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Collect structured birth data (DOB, Time, City) inside WhatsApp $\to$ Meta AI parses Hinglish $\to$ Generates personalized Panchang reading.
              </p>
            </div>
          </div>
        </div>

        {/* Flow Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Active Flows List (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Published WhatsApp Flows</h2>
            {flows.map((f) => (
              <div key={f.id} className="p-5 rounded-2xl border border-zinc-800 bg-[#111115] space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{f.name}</span>
                  <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                    {f.status}
                  </span>
                </div>
                <div className="space-y-1 text-xs text-zinc-400">
                  {f.fields.map((fld, idx) => (
                    <p key={idx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {fld}
                    </p>
                  ))}
                </div>
                <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-500">
                  {f.submissions} verified submissions processed
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Simulator (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FormInput className="h-4 w-4 text-emerald-400" />
                Live In-Chat Flow & AI Reading Simulator
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono">Flow ID: flow_kundli_01</span>
            </div>

            <form onSubmit={handleTestSubmitFlow} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-zinc-300 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-violet-400" /> Birth Date (Native Date Picker)
                </label>
                <input
                  type="date"
                  value={testDate}
                  onChange={(e) => setTestDate(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-zinc-300 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-violet-400" /> Exact Time of Birth
                </label>
                <input
                  type="time"
                  value={testTime}
                  onChange={(e) => setTestTime(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-zinc-300 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-violet-400" /> Birth City / Location (or Hinglish)
                </label>
                <input
                  type="text"
                  value={testPlace}
                  onChange={(e) => setTestPlace(e.target.value)}
                  placeholder="e.g. New Delhi or Mumbai subah 5am"
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2"
              >
                <Send className="h-3.5 w-3.5" />
                {submitting ? 'Meta AI Parsing & Reading...' : 'Submit Flow & Trigger Meta AI Reading'}
              </button>
            </form>

            {readingResult && (
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-400">🔮 Meta AI Panchang Reading Generated:</span>
                  <span className="text-[10px] text-zinc-400 font-mono">Delivered inside WhatsApp</span>
                </div>
                <div className="space-y-1 text-zinc-200">
                  <p><strong>Nakshatra:</strong> {readingResult.nakshatra}</p>
                  <p><strong>Rulership:</strong> {readingResult.rulingPlanet}</p>
                  <p><strong>Auspicious Time:</strong> {readingResult.auspiciousTime}</p>
                  <p className="text-zinc-300 text-[11px] pt-1 leading-relaxed border-t border-emerald-500/20">{readingResult.guidanceText}</p>
                  <p className="text-[10px] text-zinc-400 font-mono pt-1">---\nAI-generated, reply HUMAN for human. Reply STOP to stop.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
