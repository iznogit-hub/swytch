'use client';

import React, { useState } from 'react';
import { Crosshair, ArrowRight, ShieldAlert } from 'lucide-react';

interface Lead {
  id: string;
  source: string;
  authorId: string;
  content: string;
  intentScore: number;
  topic: string;
  draftReply: string | null;
}

export function OutreachCockpit({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDraftChange = (id: string, newDraft: string) => {
    setLeads(leads.map(lead => lead.id === id ? { ...lead, draftReply: newDraft } : lead));
  };

  const handleApprove = async (lead: Lead) => {
    if (!lead.draftReply) return;

    // Optimistic UI
    const originalLeads = [...leads];
    setLeads(leads.filter(l => l.id !== lead.id));
    setLoadingIds(new Set(loadingIds).add(lead.id));
    setErrorMsg(null);

    try {
      const res = await fetch('/api/outreach/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: lead.id, draftReply: lead.draftReply }),
      });

      if (!res.ok) throw new Error('Failed to approve lead.');
      
    } catch (err: any) {
      // Revert optimistic update
      setLeads(originalLeads);
      setErrorMsg(`Failed to approve lead ${lead.id}: ${err.message}`);
    } finally {
      const newLoadingIds = new Set(loadingIds);
      newLoadingIds.delete(lead.id);
      setLoadingIds(newLoadingIds);
    }
  };

  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 border border-zinc-800 rounded-2xl bg-[#111115]">
        <ShieldAlert className="w-16 h-16 text-emerald-500/50 mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Target Bay Clear</h2>
        <p className="text-zinc-500">No drafted leads awaiting review. The automated scouts are still searching.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl">
          {errorMsg}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {leads.map(lead => (
          <div key={lead.id} className="flex flex-col bg-[#111115] border border-zinc-800 hover:border-emerald-500/30 transition-colors rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-sky-500 opacity-50"></div>
            
            <div className="p-6 flex-1">
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-zinc-800 text-xs font-bold rounded-full text-zinc-300 uppercase tracking-wide">
                  {lead.source}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  lead.intentScore >= 90 ? 'bg-red-500/20 text-red-400' :
                  lead.intentScore >= 60 ? 'bg-orange-500/20 text-orange-400' :
                  'bg-sky-500/20 text-sky-400'
                }`}>
                  {lead.intentScore} INTENT
                </span>
              </div>
              
              <h3 className="text-zinc-500 text-sm font-semibold mb-2">Original Target:</h3>
              <div className="bg-black/50 p-4 rounded-xl border border-zinc-800 mb-6 text-zinc-300 italic text-sm">
                "{lead.content}"
              </div>

              <h3 className="text-emerald-500 text-sm font-semibold mb-2 flex items-center gap-2">
                <Crosshair className="w-4 h-4" /> AI Draft Payload:
              </h3>
              <textarea 
                value={lead.draftReply || ''}
                onChange={(e) => handleDraftChange(lead.id, e.target.value)}
                rows={4}
                className="w-full bg-black/40 border border-zinc-700 rounded-xl p-4 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none"
              />
            </div>
            
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex justify-end">
              <button
                onClick={() => handleApprove(lead)}
                disabled={loadingIds.has(lead.id)}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-colors disabled:opacity-50"
              >
                Approve & Fire <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
