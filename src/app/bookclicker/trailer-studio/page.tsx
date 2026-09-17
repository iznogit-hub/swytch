'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Video, Loader2, Sparkles, AlertCircle, Play, FileText, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function BookTrailerStudioPage() {
  const [title, setTitle] = useState('');
  const [synopsis, setSynopsis] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ script: string; videoPrompt: string; videoUrl: string | null; audioBase64: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !synopsis.trim()) return toast.error('Please enter both title and synopsis.');

    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/bookclicker/trailer-studio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, synopsis }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to generate Trailer.');
      
      setResult(data);
      toast.success('Cinematic Trailer Assets Generated!');
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <Link href="/bookclicker" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-8 transition">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Command Center
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
            <Video className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Book Trailer Studio</h1>
            <p className="text-zinc-400 text-sm">Powered by Grok-Imagine-Video & xAI TTS.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6">
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Book Title</label>
                  <input
                    className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                    placeholder="e.g. The Shining Tarot"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Book Synopsis / Vibe</label>
                  <textarea
                    rows={6}
                    className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                    placeholder="Paste the core premise of your book..."
                    value={synopsis}
                    onChange={(e) => setSynopsis(e.target.value)}
                  />
                </div>
                
                <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 text-xs text-purple-400/80">
                  <strong>Note:</strong> Video generation can take up to 2-3 minutes to render.
                </div>

                <button
                  type="submit"
                  disabled={loading || !title.trim() || !synopsis.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  {loading ? 'Directing AI...' : 'Generate Trailer Assets'}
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

            <div className="flex-1 bg-[#111115] border border-zinc-800 rounded-2xl p-6 flex flex-col">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-4 min-h-[400px]">
                  <div className="relative">
                    <Video className="h-12 w-12 text-purple-500/30 animate-pulse" />
                    <Sparkles className="h-6 w-6 text-purple-400 absolute -top-2 -right-2 animate-spin" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-zinc-300">Generating Cinematic Assets</p>
                    <p className="text-sm">Writing script, generating voiceover, and rendering video...</p>
                  </div>
                </div>
              ) : result ? (
                <div className="space-y-6">
                  {/* Video Player */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2 mb-3">
                      <Video className="w-4 h-4 text-purple-400" /> Grok-Imagine-Video
                    </h3>
                    {result.videoUrl ? (
                      <div className="rounded-xl overflow-hidden border border-zinc-800/50 relative bg-black aspect-video group">
                        <video src={result.videoUrl} controls className="w-full h-full" autoPlay loop muted playsInline />
                        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] text-zinc-300 border border-zinc-800 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Sparkles className="w-3 h-3 text-purple-400" /> xAI Video
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-zinc-900/50 rounded-xl text-sm text-zinc-500 italic">Video generation failed or returned no URL.</div>
                    )}
                  </div>

                  {/* Audio Player */}
                  <div>
                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2 mb-3">
                      <Play className="w-4 h-4 text-purple-400" /> Voiceover (TTS)
                    </h3>
                    {result.audioBase64 ? (
                      <div className="bg-black/50 border border-zinc-800 p-4 rounded-xl">
                        <audio controls className="w-full custom-audio-player">
                          <source src={result.audioBase64} type="audio/mp3" />
                          Your browser does not support the audio element.
                        </audio>
                      </div>
                    ) : (
                      <div className="p-4 bg-zinc-900/50 rounded-xl text-sm text-zinc-500 italic">Audio generation failed.</div>
                    )}
                  </div>

                  {/* Scripts & Prompts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/40 border border-zinc-800 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Voiceover Script
                      </h4>
                      <p className="text-sm text-zinc-300 italic">{result.script}</p>
                    </div>
                    <div className="bg-black/40 border border-zinc-800 rounded-xl p-4">
                      <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Video Prompt
                      </h4>
                      <p className="text-xs font-mono text-zinc-400">{result.videoPrompt}</p>
                    </div>
                  </div>
                  
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-[#111115]/50">
                  <Video className="h-12 w-12 text-zinc-800 mb-4" />
                  <p>Enter your book title and synopsis to direct your own AI Book Trailer.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
