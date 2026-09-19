'use client';

import React from 'react';
import { Target, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export function LeadActions({ lead }: { lead: any }) {
  const router = useRouter();

  const handleSendToCockpit = () => {
    toast.success(`Routing to Cockpit for lead: ${lead.id}`);
    router.push(`/outreach?leadId=${lead.id}`);
  };

  const handleSyncToMailerLite = async () => {
    const promise = fetch('/api/mailerlite/sync-crm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lead })
    }).then(async (res) => {
      if (!res.ok) throw new Error('Failed to sync to MailerLite');
      return res.json();
    });

    toast.promise(promise, {
      loading: 'Syncing to MailerLite...',
      success: 'Lead successfully synced to MailerLite CRM!',
      error: 'Failed to sync lead.'
    });
  };

  return (
    <div className="flex items-center gap-2 justify-end">
      <button
        onClick={handleSendToCockpit}
        title="Send to Cockpit"
        className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-lime-400 hover:border-lime-500/50 hover:bg-lime-500/10 transition-colors"
      >
        <Target className="w-4 h-4" />
      </button>
      <button
        onClick={handleSyncToMailerLite}
        title="Sync to MailerLite"
        className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-orange-400 hover:border-orange-500/50 hover:bg-orange-500/10 transition-colors"
      >
        <Mail className="w-4 h-4" />
      </button>
    </div>
  );
}
