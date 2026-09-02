'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ArrowLeft,
  CheckCircle2,
  Save,
  Clock,
  ExternalLink,
  History,
  ShieldCheck,
  Bot,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import { knowledgeBase, KNOWLEDGE_BASE_VERSIONS, KnowledgeBaseVersion } from '@/lib/knowledge-base';

export default function KnowledgeBaseSettingsPage() {
  const [versions, setVersions] = useState<KnowledgeBaseVersion[]>([...KNOWLEDGE_BASE_VERSIONS]);
  const activeVer = versions.find((v) => v.active) || versions[0];

  const [editorContent, setEditorContent] = useState(activeVer.content);
  const [sourceUrl, setSourceUrl] = useState(activeVer.sourceUrl);
  const [savedToast, setSavedToast] = useState(false);

  const handleSaveNewVersion = (e: React.FormEvent) => {
    e.preventDefault();
    const newVer = knowledgeBase.updateKnowledgeBase(editorContent, sourceUrl);
    setVersions([...KNOWLEDGE_BASE_VERSIONS]);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        <div className="flex items-center justify-between">
          <Link href="/system" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <span className="text-xs font-mono text-zinc-500">Feature 74: Knowledge Base Versioning</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Meta AI Knowledge Base Versioning</h1>
              <p className="text-xs text-zinc-400">
                Manage truth sources & catalog groundings fed into Llama 3 70B prompt context.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-bold font-mono">
            Active: {activeVer.version} (Updated {activeVer.lastUpdated.split('T')[0]})
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Version History (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <History className="h-4 w-4 text-violet-400" />
              Version Timeline
            </h2>

            <div className="space-y-3">
              {versions.map((ver) => (
                <div
                  key={ver.id}
                  className={`p-4 rounded-2xl border transition ${
                    ver.active
                      ? 'border-violet-500/50 bg-violet-950/20 shadow-lg'
                      : 'border-zinc-800 bg-[#111115] opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono">{ver.version}</span>
                    {ver.active && (
                      <span className="rounded-full bg-emerald-500/20 text-emerald-300 px-2 py-0.5 text-[9px] font-bold">
                        ACTIVE PROMPT
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-2 font-mono truncate">{ver.sourceUrl}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">Saved: {ver.lastUpdated}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Editor (8 cols) */}
          <div className="lg:col-span-8 rounded-2xl border border-zinc-800 bg-[#111115] p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Bot className="h-4 w-4 text-emerald-400" />
                Edit Truth Context (Creates Next Version)
              </h3>
              <span className="text-[10px] text-zinc-500 font-mono">Model: Llama 3 70B Grounding</span>
            </div>

            <form onSubmit={handleSaveNewVersion} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-zinc-300">Grounding Source URL:</label>
                <input
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-2.5 text-zinc-100 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-zinc-300">Knowledge Base Markdown / Rules:</label>
                <textarea
                  rows={9}
                  value={editorContent}
                  onChange={(e) => setEditorContent(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-3 text-zinc-200 font-mono leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-zinc-500">
                  Saving will invalidate the prompt cache and increment to v{versions.length + 12}.
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs shadow-lg transition flex items-center gap-2"
                >
                  <Save className="h-3.5 w-3.5" /> Save as New Version
                </button>
              </div>
            </form>

            {savedToast && (
              <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-950/20 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" /> New knowledge base version published and active for Llama 3!
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
