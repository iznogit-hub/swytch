'use client';

import React, { useState } from 'react';
import { Bot, Sparkles, AlertCircle, Copy, CheckCircle2, ArrowLeft, Send, Users } from 'lucide-react';
import Link from 'next/link';

export default function HypeBotPage() {
  const [context, setContext] = useState('');
  const [tone, setTone] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [leads, setLeads] = useState<any[]>([]);
  const [fetchingLeads, setFetchingLeads] = useState(false);

  const fetchLeads = async () => {
    setFetchingLeads(true);
    try {
      const res = await fetch('/api/telegram/leads');
      const data = await res.json();
      if (res.ok) setLeads(data.leads || []);
    } catch (e) {
      console.error(e);
    } finally {
      setFetchingLeads(false);
    }
  };

  React.useEffect(() => {
    fetchLeads();
  }, []);

  const handleGenerate = async () => {
    if (!context) {
      setError('Please enter project context first.');
      return;
    }
    setLoading(true);
    setError(null);
    setMessages([]);
    
    try {
      const res = await fetch('/api/telegram/hype-bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, tone })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setMessages(data.messages || []);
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
      <Link href="/telegram" className="inline-flex items-center text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Command Center
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-sky-600/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Llama 3 Hype Bot</h1>
          <p className="text-sm text-zinc-400">Generate viral Telegram messages, FAQs, and crypto hype utilizing AI.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Project Context & News</label>
            <textarea 
              className="w-full h-48 bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:border-sky-500/50 transition-colors"
              placeholder="e.g., We just burned 50% of the token supply and announced a partnership with Solana. Pump the chat!"
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Tone of Voice (Optional)</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-zinc-800 rounded-xl p-3 text-zinc-200 focus:outline-none focus:border-sky-500/50 transition-colors"
              placeholder="e.g., Diamond hands, bullish, aggressive hype..."
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-black font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Sparkles className="h-5 w-5 animate-pulse" /> : <Send className="h-5 w-5" />}
            {loading ? 'Bot is Typing...' : 'Generate Telegram Hype'}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-[#111115] p-6 rounded-2xl border border-zinc-800 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Generated Messages</h2>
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
                <Sparkles className="h-8 w-8 animate-spin text-sky-500/50" />
                <p>Generating viral crypto hype...</p>
              </div>
            ) : messages.length > 0 ? (
              messages.map((msg, idx) => (
                <div key={idx} className="bg-black/40 border border-zinc-800 rounded-xl p-4 relative group">
                  <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans mb-4">
                    {msg}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(msg, idx)}
                    className="absolute top-3 right-3 flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    {copiedIndex === idx ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedIndex === idx ? 'Copied' : 'Copy'}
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

      {/* Telegram Leads Section */}
      <div className="mt-8 bg-[#111115] p-6 rounded-2xl border border-zinc-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="h-5 w-5 text-sky-400" />
            Direct Telegram Leads
          </h2>
          <button onClick={fetchLeads} className="text-xs text-sky-400 hover:text-sky-300 font-mono">
            {fetchingLeads ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
        
        {leads.length === 0 ? (
          <div className="text-center text-zinc-500 py-12 border border-dashed border-zinc-800 rounded-xl">
            No direct Telegram leads yet. Users who message your bot directly will appear here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leads.map(lead => (
              <div key={lead.id} className="bg-black/40 border border-zinc-800 p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold font-mono text-zinc-400 uppercase">Telegram ID: {lead.telegramId}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${lead.status === 'CONVERTED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-800 text-zinc-400'}`}>
                    {lead.status}
                  </span>
                </div>
                <div className="text-sm text-zinc-300 font-mono mt-2 truncate">
                  Phone: {lead.phoneNumber || 'N/A'}
                </div>
                <div className="text-xs text-zinc-500 mt-3">
                  Joined: {new Date(lead.createdAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
