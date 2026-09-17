import React from 'react';
import { CommandCenter } from '@/components/swytch/command-center';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-slate-100 font-sans selection:bg-pink-500/30 selection:text-pink-200">
      <main className="flex-1 flex flex-col items-center justify-center relative p-6 mt-16 sm:mt-24 mb-32">
        <CommandCenter />
      </main>
    </div>
  );
}