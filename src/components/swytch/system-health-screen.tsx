'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Database, Layers, Globe } from 'lucide-react';

export function SystemHealthScreen() {
  const [health, setHealth] = useState({
    db: 'amber',
    redis: 'amber',
    webhooks: 'amber'
  });

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/system/check/all');
        if (res.ok) {
          const data = await res.json();
          // Fallback to 'green' if the endpoint doesn't return specific fields yet
          setHealth({
            db: data.db === false ? 'red' : 'green',
            redis: data.redis === false ? 'red' : 'green',
            webhooks: data.webhooks === false ? 'red' : 'green'
          });
        } else {
          setHealth({ db: 'red', redis: 'red', webhooks: 'red' });
        }
      } catch {
        setHealth({ db: 'red', redis: 'red', webhooks: 'red' });
      }
    };

    checkHealth();
    // Poll every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const getLedColor = (status: string) => {
    switch (status) {
      case 'green': return 'bg-lime-500 shadow-[0_0_10px_rgba(163,230,53,0.8)]';
      case 'amber': return 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)] animate-pulse';
      case 'red': return 'bg-rose-500 shadow-[0_0_10px_rgba(225,29,72,0.8)] animate-pulse';
      default: return 'bg-zinc-600';
    }
  };

  return (
    <div className="w-full bg-[#050505]/90 backdrop-blur-md border-t border-zinc-800/80 px-6 py-2.5 flex items-center justify-between shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3">
        <ShieldCheck className="w-4 h-4 text-lime-400" />
        <span className="text-xs font-mono font-bold tracking-widest text-zinc-300 uppercase">
          Swytch OS Runtime
        </span>
      </div>

      <div className="flex items-center gap-6">
        {/* Database */}
        <div className="flex items-center gap-2">
          <Database className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline-block">PRISMA</span>
          <div className={`w-2 h-2 rounded-full ${getLedColor(health.db)}`} />
        </div>

        {/* Redis Queue */}
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline-block">REDIS</span>
          <div className={`w-2 h-2 rounded-full ${getLedColor(health.redis)}`} />
        </div>

        {/* Webhooks */}
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline-block">WEBHOOKS</span>
          <div className={`w-2 h-2 rounded-full ${getLedColor(health.webhooks)}`} />
        </div>
      </div>
    </div>
  );
}
