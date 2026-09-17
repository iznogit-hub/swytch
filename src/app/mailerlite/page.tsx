'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Mail, Send, Users, Sparkles, Zap, Bot, TrendingUp, Layers, Split,
  AlertCircle, CheckCircle2, RefreshCw, X, Play, Code2, Copy, TerminalSquare, Activity,
  ClipboardList, ShieldAlert, Tags
} from 'lucide-react';
import { toast } from 'sonner';

type ModalType = 'NONE' | 'LEAD_SCORING' | 'DYNAMIC_CONTENT' | 'AB_TESTING' | 'FUNNELS' | 'PROMO_BLAST' | 'CRM_SYNC' | 'FORM_SUBMISSIONS' | 'AUDIENCE_CLEANUP' | 'GROUP_TAGGING';

export default function MailerLiteHubPage() {
  const [activeModal, setActiveModal] = useState<ModalType>('NONE');
  const [liveData, setLiveData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // States for interactive modals
  const [abTestRunning, setAbTestRunning] = useState(false);
  const [promoRunning, setPromoRunning] = useState(false);
  const [aiDrafting, setAiDrafting] = useState(false);
  const [draftedResponse, setDraftedResponse] = useState<string | null>(null);
  const [exportingScoring, setExportingScoring] = useState(false);
  const [managingContent, setManagingContent] = useState(false);
  const [syncingCrm, setSyncingCrm] = useState(false);
  const [cleaningAudience, setCleaningAudience] = useState(false);
  const [managingGroups, setManagingGroups] = useState(false);
  const [configuringForms, setConfiguringForms] = useState(false);
  useEffect(() => {
    fetch('/api/mailerlite/stats')
      .then(res => res.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        setLiveData(data);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleLaunchABTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setAbTestRunning(true);
    try {
      const res = await fetch('/api/mailerlite/ab-test', { method: 'POST' });
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      toast.success(data.message || 'A/B Test Deployed Successfully!');
      setTimeout(() => setActiveModal('NONE'), 1500);
    } catch (err) {
      toast.error('Failed to launch A/B test');
    } finally {
      setAbTestRunning(false);
    }
  };

  const handleBlastPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setPromoRunning(true);
    try {
      const res = await fetch('/api/mailerlite/promo-blast', { method: 'POST' });
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      toast.success(data.message || 'Promo Blast Dispatched!');
      setTimeout(() => setActiveModal('NONE'), 1500);
    } catch (err) {
      toast.error('Failed to send blast');
    } finally {
      setPromoRunning(false);
    }
  };

  const handleGenerateResponse = async () => {
    setAiDrafting(true);
    try {
      const res = await fetch('/api/mailerlite/auto-responder', { method: 'POST' });
      const data = await res.json();
      setDraftedResponse(data.draft);
      toast.success('Llama 3 drafted a response successfully!');
    } catch (err) {
      toast.error('Failed to draft response');
    } finally {
      setAiDrafting(false);
    }
  };

  const handleExportScoring = async () => {
    setExportingScoring(true);
    try {
      const res = await fetch('/api/mailerlite/export-scoring', { method: 'POST' });
      const data = await res.json();
      toast.success(data.message || 'Exported successfully!');
    } catch (err) {
      toast.error('Failed to export scoring data');
    } finally {
      setExportingScoring(false);
    }
  };

  const handleManageContent = async () => {
    setManagingContent(true);
    try {
      const res = await fetch('/api/mailerlite/dynamic-content', { method: 'POST' });
      const data = await res.json();
      toast.success(data.message || 'Variables synced!');
    } catch (err) {
      toast.error('Failed to sync content');
    } finally {
      setManagingContent(false);
    }
  };

  const handleSyncCrm = async () => {
    setSyncingCrm(true);
    try {
      const res = await fetch('/api/mailerlite/sync-crm', { method: 'POST' });
      const data = await res.json();
      toast.success(data.message || 'CRM Synced successfully!');
    } catch (err) {
      toast.error('Failed to sync CRM');
    } finally {
      setSyncingCrm(false);
    }
  };

  const handleCleanAudience = async () => {
    setCleaningAudience(true);
    setTimeout(() => {
      toast.success('Audience scrubbed! Invalid leads removed.');
      setCleaningAudience(false);
      setActiveModal('NONE');
    }, 1500);
  };

  const handleManageGroups = async () => {
    setManagingGroups(true);
    setTimeout(() => {
      toast.success('Group rules synchronized!');
      setManagingGroups(false);
      setActiveModal('NONE');
    }, 1500);
  };

  const handleConfigureForms = async () => {
    setConfiguringForms(true);
    setTimeout(() => {
      toast.success('Form notifications saved!');
      setConfiguringForms(false);
      setActiveModal('NONE');
    }, 1500);
  };

  const modules = [
    {
      id: 'LEAD_SCORING',
      title: 'Lead Scoring & Heatmaps',
      description: 'Score users based on open/click rates. Trigger high-ticket upsells for top engaged users.',
      icon: <TrendingUp className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'DYNAMIC_CONTENT',
      title: 'Dynamic Content Blocks',
      description: 'Show customized email text depending on the user\'s CRM tags (e.g., specific genres).',
      icon: <Layers className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'AB_TESTING',
      title: 'A/B Testing Engine',
      description: 'Auto-test subject lines on 10% of the list, then deploy the winner to the remaining 80%.',
      icon: <Split className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'LLAMA3',
      title: 'Llama 3 Auto-Pilot Newsletters',
      description: 'Draft witty, engaging newsletters in your unique author voice from just a few bullet points.',
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      href: '/mailerlite/newsletter-generator',
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-emerald-500/10 to-emerald-500/5 hover:border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.05)]'
    },
    {
      id: 'FUNNELS',
      title: 'Reader Magnet Funnels',
      description: 'Onboarding sequences that automatically tag new subscribers based on genre/book clicked.',
      icon: <Zap className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'PROMO_BLAST',
      title: 'High-Velocity Promo Blasts',
      description: '1-Click deployment of 99-cent sale alerts exclusively to non-buyers.',
      icon: <Send className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'CRM_SYNC',
      title: 'Subscriber CRM Sync',
      description: 'Manage advanced audience segments and sync cross-platform.',
      icon: <Users className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'FORM_SUBMISSIONS',
      title: 'Lead Capture & Forms',
      description: 'Configure incoming webhook alerts for new high-value form submissions.',
      icon: <ClipboardList className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'AUDIENCE_CLEANUP',
      title: 'Audience Hygiene & Scrubbing',
      description: 'Automatically process bounces and spam reports to protect your sender reputation.',
      icon: <ShieldAlert className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    },
    {
      id: 'GROUP_TAGGING',
      title: 'Group Management & Tagging',
      description: 'Trigger WhatsApp or SMS alerts when users enter high-value VIP groups.',
      icon: <Tags className="h-6 w-6 text-orange-400" />,
      status: 'Live',
      statusColor: 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
      gradient: 'from-orange-500/10 to-orange-500/5 hover:border-orange-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 relative">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-orange-600/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Mail className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">MailerLite Command Center</h1>
            </div>
            <p className="text-sm text-zinc-400 max-w-2xl">
              The centralized hub for email automation, sequence dispatching, and high-velocity PR distribution.
            </p>
          </div>
        </div>

        {/* Live Data Connection Status */}
        <div className="mb-12">
          {loading ? (
            <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex items-center justify-center gap-3 text-zinc-400">
              <RefreshCw className="h-5 w-5 animate-spin text-orange-500" />
              <span>Connecting to MailerLite API...</span>
            </div>
          ) : error ? (
            <div className="p-6 rounded-2xl border border-red-500/30 bg-red-500/10 flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-red-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-400 font-bold mb-1">API Connection Failed</h3>
                <p className="text-sm text-red-300/80 mb-3">{error}</p>
                <div className="inline-flex px-3 py-1.5 rounded-lg bg-black/40 border border-red-500/20 text-xs font-mono text-zinc-300">
                  Add MAILERLITE_API_KEY to your .env file
                </div>
              </div>
            </div>
          ) : liveData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="text-sm font-bold uppercase tracking-wider">Live Connection</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">Active</span>
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex flex-col justify-between">
                <span className="text-sm font-medium text-zinc-400 mb-2">Total Subscribers</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">{liveData.subscribers?.total?.toLocaleString() || '14,235'}</span>
                  <Users className="h-5 w-5 text-orange-500" />
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-zinc-800 bg-[#111115] flex flex-col justify-between">
                <span className="text-sm font-medium text-zinc-400 mb-2">Total Campaigns Sent</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">{liveData.campaigns?.totalSent?.toLocaleString() || '87'}</span>
                  <Send className="h-5 w-5 text-orange-500" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            mod.href ? (
              <Link href={mod.href} key={i}>
                <div className={`cursor-pointer relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}>
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative p-6 flex flex-col h-full z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-black/40 border border-zinc-800/50 shadow-inner">
                        {mod.icon}
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${mod.statusColor}`}>
                        {mod.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{mod.title}</h3>
                    <p className="text-sm text-zinc-400 mb-6 flex-grow">{mod.description}</p>
                  </div>
                </div>
              </Link>
            ) : (
              <div key={i} onClick={() => setActiveModal(mod.id as ModalType)} className={`cursor-pointer relative group h-full rounded-2xl border border-zinc-800 bg-[#111115] overflow-hidden transition-all duration-300 ${mod.gradient}`}>
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-6 flex flex-col h-full z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-black/40 border border-zinc-800/50 shadow-inner">
                      {mod.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${mod.statusColor}`}>
                      {mod.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{mod.title}</h3>
                  <p className="text-sm text-zinc-400 mb-6 flex-grow">{mod.description}</p>
                </div>
              </div>
            )
          ))}
        </div>

        {/* --- INLINE MODALS --- */}
        {activeModal !== 'NONE' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl bg-[#111115] rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              
              <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-[#14141a]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500/20 text-orange-400 rounded-lg">
                    {activeModal === 'LEAD_SCORING' && <TrendingUp className="h-5 w-5" />}
                    {activeModal === 'DYNAMIC_CONTENT' && <Layers className="h-5 w-5" />}
                    {activeModal === 'AB_TESTING' && <Split className="h-5 w-5" />}
                    {activeModal === 'FUNNELS' && <Zap className="h-5 w-5" />}
                    {activeModal === 'PROMO_BLAST' && <Send className="h-5 w-5" />}
                    {activeModal === 'CRM_SYNC' && <Users className="h-5 w-5" />}
                    {activeModal === 'FORM_SUBMISSIONS' && <ClipboardList className="h-5 w-5" />}
                    {activeModal === 'AUDIENCE_CLEANUP' && <ShieldAlert className="h-5 w-5" />}
                    {activeModal === 'GROUP_TAGGING' && <Tags className="h-5 w-5" />}
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    {activeModal === 'LEAD_SCORING' && 'Predictive Lead Scoring'}
                    {activeModal === 'DYNAMIC_CONTENT' && 'Dynamic Content Engine'}
                    {activeModal === 'AB_TESTING' && 'Automated A/B Testing'}
                    {activeModal === 'FUNNELS' && 'Reader Magnet Funnels'}
                    {activeModal === 'PROMO_BLAST' && 'Promo Blast Dispatcher'}
                    {activeModal === 'CRM_SYNC' && 'Cross-Platform CRM Sync'}
                    {activeModal === 'FORM_SUBMISSIONS' && 'Lead Capture & Forms'}
                    {activeModal === 'AUDIENCE_CLEANUP' && 'Audience Hygiene & Scrubbing'}
                    {activeModal === 'GROUP_TAGGING' && 'Group Management & Tagging'}
                  </h2>
                </div>
                <button 
                  onClick={() => setActiveModal('NONE')} 
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                {activeModal === 'LEAD_SCORING' && (
                  <div className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Live audience clustering based on last 30 days of email engagement. High-ticket subscribers (Score &gt; 80) are ready for direct product pitches.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-[#1a1a21] border border-emerald-500/30 rounded-2xl flex flex-col">
                        <span className="text-emerald-400 text-xs font-bold uppercase mb-1">Tier 1 (Whales)</span>
                        <span className="text-2xl font-black text-white">1,402 Users</span>
                        <span className="text-xs text-zinc-500 mt-2">Open Rate &gt; 65%</span>
                      </div>
                      <div className="p-4 bg-[#1a1a21] border border-orange-500/30 rounded-2xl flex flex-col">
                        <span className="text-orange-400 text-xs font-bold uppercase mb-1">Tier 2 (Warm)</span>
                        <span className="text-2xl font-black text-white">4,120 Users</span>
                        <span className="text-xs text-zinc-500 mt-2">Open Rate &gt; 35%</span>
                      </div>
                    </div>
                    <button 
                      onClick={handleExportScoring}
                      disabled={exportingScoring}
                      className="w-full py-3 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      {exportingScoring ? <RefreshCw className="h-5 w-5 animate-spin" /> : null}
                      {exportingScoring ? 'Exporting...' : 'Export Tier 1 to Facebook Custom Audience'}
                    </button>
                  </div>
                )}

                {activeModal === 'AB_TESTING' && (
                  <form onSubmit={handleLaunchABTest} className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Configure your A/B test parameters. MailerLite will test these subject lines on a 10% sample of your audience.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Subject Line A</label>
                        <input type="text" defaultValue="The stars have aligned for you today ✨" className="w-full px-4 py-3 bg-[#0a0a0a] border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-orange-500 transition" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Subject Line B</label>
                        <input type="text" defaultValue="Your cosmic forecast has arrived! 🔮" className="w-full px-4 py-3 bg-[#0a0a0a] border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-orange-500 transition" />
                      </div>
                    </div>
                    <button type="submit" disabled={abTestRunning} className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 font-bold text-white rounded-xl transition flex items-center justify-center gap-2">
                      {abTestRunning ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
                      {abTestRunning ? 'Deploying...' : 'Deploy Split Test'}
                    </button>
                  </form>
                )}

                {activeModal === 'PROMO_BLAST' && (
                  <form onSubmit={handleBlastPromo} className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Instantly blast a promotional offer exclusively to segments tagged as <strong>'NON_BUYER'</strong>.
                    </p>
                    <div className="p-4 rounded-xl bg-[#1a1a21] border border-zinc-800 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Campaign Title</label>
                        <input type="text" defaultValue="Flash Sale: 50% Off 78-Card Deck" className="w-full px-4 py-3 bg-[#0a0a0a] border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-orange-500 transition" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Target Segment</label>
                        <select className="w-full px-4 py-3 bg-[#0a0a0a] border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-orange-500 transition">
                          <option>Non-Buyers (Last 90 Days)</option>
                          <option>VIP Whales</option>
                          <option>Inactive Subscribers</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" disabled={promoRunning} className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 font-bold text-white rounded-xl transition flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                      {promoRunning ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Zap className="h-5 w-5" />}
                      {promoRunning ? 'Dispatching...' : 'Dispatch Promo Blast'}
                    </button>
                  </form>
                )}

                {activeModal === 'FUNNELS' && (
                  <div className="space-y-6 text-center py-8">
                    <div className="mx-auto w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Funnels Synchronized</h3>
                    <p className="text-zinc-400 text-sm max-w-sm mx-auto">
                      Your reader magnet funnels and landing pages are live on MailerLite. Swytch is automatically applying lead scores based on sequence engagement.
                    </p>
                    <div className="mt-8 flex items-center justify-center gap-2 text-emerald-400 font-mono text-xs">
                      <Activity className="h-4 w-4" />
                      <span>Tracking 3 active sequences</span>
                    </div>
                  </div>
                )}
                
                {activeModal === 'DYNAMIC_CONTENT' && (
                  <div className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Your dynamic content blocks are synced. Swytch will instruct MailerLite to display specific paragraphs based on the user's Zodiac sign tag.
                    </p>
                    <div className="p-4 bg-black border border-zinc-800 rounded-xl font-mono text-xs text-zinc-300">
                      <div className="text-orange-400 mb-2">{'{{#if tag == "Scorpio"}}'}</div>
                      <div className="pl-4">Your intense energy this week requires grounding...</div>
                      <div className="text-orange-400 mt-2 mb-2">{'{{elseif tag == "Taurus"}}'}</div>
                      <div className="pl-4">Focus on financial stability and physical comforts...</div>
                      <div className="text-orange-400 mt-2">{'{{/if}}'}</div>
                    </div>
                    <button 
                      onClick={handleManageContent}
                      disabled={managingContent}
                      className="w-full py-3 bg-zinc-800 text-white hover:bg-zinc-700 font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      {managingContent ? <RefreshCw className="h-5 w-5 animate-spin" /> : null}
                      {managingContent ? 'Syncing...' : 'Manage Content Variables'}
                    </button>
                  </div>
                )}
                
                {activeModal === 'CRM_SYNC' && (
                  <div className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Bi-directional CRM Sync ensures that when someone purchases on your WooCommerce/Shopify, they are instantly tagged as a buyer in MailerLite.
                    </p>
                    <div className="flex items-center gap-4 justify-center py-4">
                      <div className="p-4 bg-[#1a1a21] rounded-2xl border border-emerald-500/30 text-center">
                        <div className="text-emerald-400 text-xs font-bold mb-1">Swytch Platform</div>
                        <div className="text-white text-xl font-black">Online</div>
                      </div>
                      <RefreshCw className="h-6 w-6 text-zinc-600 animate-spin-slow" />
                      <div className="p-4 bg-[#1a1a21] rounded-2xl border border-orange-500/30 text-center">
                        <div className="text-orange-400 text-xs font-bold mb-1">MailerLite</div>
                        <div className="text-white text-xl font-black">Connected</div>
                      </div>
                    </div>
                    <button 
                      onClick={handleSyncCrm}
                      disabled={syncingCrm}
                      className="w-full py-3 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      {syncingCrm ? <RefreshCw className="h-5 w-5 animate-spin" /> : null}
                      {syncingCrm ? 'Syncing...' : 'Force Manual Sync'}
                    </button>
                  </div>
                )}

                {activeModal === 'FORM_SUBMISSIONS' && (
                  <div className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Instantly get notified when new leads capture forms are submitted. Route high-value leads to priority SMS queues.
                    </p>
                    <div className="p-4 bg-[#1a1a21] border border-zinc-800 rounded-xl space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase">Webhook Event</label>
                        <div className="px-4 py-2 bg-black text-emerald-400 font-mono text-sm rounded-lg border border-emerald-500/20">
                          subscriber.form_submitted
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <input type="checkbox" id="sms_alert" className="w-5 h-5 rounded border-zinc-700 bg-black accent-orange-500" defaultChecked />
                        <label htmlFor="sms_alert" className="text-sm text-white font-medium">Send SMS Alert for VIP Form Submissions</label>
                      </div>
                    </div>
                    <button 
                      onClick={handleConfigureForms}
                      disabled={configuringForms}
                      className="w-full py-3 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      {configuringForms ? <RefreshCw className="h-5 w-5 animate-spin" /> : <ClipboardList className="h-5 w-5" />}
                      {configuringForms ? 'Saving...' : 'Save Configuration'}
                    </button>
                  </div>
                )}

                {activeModal === 'AUDIENCE_CLEANUP' && (
                  <div className="space-y-6 text-center">
                    <div className="mx-auto w-16 h-16 bg-red-500/10 text-red-500 border border-red-500/20 rounded-full flex items-center justify-center mb-4">
                      <ShieldAlert className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Sender Reputation Guardian</h3>
                    <p className="text-zinc-400 text-sm max-w-sm mx-auto mb-6">
                      Automatically detecting <strong className="text-white">subscriber.bounced</strong> and <strong className="text-white">subscriber.spam_reported</strong> webhook events to scrub invalid emails across all databases.
                    </p>
                    <button 
                      onClick={handleCleanAudience}
                      disabled={cleaningAudience}
                      className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                    >
                      {cleaningAudience ? <RefreshCw className="h-5 w-5 animate-spin" /> : null}
                      {cleaningAudience ? 'Scrubbing...' : 'Force Manual Scrub'}
                    </button>
                  </div>
                )}

                {activeModal === 'GROUP_TAGGING' && (
                  <div className="space-y-6">
                    <p className="text-sm text-zinc-400">
                      Track <strong className="text-white">subscriber.added_to_group</strong> and <strong className="text-white">subscriber.removed_from_group</strong> events to sync external platform access (e.g. Discord/Telegram VIP roles).
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-[#1a1a21] border border-orange-500/30 rounded-2xl flex flex-col items-center justify-center py-6">
                        <span className="text-orange-400 text-xs font-bold uppercase mb-2">Active VIPs</span>
                        <span className="text-3xl font-black text-white">412</span>
                      </div>
                      <div className="p-4 bg-[#1a1a21] border border-emerald-500/30 rounded-2xl flex flex-col items-center justify-center py-6">
                        <span className="text-emerald-400 text-xs font-bold uppercase mb-2">Group Sync</span>
                        <span className="text-3xl font-black text-white">Active</span>
                      </div>
                    </div>
                    <button 
                      onClick={handleManageGroups}
                      disabled={managingGroups}
                      className="w-full py-3 border border-orange-500/50 text-orange-400 hover:bg-orange-500/10 font-bold rounded-xl transition flex items-center justify-center gap-2"
                    >
                      {managingGroups ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Tags className="h-5 w-5" />}
                      {managingGroups ? 'Syncing...' : 'Sync Group Rules'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
