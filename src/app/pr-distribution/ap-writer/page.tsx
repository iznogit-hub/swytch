'use client';

import React, { useState } from 'react';
import { PenTool, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export default function APWriterPage() {
  const [companyName, setCompanyName] = useState('Shining Tarot');
  const [facts, setFacts] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!companyName || !facts) {
      setError('Please provide both Company Name and the raw facts.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/pr-distribution/ap-writer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyName, facts })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult(data.pressRelease);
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
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-4 md:p-8 w-full">
      <Link href="/pr-distribution" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to PR Engine
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-amber-600/20 text-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
          <PenTool className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Llama 3 AP Press Writer</h1>
          <p className="text-sm text-zinc-400">Transform raw facts into a journalist-ready AP Style press release instantly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Company Name</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Raw Facts & Update Details</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-amber-500/50 transition-colors"
              placeholder="e.g., We are launching a new Web3 Tarot reading app called 'TarotSphere' on October 1st. It uses AI to interpret digital spreads. We just raised $1M in seed funding..."
              value={facts}
              onChange={(e) => setFacts(e.target.value)}
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Send className="h-5 w-5" />}
            {loading ? 'Writing Press Release...' : 'Generate AP Style PR'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Press Release Draft</h2>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy PR'}
              </button>
            )}
          </div>

          {error && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start gap-3 text-red-400 mb-4">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex-1 bg-black/40 border border-zinc-800 rounded-xl p-6 overflow-y-auto min-h-[400px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-3">
                <Sparkles className="h-8 w-8 animate-spin text-amber-500/50" />
                <p>Structuring dateline, headline, and body formatting...</p>
              </div>
            ) : result ? (
              <div className="prose prose-invert prose-sm max-w-none text-zinc-300 font-serif">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 italic text-sm">
                Generated Press Release will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
