'use client';

import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function GroupDominationPage() {
  const [basePost, setBasePost] = useState('');
  const [variantCount, setVariantCount] = useState('5');
  
  const [loading, setLoading] = useState(false);
  const [variants, setVariants] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!basePost) {
      setError('Please enter a base post first.');
      return;
    }
    setLoading(true);
    setError(null);
    setVariants([]);
    
    try {
      const res = await fetch('/api/facebook/group-spinner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ basePost, variantCount })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setVariants(data.variants || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-4 md:p-8">
      <Link href="/facebook" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Group Domination Auto-Poster</h1>
          <p className="text-sm text-zinc-400">Spin a single post into multiple organic variations to bypass FB spam filters.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Base Post Content</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-purple-500/50 transition-colors"
              placeholder="e.g. Just launched my new Tarot Deck! Get 20% off using code MAGIC20 at link..."
              value={basePost}
              onChange={(e) => setBasePost(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Number of Variants</label>
            <select 
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-purple-500/50 transition-colors"
              value={variantCount}
              onChange={(e) => setVariantCount(e.target.value)}
            >
              <option value="3">3 Variants</option>
              <option value="5">5 Variants</option>
              <option value="10">10 Variants</option>
            </select>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Send className="h-5 w-5" />}
            {loading ? 'Llama 3 is Spinning...' : 'Generate Variations'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated Organic Variants</h2>
          </div>

          {error && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start gap-3 text-red-400 mb-4">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex-1 overflow-y-auto space-y-4 min-h-[300px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-3 mt-12">
                <Sparkles className="h-8 w-8 animate-spin text-purple-500/50" />
                <p>Rewriting content to bypass spam filters...</p>
              </div>
            ) : variants.length > 0 ? (
              variants.map((msg, idx) => (
                <div key={idx} className="bg-black/40 border border-zinc-800 rounded-xl p-4 relative group">
                  <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans mb-4 pr-12">
                    {msg}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(msg, idx)}
                    className="absolute top-3 right-3 flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    {copiedIndex === idx ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              ))
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 italic text-sm mt-12">
                Output will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
