'use client';

import React, { useState } from 'react';
import { BookOpen, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BlurbOptimizerPage() {
  const [synopsis, setSynopsis] = useState('');
  const [genre, setGenre] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!synopsis) {
      setError('Please enter a book synopsis first.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/bookclicker/blurb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ synopsis, genre, targetAudience })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult(data.blurb);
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
      <Link href="/bookclicker" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-yellow-600/20 text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.2)]">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Llama 3 Blurb Optimizer</h1>
          <p className="text-sm text-zinc-400">Generate high-converting, HTML-formatted Amazon KDP book descriptions instantly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Book Synopsis or Rough Draft</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-yellow-500/50 transition-colors"
              placeholder="Enter the rough plot, key selling points, or raw manuscript summary..."
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Genre (Optional)</label>
              <input 
                type="text"
                className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-yellow-500/50 transition-colors"
                placeholder="e.g., Epic Fantasy, Sci-Fi..."
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Target Audience (Optional)</label>
              <input 
                type="text"
                className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-yellow-500/50 transition-colors"
                placeholder="e.g., YA, Fans of Brandon Sanderson..."
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <BookOpen className="h-5 w-5" />}
            {loading ? 'Llama 3 is Writing...' : 'Generate Amazon HTML Blurb'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated HTML Output</h2>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy HTML'}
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
                <Sparkles className="h-8 w-8 animate-spin text-yellow-500/50" />
                <p>Generating highly-converting copy...</p>
              </div>
            ) : result ? (
              <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-mono">
                {result}
              </pre>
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
