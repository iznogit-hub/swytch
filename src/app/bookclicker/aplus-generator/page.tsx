'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ImagePlus, Loader2, Sparkles, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function APlusGeneratorPage() {
  const [synopsis, setSynopsis] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ modules: any[] } | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!synopsis.trim()) return toast.error('Please enter a synopsis.');

    setIsGenerating(true);
    try {
      const res = await fetch('/api/bookclicker/aplus-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ synopsis }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to generate A+ content.');
      setResult(data);
      toast.success('A+ Content Generated!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast.success('Copied to clipboard!');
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
            <ImagePlus className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">A+ Content Generator</h1>
            <p className="text-zinc-400 text-sm">Llama 3 powered layouts, image prompts, and conversion copy.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#111115] border border-zinc-800 rounded-2xl p-6">
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Book Synopsis / Description</label>
                  <textarea
                    rows={8}
                    className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="Paste your book's blurb or synopsis here..."
                    value={synopsis}
                    onChange={(e) => setSynopsis(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isGenerating || !synopsis.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(52,211,153,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  {isGenerating ? 'Generating A+ Modules...' : 'Generate Content'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            {result ? (
              <div className="space-y-6">
                {result.modules.map((mod: any, index: number) => (
                  <div key={index} className="bg-[#111115] border border-zinc-800 rounded-2xl p-6 relative group animate-in slide-in-from-bottom-4">
                    <span className="absolute -top-3 -left-3 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Module {index + 1}
                    </span>
                    <h3 className="text-lg font-bold text-emerald-400 mb-1">{mod.moduleType}</h3>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-4 font-mono">Suggested Layout</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mod.generatedImageUrl ? (
                        <div className="bg-black/50 border border-zinc-800/50 rounded-xl overflow-hidden relative">
                          <img src={mod.generatedImageUrl} alt="A+ Generated Graphic" className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity" />
                          <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[10px] text-zinc-400 font-mono flex items-center gap-1 border border-zinc-800">
                            <Sparkles className="w-3 h-3 text-emerald-400" /> xAI Generated
                          </div>
                        </div>
                      ) : mod.imagePrompt ? (
                        <div className="bg-black/50 border border-zinc-800/50 rounded-xl p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Image Prompt</span>
                            <button onClick={() => copyToClipboard(mod.imagePrompt, index * 2)} className="text-zinc-400 hover:text-emerald-400 transition">
                              {copiedIndex === index * 2 ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                          <p className="text-sm text-zinc-300 font-mono leading-relaxed">{mod.imagePrompt}</p>
                        </div>
                      ) : null}
                      
                      {mod.copyText && (
                        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-emerald-500/70 uppercase tracking-wider font-bold">Marketing Copy</span>
                            <button onClick={() => copyToClipboard(mod.copyText, (index * 2) + 1)} className="text-emerald-500/50 hover:text-emerald-400 transition">
                              {copiedIndex === (index * 2) + 1 ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </button>
                          </div>
                          <p className="text-sm text-emerald-50 font-serif leading-relaxed whitespace-pre-line">{mod.copyText}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full min-h-[400px] border border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-500 p-8 text-center bg-[#111115]/50">
                <ImagePlus className="h-12 w-12 text-zinc-700 mb-4" />
                <p>Provide your book synopsis to generate optimized Amazon A+ Content layouts, AI image prompts, and persuasive copy.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
