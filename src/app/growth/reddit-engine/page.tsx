'use client';

import React, { useState } from 'react';
import { TrendingUp, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export default function RedditEnginePage() {
  const [subreddit, setSubreddit] = useState('');
  const [topic, setTopic] = useState('');
  const [product, setProduct] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!subreddit || !topic || !product) {
      setError('Please fill in all fields to generate authentic replies.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/growth/reddit-engine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subreddit, topic, product })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult(data.replies);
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
      <Link href="/growth" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Growth Hub
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-rose-600/20 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
          <TrendingUp className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Reddit Trending Engine</h1>
          <p className="text-sm text-zinc-400">Generate highly authentic, non-spam replies to plug products subtly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Target Subreddit</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-rose-500/50 transition-colors"
              placeholder="e.g. r/SaaS, r/Entrepreneur"
              value={subreddit}
              onChange={(e) => setSubreddit(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Discussion Topic (What is the post about?)</label>
            <textarea 
              className="w-full h-32 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-rose-500/50 transition-colors"
              placeholder="e.g. A user is asking how to reduce churn for their new B2B app."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Product to Subtlely Plug</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-rose-500/50 transition-colors"
              placeholder="e.g. Swytch Analytics Engine"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Send className="h-5 w-5" />}
            {loading ? 'Crafting Authentic Replies...' : 'Generate Replies'}
          </button>
        </div>

        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated Replies</h2>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-rose-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy All'}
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
                <Sparkles className="h-8 w-8 animate-spin text-rose-500/50" />
                <p>Ensuring non-promotional tone...</p>
              </div>
            ) : result ? (
              <div className="prose prose-invert prose-sm max-w-none text-zinc-300">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 italic text-sm">
                Authentic Reddit replies will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
