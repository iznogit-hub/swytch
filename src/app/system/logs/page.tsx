'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Search,
  Filter,
  Download,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Send,
  Bot,
  Key,
  Trash2,
  UserCheck,
  FileText,
  Clock,
  Shield,
  Users,
} from 'lucide-react';
import { SWYTCHHeader } from '@/components/swytch/header';
import {
  firestoreLogs,
  WebhookLog,
  PublishingLog,
  AILog,
  TokenVaultLog,
  DataDeletionLog,
  HumanEscalationLog,
  TeamLog,
} from '@/lib/firestore-logs';
import { firebaseAuth } from '@/lib/firebase-auth';

export default function SystemLogsPage() {
  const [activeTab, setActiveTab] = useState<
    'webhooks' | 'publishing' | 'ai' | 'token_vault' | 'deletion' | 'human' | 'team'
  >('webhooks');
  const [currentUser, setCurrentUser] = useState(firebaseAuth.getCurrentUser());
  const [searchQuery, setSearchQuery] = useState('');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const unsubAuth = firebaseAuth.onAuthStateChange((u) => {
      if (u) setCurrentUser(u);
    });
    const unsubLogs = firestoreLogs.onSnapshot(() => {
      setTick((t) => t + 1);
    });
    return () => {
      unsubAuth();
      unsubLogs();
    };
  }, []);

  const webhooks = firestoreLogs.getWebhooks(currentUser.role, currentUser.uid);
  const publishing = firestoreLogs.getPublishing(currentUser.role, currentUser.uid);
  const aiLogs = firestoreLogs.getAI(currentUser.role, currentUser.uid);
  const tokenVault = firestoreLogs.getTokenVault(currentUser.role);
  const dataDeletion = firestoreLogs.getDataDeletion(currentUser.role);
  const humanEscalations = firestoreLogs.getHumanEscalations(currentUser.role);
  const teamLogs = firestoreLogs.getTeamLogs(currentUser.role);

  const handleExportCSV = () => {
    let rows: string[][] = [];
    if (activeTab === 'webhooks') {
      rows = [['ID', 'Platform', 'MessageId', 'Valid', 'Status', 'TimeMs', 'Timestamp']];
      webhooks.forEach((w) => rows.push([w.id, w.platform, w.messageId, String(w.signatureValid), w.queueStatus, `${w.processingTimeMs}ms`, w.timestamp]));
    } else if (activeTab === 'publishing') {
      rows = [['ID', 'MediaId', 'Destinations', 'Status', 'Caption', 'Timestamp']];
      publishing.forEach((p) => rows.push([p.id, p.mediaId, p.destinations.join('; '), p.status, p.caption, p.timestamp]));
    } else if (activeTab === 'ai') {
      rows = [['ID', 'Function', 'Confidence', 'Allowed', 'Input', 'Timestamp']];
      aiLogs.forEach((a) => rows.push([a.id, a.function, String(a.confidence), String(a.guardCheck.allowed), a.input, a.timestamp]));
    } else if (activeTab === 'team') {
      rows = [['ID', 'Action', 'ByUid', 'TargetEmail', 'Role', 'Timestamp']];
      teamLogs.forEach((t) => rows.push([t.id, t.action, t.byFirebaseUid, t.targetEmail, t.role, t.timestamp]));
    }

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `swytch_logs_${activeTab}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <SWYTCHHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/system" className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" /> Back to System Health
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              Firestore Real-Time Sync Active
            </span>
          </div>
        </div>

        {/* Title & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Firestore Audit Trail & Real-Time Logs</h1>
              <p className="text-xs text-zinc-400">
                Observability layer powering sub-second telemetry, Meta review audits, and incident forensics.
              </p>
            </div>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 flex items-center gap-2 transition"
          >
            <Download className="h-3.5 w-3.5" /> Export {activeTab.toUpperCase()} as CSV
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
          <button
            onClick={() => setActiveTab('webhooks')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'webhooks' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Radio className="h-3.5 w-3.5" />
            Webhooks ({webhooks.length})
          </button>

          <button
            onClick={() => setActiveTab('publishing')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'publishing' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Send className="h-3.5 w-3.5" />
            Publishing ({publishing.length})
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'ai' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Bot className="h-3.5 w-3.5" />
            Meta AI Brain ({aiLogs.length})
          </button>

          <button
            onClick={() => setActiveTab('token_vault')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'token_vault' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Key className="h-3.5 w-3.5" />
            Token Vault ({tokenVault.length})
          </button>

          <button
            onClick={() => setActiveTab('deletion')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'deletion' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Trash2 className="h-3.5 w-3.5" />
            Data Deletion ({dataDeletion.length})
          </button>

          <button
            onClick={() => setActiveTab('human')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'human' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" />
            Human Escalations ({humanEscalations.length})
          </button>

          <button
            onClick={() => setActiveTab('team')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'team' ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Team Logs ({teamLogs.length})
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by ID, messageId, confirmationCode, or payload text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl bg-zinc-900 border border-zinc-800 py-2.5 pl-10 pr-4 text-xs text-zinc-200 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
          />
        </div>

        {/* Log Stream Container */}
        <div className="rounded-2xl border border-zinc-800 bg-[#111115] p-6 shadow-xl space-y-3">
          {/* TAB 1: WEBHOOKS */}
          {activeTab === 'webhooks' && (
            <div className="space-y-3">
              {webhooks.map((w) => (
                <div key={w.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">{w.messageId}</span>
                      <span className="rounded bg-violet-600/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[10px] font-mono">
                        {w.platform}
                      </span>
                      <span className="text-[11px] text-zinc-400 font-mono">({w.processingTimeMs}ms)</span>
                    </div>
                    <p className="text-xs text-zinc-300">{w.payloadSummary}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                      <CheckCircle2 className="h-3 w-3" /> Signature Valid
                    </span>
                    <p className="text-[10px] text-zinc-500">{w.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: PUBLISHING */}
          {activeTab === 'publishing' && (
            <div className="space-y-3">
              {publishing.map((p) => (
                <div key={p.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">Media #{p.mediaId}</span>
                      <span className="rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-bold">
                        {p.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300">{p.caption}</p>
                    <p className="text-[10px] text-zinc-500">Destinations: {p.destinations.join(', ')}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[10px] text-zinc-400 font-mono">{p.productTag}</p>
                    <p className="text-[10px] text-zinc-500">{p.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: AI LOGS */}
          {activeTab === 'ai' && (
            <div className="space-y-3">
              {aiLogs.map((a) => (
                <div key={a.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-violet-300">{a.function}()</span>
                    <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                      Confidence: {(a.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800/80">
                      <span className="text-zinc-500 block text-[10px]">Input Prompt:</span>
                      <p className="text-zinc-300 truncate">{a.input}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-violet-950/20 border border-violet-500/20">
                      <span className="text-violet-400 block text-[10px]">Output Result:</span>
                      <p className="text-zinc-200 truncate">{a.output}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1">
                    <span>Guard Check: {a.guardCheck.reason}</span>
                    <span>{a.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: TOKEN VAULT */}
          {activeTab === 'token_vault' && (
            <div className="space-y-3">
              {tokenVault.map((t) => (
                <div key={t.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-white uppercase">{t.action} Operation</span>
                    <p className="text-xs text-zinc-400">Encrypted token with Key Version v{t.keyVersion}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                      SUCCESS
                    </span>
                    <p className="text-[10px] text-zinc-500">{t.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: DATA DELETION */}
          {activeTab === 'deletion' && (
            <div className="space-y-3">
              {dataDeletion.map((d) => (
                <div key={d.id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-emerald-400">{d.confirmationCode}</span>
                    <p className="text-xs text-zinc-400">User ID: {d.userId}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                      {d.status}
                    </span>
                    <p className="text-[10px] text-zinc-500">{d.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: HUMAN ESCALATIONS */}
          {activeTab === 'human' && (
            <div className="space-y-3">
              {humanEscalations.map((h) => (
                <div key={h.id} className="p-4 rounded-xl border border-amber-500/30 bg-amber-950/10 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-white">@{h.userId} ({h.platform})</span>
                    <p className="text-xs text-amber-200">{h.reason}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 text-[10px] font-bold">
                      {h.status}
                    </span>
                    <p className="text-[10px] text-zinc-500">{h.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 7: TEAM LOGS */}
          {activeTab === 'team' && (
            <div className="space-y-3">
              {teamLogs.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">{t.targetEmail}</span>
                      <span className="rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[9px] font-bold uppercase">
                        ROLE: {t.role}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">
                      Action: <strong className="text-zinc-200 uppercase">{t.action}</strong> by{' '}
                      <span className="font-mono text-[10px]">{t.byFirebaseUid}</span>
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold">
                      RECORDED
                    </span>
                    <p className="text-[10px] text-zinc-500">{t.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
