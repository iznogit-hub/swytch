'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageSquareHeart, Loader2, Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { toast } from 'sonner';

export default function SentimentMatrixPage() {
  const [reviews, setReviews] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{ overallSentiment: string, score: number, themes: string[], positiveTropes: string[], negativeIssues: string[] } | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviews.trim()) return toast.error('Please paste at least one review.');

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/bookclicker/sentiment-matrix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviews }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to analyze reviews.');
      setResult(data);
      toast.success('Review Analysis Complete!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/bookclicker" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-8 transition">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Command Center
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.15)]">
            <MessageSquareHeart className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Review Sentiment Matrix</h1>
            <p className="text-zinc-400 text-sm">Llama 3 instantly categorizes reader sentiment and extracts key tropes.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6">
              <form onSubmit={handleAnalyze} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Raw Amazon Reviews</label>
                  <textarea
                    rows={12}
                    className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="Paste multiple Amazon reviews here. Separating them by new lines helps."
                    value={reviews}
                    onChange={(e) => setReviews(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAnalyzing || !reviews.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(52,211,153,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  {isAnalyzing ? 'Analyzing Reader Sentiment...' : 'Analyze Sentiment'}
                </button>
              </form>
            </div>
          </div>

          <div>
            {result ? (
              <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6 space-y-6 animate-in slide-in-from-right-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div>
                    <h3 className="text-sm text-zinc-500 uppercase tracking-wider font-bold mb-1">Overall Sentiment</h3>
                    <div className="flex items-center gap-2">
                      {result.score >= 70 && <TrendingUp className="h-6 w-6 text-emerald-400" />}
                      {result.score < 70 && result.score > 40 && <Minus className="h-6 w-6 text-yellow-400" />}
                      {result.score <= 40 && <TrendingDown className="h-6 w-6 text-red-400" />}
                      <span className="text-2xl font-bold text-white">{result.overallSentiment}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <h3 className="text-sm text-zinc-500 uppercase tracking-wider font-bold mb-1">Score</h3>
                    <span className="text-3xl font-extrabold text-emerald-400">{result.score}/100</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-zinc-300 mb-3">Core Themes & Tropes Detected</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.themes.map((t, i) => (
                      <span key={i} className="bg-zinc-800 text-zinc-300 px-3 py-1 text-sm rounded-full">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" /> What Readers Loved
                    </h4>
                    <ul className="space-y-2">
                      {result.positiveTropes.map((p, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <span className="text-emerald-500 mt-1">•</span> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2">
                      <TrendingDown className="h-4 w-4" /> Common Complaints
                    </h4>
                    <ul className="space-y-2">
                      {result.negativeIssues.map((n, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <span className="text-red-500 mt-1">•</span> {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-[#111115]/50">
                <MessageSquareHeart className="h-12 w-12 text-zinc-700 mb-4" />
                <p>Paste multiple reviews to see a unified matrix of reader sentiment, popular tropes, and critical feedback.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
