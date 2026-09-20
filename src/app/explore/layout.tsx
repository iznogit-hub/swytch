import React from 'react';
import Link from 'next/link';

export default function ExploreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col w-full">
      {/* Shining Tarot Header */}
      <header className="w-full border-b border-zinc-800/80 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <a href="https://www.shiningtarot.com" className="flex items-center gap-2 group">
            <span className="text-xl font-extrabold tracking-tight text-white drop-shadow">
              ✨ Shining Tarot
            </span>
          </a>
          <a 
            href="https://www.shiningtarot.com/tarot" 
            className="text-sm font-bold bg-lime-400 hover:bg-lime-300 text-black px-4 py-2 rounded-lg transition-colors"
          >
            Free Reading
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
