'use client';

import React, { useState } from 'react';
import { Mail, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Image as ImageIcon, Mic } from 'lucide-react';
import Link from 'next/link';

export default function NewsletterGeneratorPage() {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  
  const [includeHeroImage, setIncludeHeroImage] = useState(true);
  const [includeAudio, setIncludeAudio] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ email: string; heroImageUrl: string | null; audioBase64: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) {
      setError('Please enter a topic or bullet points first.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const res = await fetch('/api/mailerlite/generate-newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, tone, targetAudience, includeHeroImage, includeAudio })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setResult({
        email: data.email,
        heroImageUrl: data.heroImageUrl || null,
        audioBase64: data.audioBase64 || null
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.email) {
      navigator.clipboard.writeText(result.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-4 md:p-8">
      <Link href="/mailerlite" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-orange-600/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">xAI Newsletter Generator</h1>
          <p className="text-sm text-zinc-400">Draft witty, engaging emails, headers, and audio podcasts using Grok-4.6.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Topic or Bullet Points</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors"
              placeholder="e.g. My second book is launching tomorrow. It's an epic fantasy. I am offering a 20% discount code (FANTASY20) for the next 24 hours..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Tone of Voice (Optional)</label>
              <input 
                type="text"
                className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors"
                placeholder="e.g., Witty, Urgent, Professional..."
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Target Audience (Optional)</label>
              <input 
                type="text"
                className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-orange-500/50 transition-colors"
                placeholder="e.g., VIP Readers, New Subscribers..."
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-4 p-4 rounded-xl border border-zinc-800 bg-black/30">
            <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
              <input 
                type="checkbox" 
                className="rounded border-zinc-700 bg-zinc-900 text-orange-500 focus:ring-orange-500 focus:ring-offset-black"
                checked={includeHeroImage}
                onChange={(e) => setIncludeHeroImage(e.target.checked)}
              />
              <ImageIcon className="w-4 h-4 text-zinc-500" />
              Generate Hero Image
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
              <input 
                type="checkbox" 
                className="rounded border-zinc-700 bg-zinc-900 text-orange-500 focus:ring-orange-500 focus:ring-offset-black"
                checked={includeAudio}
                onChange={(e) => setIncludeAudio(e.target.checked)}
              />
              <Mic className="w-4 h-4 text-zinc-500" />
              Generate Audio (TTS)
            </label>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Mail className="h-5 w-5" />}
            {loading ? 'Grok is Processing...' : 'Draft Newsletter'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated Newsletter</h2>
            {result && (
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Text'}
              </button>
            )}
          </div>

          {error && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 flex items-start gap-3 text-red-400 mb-4">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex-1 bg-black/40 border border-zinc-800 rounded-xl p-4 overflow-y-auto min-h-[300px] flex flex-col gap-6">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-500 gap-3 min-h-[200px]">
                <Sparkles className="h-8 w-8 animate-spin text-orange-500/50" />
                <p>Generating content via xAI...</p>
              </div>
            ) : result ? (
              <>
                {result.heroImageUrl && (
                  <div className="relative rounded-xl overflow-hidden border border-zinc-800/50">
                    <img src={result.heroImageUrl} alt="Newsletter Hero" className="w-full h-auto object-cover" />
                    <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-[10px] text-zinc-400 font-mono flex items-center gap-1 border border-zinc-800">
                      <Sparkles className="w-3 h-3 text-orange-400" /> xAI Imagine
                    </div>
                  </div>
                )}

                {result.audioBase64 && (
                  <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-3 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      <Mic className="w-4 h-4 text-orange-400" /> xAI Audio Podcast
                    </div>
                    <audio controls className="w-full h-10 custom-audio-player">
                      <source src={result.audioBase64} type="audio/mp3" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}

                <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans">
                  {result.email}
                </pre>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-600 italic text-sm min-h-[200px]">
                Output will appear here...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
