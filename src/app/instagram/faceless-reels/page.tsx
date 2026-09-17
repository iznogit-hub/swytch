'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Video, Loader2, Sparkles, AlertCircle, Play, FileText, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

export default function FacelessReelStudioPage() {
  const [niche, setNiche] = useState('');
  const [topic, setTopic] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ script: string; videoPrompt: string; videoUrl: string | null; audioBase64: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche.trim() || !topic.trim()) return toast.error('Please enter both niche and topic.');

    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/instagram/faceless-reels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, topic }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to generate Reel.');
      
      setResult(data);
      toast.success('Faceless Reel Assets Generated!');
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-pink-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <Link href="/instagram" className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-8 transition">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Command Center
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 text-pink-400 border border-pink-500/20 shadow-[0_0_20px_rgba(236,72,153,0.15)]">
            <Smartphone className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Faceless Reel Studio</h1>
            <p className="text-zinc-400 text-sm">Automate viral short-form content using Grok Video and TTS voiceovers.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6 shadow-xl">
              <form onSubmit={handleGenerate} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Account Niche / Brand Vibe</label>
                  <input
                    className="w-full bg-black/50 border border-zinc-800 rounded-xl p-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-pink-500/50 transition-colors"
                    placeholder="e.g. Luxury Motivation, Tarot Readings..."
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Video Topic / Hook Idea</label>
                  <textarea
                    rows={5}
                    className="w-full bg-black/50 border border-zinc-800 rounded-xl p-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-pink-500/50 transition-colors"
                    placeholder="e.g. 3 signs the universe is testing your patience right now..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>
                
                <div className="bg-pink-900/10 border border-pink-500/20 rounded-xl p-4 text-xs text-pink-400/80 flex items-start gap-2">
                  <Video className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Grok-Imagine-Video generation requires heavy rendering. This process can take a few minutes to complete.</p>
                </div>

                <button
                  type="submit"
                  disabled={loading || !niche.trim() || !topic.trim()}
                  className="w-full py-4 bg-gradient-to-r from-pink-600 to-orange-500 hover:from-pink-500 hover:to-orange-400 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  {loading ? 'Synthesizing Reel...' : 'Generate Reel Assets'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            {error && (
              <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start gap-3 text-red-400 mb-6">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            <div className="flex-1 bg-[#111115] border border-zinc-800 rounded-2xl p-6 flex flex-col shadow-xl">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4 min-h-[400px]">
                  <div className="relative">
                    <Smartphone className="h-12 w-12 text-pink-500/30 animate-pulse" />
                    <Sparkles className="h-6 w-6 text-pink-400 absolute -top-2 -right-2 animate-spin" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-zinc-300">Generating Viral Assets</p>
                    <p className="text-sm">Writing hook, generating TTS, and rendering video background...</p>
                  </div>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Vertical Video Layout Simulation */}
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/2 flex flex-col items-center">
                      <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2 mb-3 w-full">
                        <Video className="w-4 h-4 text-pink-400" /> Rendered Background
                      </h3>
                      {result.videoUrl ? (
                        <div className="w-[250px] aspect-[9/16] bg-black rounded-2xl border border-zinc-800/50 overflow-hidden relative shadow-2xl group">
                          <video src={result.videoUrl} controls className="w-full h-full object-cover" autoPlay loop muted playsInline />
                          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded-full text-[10px] text-zinc-300 border border-zinc-800 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Sparkles className="w-3 h-3 text-pink-400" /> xAI Video
                          </div>
                        </div>
                      ) : (
                        <div className="w-[250px] aspect-[9/16] p-4 bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-800 text-sm text-zinc-500 italic flex items-center justify-center text-center">Video generation failed.</div>
                      )}
                    </div>

                    <div className="md:w-1/2 flex flex-col gap-6">
                      {/* Audio Player */}
                      <div>
                        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2 mb-3">
                          <Play className="w-4 h-4 text-pink-400" /> Voiceover (TTS)
                        </h3>
                        {result.audioBase64 ? (
                          <div className="bg-black/50 border border-zinc-800 p-4 rounded-xl">
                            <audio controls className="w-full custom-audio-player h-10">
                              <source src={result.audioBase64} type="audio/mp3" />
                              Your browser does not support the audio element.
                            </audio>
                          </div>
                        ) : (
                          <div className="p-4 bg-zinc-900/50 rounded-xl text-sm text-zinc-500 italic">Audio generation failed.</div>
                        )}
                      </div>

                      {/* Script Box */}
                      <div className="bg-black/40 border border-zinc-800 rounded-xl p-4 flex-1">
                        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <FileText className="w-3 h-3 text-pink-400/50" /> Voiceover Script
                        </h4>
                        <p className="text-sm text-zinc-300 italic leading-relaxed">{result.script}</p>
                      </div>
                      
                      <div className="bg-black/40 border border-zinc-800 rounded-xl p-4">
                        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-pink-400/50" /> Video Prompt Used
                        </h4>
                        <p className="text-xs font-mono text-zinc-500">{result.videoPrompt}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-black/20 rounded-xl border border-dashed border-zinc-800">
                  <Smartphone className="h-12 w-12 text-zinc-800 mb-4" />
                  <p>Ready to generate viral Faceless Reels using xAI.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
