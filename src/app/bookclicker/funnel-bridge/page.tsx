'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Loader2, Sparkles, PlusCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function FunnelBridgePage() {
  const [email, setEmail] = useState('');
  const [bookTitle, setBookTitle] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !bookTitle.trim()) return toast.error('Please enter both email and book title.');

    setIsSyncing(true);
    try {
      const res = await fetch('/api/bookclicker/funnel-bridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, bookTitle }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to sync to MailerLite.');
      toast.success(data.message);
      setEmail('');
      setBookTitle('');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/bookclicker" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-8 transition">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Command Center
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.15)]">
            <Mail className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">MailerLite Funnel Bridge</h1>
            <p className="text-zinc-400 text-sm">Manually ingest high-value ARCs into your MailerLite sequences.</p>
          </div>
        </div>

        <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6">
          <form onSubmit={handleSync} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Reader Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl p-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="reader@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-2">Book Trigger (Tag/Group)</label>
                <input
                  type="text"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-xl p-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="e.g. Shadow of the Gods ARC"
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-100 leading-relaxed">
                This will automatically add the reader to MailerLite, create a group for the book if it doesn't exist, and drop them into the specific funnel sequence.
              </p>
            </div>

            <button
              type="submit"
              disabled={isSyncing || !email.trim() || !bookTitle.trim()}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(52,211,153,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSyncing ? <Loader2 className="h-5 w-5 animate-spin" /> : <PlusCircle className="h-5 w-5" />}
              {isSyncing ? 'Syncing to MailerLite...' : 'Push to Funnel Bridge'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
