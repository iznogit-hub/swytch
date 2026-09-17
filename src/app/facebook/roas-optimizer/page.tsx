'use client';

import React, { useState } from 'react';
import { Megaphone, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, BarChart2 } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export default function ROASOptimizerPage() {
  const [campaignData, setCampaignData] = useState('');
  const [goal, setGoal] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!campaignData) {
      setError('Please paste raw campaign metrics first.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/facebook/ads-optimizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignData, goal })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult(data.analysis);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-4 md:p-8">
      <Link href="/facebook" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-orange-600/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
          <Megaphone className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Meta Ads ROAS Optimizer</h1>
          <p className="text-sm text-zinc-400">Llama 3 powered media buyer. Paste ad metrics to get scale/kill recommendations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Raw Campaign Metrics (CSV or Text)</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors font-mono text-xs"
              placeholder="Adset 1: Spend $50, ROAS 1.2, CPC $1.5&#10;Adset 2: Spend $120, ROAS 3.4, CPC $0.8&#10;Adset 3: Spend $15, ROAS 0, CPC $2.1"
              value={campaignData}
              onChange={(e) => setCampaignData(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Primary Goal (Optional)</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors"
              placeholder="e.g. Maximize ROAS, Reduce CPL under $2..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <BarChart2 className="h-5 w-5" />}
            {loading ? 'Analyzing Data...' : 'Generate Optimization Report'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">AI Media Buyer Report</h2>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Report'}
              </button>
            )}
          </div>

          {error && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start gap-3 text-red-400 mb-4">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex-1 bg-black/40 border border-zinc-800 rounded-xl p-4 overflow-y-auto min-h-[300px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-3">
                <Sparkles className="h-8 w-8 animate-spin text-orange-500/50" />
                <p>Analyzing ad sets and calculating ROAS vectors...</p>
              </div>
            ) : result ? (
              <div className="prose prose-invert prose-sm max-w-none text-zinc-300">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 italic text-sm">
                Output will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
