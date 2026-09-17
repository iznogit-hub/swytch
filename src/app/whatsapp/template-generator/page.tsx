'use client';

import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function TemplateGeneratorPage() {
  const [goal, setGoal] = useState('');
  const [variablesCount, setVariablesCount] = useState('1');
  
  const [loading, setLoading] = useState(false);
  const [templates, setTemplates] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!goal) {
      setError('Please describe your marketing goal first.');
      return;
    }
    setLoading(true);
    setError(null);
    setTemplates([]);
    
    try {
      const res = await fetch('/api/whatsapp/template-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, variablesCount })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setTemplates(data.templates || []);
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
      <Link href="/whatsapp" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Llama 3 Template Generator</h1>
          <p className="text-sm text-zinc-400">Generate high-converting, Meta-compliant WhatsApp marketing broadcast templates.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">What is the goal of this broadcast?</label>
            <textarea 
              className="w-full h-32 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
              placeholder="e.g. Announcing a 24-hour flash sale for my new Tarot reading masterclass..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Number of Dynamic Variables (e.g. {'{{1}}'})</label>
            <select 
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-emerald-500/50 transition-colors"
              value={variablesCount}
              onChange={(e) => setVariablesCount(e.target.value)}
            >
              <option value="0">0 - No variables</option>
              <option value="1">1 - e.g. First Name</option>
              <option value="2">2 - e.g. First Name, Discount Code</option>
              <option value="3">3 - e.g. First Name, Item, Date</option>
            </select>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Send className="h-5 w-5" />}
            {loading ? 'Drafting Templates...' : 'Generate Templates'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated Templates</h2>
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
                <Sparkles className="h-8 w-8 animate-spin text-emerald-500/50" />
                <p>Generating compliant WhatsApp copy...</p>
              </div>
            ) : templates.length > 0 ? (
              templates.map((tpl, idx) => (
                <div key={idx} className="bg-black/40 border border-zinc-800 rounded-xl p-4 relative group">
                  <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans mb-4 pr-12">
                    {tpl}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(tpl, idx)}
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
