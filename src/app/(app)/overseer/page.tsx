"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, doc, updateDoc, query, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ArrowLeft, Globe, Banknote, CheckCircle2, Users, ExternalLink, 
  Terminal, Megaphone, ShieldCheck, LayoutTemplate, Briefcase,
  Activity, Zap, Loader2, MessageSquare, Send, ShieldAlert, Cpu,
  Server, HardDrive, Sparkles, Phone, Copy, CheckCheck, Package,
  ArrowUpRight, Share2, Layers, ArrowRight, RefreshCw
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

// Import Data for reference mapping
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

type TabState = "DEPLOYMENTS" | "CREATOR_ACCOUNTS" | "TOKEN_VAULT" | "SYSTEM_LOGS" | "ORDERS" | "OUTREACH_APPROVALS";

export default function AdminDashboardPage() {
  const { userData } = useAuth(); 
  const router = useRouter();
  const { play } = useSfx();
  
  const [activeTab, setActiveTab] = useState<TabState>("DEPLOYMENTS");
  const [clients, setClients] = useState<any[]>([]);
  const [vercelLinks, setVercelLinks] = useState<Record<string, string>>({});
  const [terminalLogs, setTerminalLogs] = useState<Record<string, string>>({});
  const [copiedPacketId, setCopiedPacketId] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // Outreach State
  const [drafts, setDrafts] = useState<any[]>([]);
  const [fetchingDrafts, setFetchingDrafts] = useState(false);

  useEffect(() => {
    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
    }, (err) => {
        console.warn("Firestore snapshot notice:", err);
        setLoading(false);
    });
    return () => unsubClients();
  }, []);

  // --- DERIVED STATES ---
  const pendingOrders = clients.filter(c => c.deployment?.paymentStatus === "pending_verification");
  const activeDeployments = clients.filter(c => {
     const ownedTpls = c.deployment?.ownedTemplates || [];
     const ownedMktg = c.deployment?.ownedMarketing || [];
     return ownedTpls.length > 0 || ownedMktg.length > 0 || !!c.deployment?.selectedTemplate;
  });
  const liveWebsites = clients.filter(c => c.websiteStatus === "live" && !!c.deployment?.vercelUrl);

  const fetchDrafts = async () => {
    setFetchingDrafts(true);
    try {
      const res = await fetch('/api/outreach/drafts');
      const data = await res.json();
      if (res.ok) setDrafts(data.drafts || []);
    } catch (e) {
      console.error(e);
    } finally {
      setFetchingDrafts(false);
    }
  };

  useEffect(() => {
    if (activeTab === "OUTREACH_APPROVALS") {
      fetchDrafts();
    }
  }, [activeTab]);

  // --- ACTIONS ---

  const handleVerifyOrder = async (client: any) => {
      play("success"); 
      setProcessing(client.id);
      
      try {
          await updateDoc(doc(db, "users", client.id), { 
              "deployment.paymentStatus": "verified",
              "websiteStatus": client.websiteStatus === "live" ? "live" : "building",
              "deployment.adminFeedback": `> [AMBER]: Handshake verified. Digital nodes unlocked in your Projects Hub.\n> [AMBER]: Next.js 16 container compiling.`
          });
          toast.success(`Payment verified. Assets unlocked for ${client.username || "Client"}.`);
      } catch (e) { toast.error("Verification Failed."); } 
      finally { setProcessing(null); }
  };

  const handleAdvanceMilestone = async (clientId: string, stepName: string, feedbackLog: string) => {
      play("click");
      setProcessing(`step_${clientId}`);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            "deployment.currentMilestone": stepName,
            "deployment.adminFeedback": `> [AMBER]: Milestone reached: ${stepName}.\n${feedbackLog}`
          });
          toast.success(`Milestone updated: ${stepName}`);
      } catch (e) { toast.error("Failed to update milestone."); }
      finally { setProcessing(null); }
  };

  const handleMarkWebsiteLive = async (client: any) => {
      const link = vercelLinks[client.id] || client.deployment?.vercelUrl;
      if (!link || !link.includes(".")) return toast.error("Provide a valid URL (e.g. https://brand.vercel.app)");

      play("success"); 
      setProcessing(client.id);
      const formattedUrl = link.startsWith("http") ? link : `https://${link}`;
      try {
          await updateDoc(doc(db, "users", client.id), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": formattedUrl,
            "deployment.adminFeedback": `> [AMBER]: Production deployment complete.\n> [AMBER]: Live Node active at [ ${formattedUrl} ]\n> [AMBER]: Global Edge CDN active.`
          });
          toast.success("WEBSITE IS NOW LIVE! Client dashboard updated.");
      } catch (e) { toast.error("Update failed."); } 
      finally { setProcessing(null); }
  };

  const handlePushTerminalLog = async (clientId: string) => {
      const log = terminalLogs[clientId];
      if (!log || !log.trim()) return toast.error("Log message cannot be empty.");

      play("success"); 
      setProcessing(`log_${clientId}`);
      try {
          const client = clients.find(c => c.id === clientId);
          const existingLog = client?.deployment?.adminFeedback || "";
          const newLog = `${existingLog}\n> [AMBER]: ${log}`;

          await updateDoc(doc(db, "users", clientId), { "deployment.adminFeedback": newLog });
          setTerminalLogs(prev => ({...prev, [clientId]: ""}));
          toast.success("LOG BROADCASTED TO CLIENT CONSOLE");
      } catch (e) { toast.error("Log push failed."); } 
      finally { setProcessing(null); }
  };

  const handleCopyDeployPacket = (client: any) => {
    play("click");
    const brand = client.deployment?.brandData || {};
    const payload = JSON.stringify({
      templateId: client.deployment?.selectedTemplate || "ai_agency",
      clientEmail: client.email,
      brandName: brand.name || "Client Brand",
      domain: brand.domain || "clientdomain.com",
      palette: brand.colors || "#6366f1",
      mission: brand.mission || "High conversion website",
      env: {
        NEXT_PUBLIC_BRAND_NAME: brand.name || "Client Brand",
        NEXT_PUBLIC_BRAND_DOMAIN: brand.domain || "clientdomain.com",
        NEXT_PUBLIC_BRAND_PALETTE: brand.colors || "#6366f1",
        NEXT_PUBLIC_WHATSAPP: "919638812047"
      }
    }, null, 2);

    navigator.clipboard.writeText(payload);
    setCopiedPacketId(client.id);
    toast.success("1-Click Vercel Deploy Packet Copied!");
    setTimeout(() => setCopiedPacketId(null), 2500);
  };

  const handleApproveOutreach = async (leadId: string, draftReply: string) => {
    play("success");
    setProcessing(`approve_${leadId}`);
    try {
      const res = await fetch('/api/outreach/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId, draftReply })
      });
      if (res.ok) {
        toast.success('Pushed to Execution Queue for stealth_actuator!');
        setDrafts(prev => prev.filter(d => d.id !== leadId));
      } else {
        toast.error('Failed to approve lead.');
      }
    } catch (e) {
      toast.error('Error approving lead.');
    } finally {
      setProcessing(null);
    }
  };

  return (
    <main className="h-screen w-full bg-[#08090e] text-slate-100 font-sans overflow-hidden flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none px-6 py-5 border-b border-white/[0.08] glass-panel">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="w-11 h-11 flex items-center justify-center glass-card hover:bg-white/[0.08] transition-all rounded-xl border border-white/10 shrink-0">
              <ArrowLeft size={18} className="text-slate-400 hover:text-white" />
            </Link>
            <div>
              <div className="flex items-center gap-2.5">
                <Terminal size={22} className="text-amber-400" />
                <h1 className="text-2xl font-extrabold text-white font-display tracking-tight leading-none">Overseer Command Console</h1>
                <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
                  AMBER DEV ENGINE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono">Automated 1-Click Vercel Provisioning, Client Telemetry & Deployment Dispatch</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center glass-card p-1 rounded-2xl border border-white/10 gap-1">
            <button 
              onClick={() => setActiveTab("OUTREACH_APPROVALS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5", activeTab === "OUTREACH_APPROVALS" ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              <Send size={13} />
              AI Outreach Queue
            </button>
            <button 
              onClick={() => setActiveTab("DEPLOYMENTS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer", activeTab === "DEPLOYMENTS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              Deployments ({activeDeployments.length})
            </button>
            <button 
              onClick={() => setActiveTab("CREATOR_ACCOUNTS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5", activeTab === "CREATOR_ACCOUNTS" ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              <Users size={13} />
              Creator Accounts (2)
            </button>
            <button 
              onClick={() => setActiveTab("TOKEN_VAULT")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5", activeTab === "TOKEN_VAULT" ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              <ShieldCheck size={13} />
              Token Vault (v1)
            </button>
            <button 
              onClick={() => setActiveTab("SYSTEM_LOGS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center gap-1.5", activeTab === "SYSTEM_LOGS" ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              <Activity size={13} />
              System Logs
            </button>
            <button 
              onClick={() => setActiveTab("ORDERS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer", activeTab === "ORDERS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              Orders ({pendingOrders.length})
            </button>
          </div>
        </div>
      </header>

      {/* 🖥️ MAIN CONSOLE STAGE */}
      <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
        <ScrollArea className="flex-1">
          <div className="max-w-7xl mx-auto p-6 md:p-10 pb-32 w-full space-y-8">
            
            {/* === TAB 1: PENDING ORDERS === */}
            {activeTab === "ORDERS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <h2 className="text-xl font-bold text-white font-display">Pending Payment Verifications</h2>
                  <span className="text-xs font-mono text-slate-400">{pendingOrders.length} In Queue</span>
                </div>

                {pendingOrders.length === 0 ? (
                  <div className="glass-card p-12 rounded-3xl text-center border border-white/[0.08]">
                    <CheckCircle2 size={40} className="text-emerald-400 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-white font-display mb-1">Queue Clear</h3>
                    <p className="text-xs text-slate-400 font-mono">All client payments and requests are verified.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pendingOrders.map((client) => (
                      <div key={client.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-lg text-white font-display">{client.deployment?.brandData?.name || client.username || "Client"}</h3>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">{client.email || "No Email"}</p>
                          </div>
                          <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-3 py-1 rounded-full text-[10px] font-bold font-mono">
                            PAYMENT PENDING
                          </span>
                        </div>

                        <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] text-xs font-mono text-slate-300 space-y-1">
                          <p>Selected Architecture: <span className="text-indigo-400 font-bold">{client.deployment?.selectedTemplate || "Standard"}</span></p>
                          <p>Target Domain: <span className="text-emerald-400">{client.deployment?.brandData?.domain || "Not Provided"}</span></p>
                        </div>

                        <Button 
                          onClick={() => handleVerifyOrder(client)}
                          disabled={processing === client.id}
                          className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                        >
                          {processing === client.id ? <Loader2 className="animate-spin" size={16} /> : <><CheckCircle2 size={16} className="mr-2" /> Verify & Unlock Node</>}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* === TAB 1.5: OUTREACH APPROVALS === */}
            {activeTab === "OUTREACH_APPROVALS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">AI Outreach Approval Queue</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Approve AI-drafted responses to push them to the stealth_actuator Python engine</p>
                  </div>
                  <button onClick={fetchDrafts} className="text-xs font-mono text-slate-400 hover:text-white border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
                    {fetchingDrafts ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
                    Refresh Queue
                  </button>
                </div>

                {drafts.length === 0 ? (
                  <div className="glass-card p-12 rounded-3xl text-center border border-white/[0.08]">
                    <Sparkles size={40} className="text-sky-400 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-white font-display mb-1">Queue Empty</h3>
                    <p className="text-xs text-slate-400 font-mono">No pending AI outreach drafts. The python stealth_collector is hunting.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6">
                    {drafts.map((draft) => (
                      <div key={draft.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4 shadow-xl">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase">
                                {draft.source}
                              </span>
                              <h3 className="font-bold text-lg text-white font-display">Intent Score: {draft.intentScore}/10</h3>
                            </div>
                            <p className="text-xs text-slate-400 font-mono mt-1">Topic: {draft.topic}</p>
                          </div>
                          <a href={draft.postUrl} target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300">
                            <ExternalLink size={16} />
                          </a>
                        </div>

                        <div className="p-4 bg-black/40 rounded-2xl border border-white/[0.06] text-xs font-mono text-slate-300 space-y-2">
                          <p className="text-slate-500 font-bold mb-1">Original Post ({draft.authorId}):</p>
                          <p className="line-clamp-3">{draft.content}</p>
                        </div>
                        
                        <div className="p-4 bg-[#080d14] rounded-2xl border border-sky-500/20 text-xs font-mono text-sky-100 space-y-2">
                          <p className="text-sky-400 font-bold mb-1 flex items-center gap-1.5"><Sparkles size={12}/> AI Drafted Reply:</p>
                          <textarea 
                            className="w-full bg-black/30 border border-white/10 rounded-lg p-3 min-h-[80px] focus:outline-none focus:border-sky-500 text-sky-50"
                            defaultValue={draft.draftReply}
                            id={`draft-${draft.id}`}
                          />
                        </div>

                        <Button 
                          onClick={() => {
                            const val = (document.getElementById(`draft-${draft.id}`) as HTMLTextAreaElement).value;
                            handleApproveOutreach(draft.id, val);
                          }}
                          disabled={processing === `approve_${draft.id}`}
                          className="w-full h-11 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer"
                        >
                          {processing === `approve_${draft.id}` ? <Loader2 className="animate-spin" size={16} /> : <><Send size={16} className="mr-2" /> Approve & Dispatch to Actuator</>}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* === TAB 2: AUTOMATED 1-CLICK DEPLOYMENT ENGINE === */}
            {activeTab === "DEPLOYMENTS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">Automated Provisioning & Vercel Dispatcher</h2>
                    <p className="text-xs text-slate-400 mt-0.5">1-Click deploy packet generation, live URL injection, and WhatsApp client notification</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">{activeDeployments.length} Active Nodes</span>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {activeDeployments.map((client) => {
                    const brand = client.deployment?.brandData || {};
                    const isLive = client.websiteStatus === "live" && !!client.deployment?.vercelUrl;
                    
                    return (
                      <div key={client.id} className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 space-y-6 shadow-xl">
                        
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/[0.08] pb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-extrabold text-white font-display">{brand.name || client.username}</span>
                              {isLive ? (
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
                                  LIVE NODE
                                </span>
                              ) : (
                                <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
                                  BUILD IN PROGRESS
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 font-mono mt-1">
                              Domain: <span className="text-emerald-400 font-bold">{brand.domain || "customdomain.com"}</span> • Template: <span className="text-indigo-400 font-bold">{client.deployment?.selectedTemplate || "ai_agency"}</span>
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {/* 1-Click Copy Deploy Packet */}
                            <Button 
                              onClick={() => handleCopyDeployPacket(client)}
                              className="h-10 px-4 bg-white/[0.06] hover:bg-white/[0.1] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                            >
                              {copiedPacketId === client.id ? <><CheckCheck size={14} className="text-emerald-400" /> Packet Copied</> : <><Copy size={14} /> Copy Deploy Packet</>}
                            </Button>

                            {/* 1-Click WhatsApp Client Dispatch */}
                            <a
                              href={`https://wa.me/919638812047?text=Hi%20${brand.name || client.username}!%20🎉%20Your%20custom%20website%20is%20now%20live%20at%20${client.deployment?.vercelUrl || "your%20domain"}!`}
                              target="_blank"
                              rel="noreferrer"
                              className="h-10 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md"
                            >
                              <Phone size={14} /> WhatsApp Client
                            </a>
                          </div>
                        </div>

                        {/* Automated Milestone Advancement Row */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Advance Client Milestone:</span>
                          <div className="flex flex-wrap gap-2">
                            {[
                              { label: "1. Brand Captured", log: "Brand specs locked & verified." },
                              { label: "2. SSR Compiling", log: "Compiling Next.js 16 container on AWS/Vercel." },
                              { label: "3. DNS Handshake", log: "Configuring Cloudflare DNS & SSL certificates." },
                              { label: "4. Live Broadcast", log: "Global Edge CDN active & indexed." },
                            ].map((m, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleAdvanceMilestone(client.id, m.label, m.log)}
                                className="px-3.5 py-1.5 rounded-xl bg-white/[0.03] hover:bg-indigo-600/30 border border-white/[0.08] hover:border-indigo-500 text-slate-300 hover:text-white font-mono text-xs transition-all cursor-pointer"
                              >
                                ⚡ {m.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Live Vercel URL Injection Form */}
                        <div className="p-5 bg-[#050609] rounded-2xl border border-white/[0.08] space-y-4">
                          <div className="flex flex-col sm:flex-row gap-3 items-center">
                            <div className="flex-1 w-full">
                              <label className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-1.5">
                                Production Vercel / Domain URL
                              </label>
                              <Input 
                                value={vercelLinks[client.id] || client.deployment?.vercelUrl || ""}
                                onChange={(e) => setVercelLinks({...vercelLinks, [client.id]: e.target.value})}
                                placeholder="https://client-brand.vercel.app" 
                                className="h-11 bg-black border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500 px-4"
                              />
                            </div>
                            <Button 
                              onClick={() => handleMarkWebsiteLive(client)}
                              disabled={processing === client.id}
                              className="w-full sm:w-auto h-11 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg mt-0 sm:mt-5 cursor-pointer"
                            >
                              {processing === client.id ? <Loader2 className="animate-spin" size={16} /> : <><Globe size={16} className="mr-2" /> Publish Live Website</>}
                            </Button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            )}


            {/* === TAB: CREATOR ACCOUNTS === */}
            {activeTab === "CREATOR_ACCOUNTS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">Creator Distribution Roster</h2>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Active profiles configured for Multi-Platform Syndication & Co-Author Drops</p>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    2 Active Profiles
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Amber Card */}
                  <div className="glass-card p-6 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#111115] via-[#161622] to-violet-950/20 space-y-5 shadow-2xl">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-white text-base shadow-lg shadow-violet-600/30">
                          AM
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-extrabold text-white font-display">Amber</h3>
                            <span className="rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 text-[10px] font-bold font-mono">
                              OWNER / TECH LEAD
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 font-mono">@st33ngy_n33ga &bull; usr_amber_owner</p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Full Access
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1 font-mono">
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">Instagram</p>
                        <p className="text-emerald-400 font-bold mt-0.5">Live Sync</p>
                      </div>
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">Facebook</p>
                        <p className="text-indigo-400 font-bold mt-0.5">Shining Tarot</p>
                      </div>
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">Token Vault</p>
                        <p className="text-violet-400 font-bold mt-0.5">Keyring v1</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Link
                        href="/publishing"
                        className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs text-center shadow-lg transition"
                      >
                        Open Publishing Studio
                      </Link>
                      <Link
                        href="/analytics/algo-matrix"
                        className="py-2.5 px-4 rounded-xl border border-white/10 hover:border-violet-500/50 bg-black/40 text-zinc-300 hover:text-white font-bold text-xs transition"
                      >
                        Algo-Matrix
                      </Link>
                    </div>
                  </div>

                  {/* Naina Card */}
                  <div className="glass-card p-6 rounded-3xl border border-pink-500/30 bg-gradient-to-br from-[#111115] via-[#1a141e] to-pink-950/20 space-y-5 shadow-2xl">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center font-bold text-white text-base shadow-lg shadow-pink-600/30">
                          NA
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-extrabold text-white font-display">Naina</h3>
                            <span className="rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 px-2 py-0.5 text-[10px] font-bold font-mono">
                              CREATOR / TESTER
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 font-mono">@naina_850k &bull; 850k+ Reach</p>
                        </div>
                      </div>
                      <span className="flex items-center gap-1.5 text-[10px] font-mono text-pink-400 font-semibold bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-pink-400 animate-pulse" />
                        Meta Verified
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1 font-mono">
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">Distribution</p>
                        <p className="text-pink-400 font-bold mt-0.5">850k Follows</p>
                      </div>
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">Collab Reel</p>
                        <p className="text-emerald-400 font-bold mt-0.5">Ready</p>
                      </div>
                      <div className="bg-black/40 border border-white/5 p-2.5 rounded-xl">
                        <p className="text-[10px] text-zinc-500">VIP Funnel</p>
                        <p className="text-cyan-400 font-bold mt-0.5">/vip/naina</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Link
                        href="/naina"
                        className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white font-bold text-xs text-center shadow-lg transition"
                      >
                        Naina Creator Portal
                      </Link>
                      <Link
                        href="/vip/naina"
                        className="py-2.5 px-4 rounded-xl border border-white/10 hover:border-pink-500/50 bg-black/40 text-zinc-300 hover:text-white font-bold text-xs transition"
                      >
                        VIP Gateway
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* === TAB: TOKEN VAULT === */}
            {activeTab === "TOKEN_VAULT" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">AES-256-GCM Token Vault</h2>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Encrypted Credential Isolation for Meta App ID 861417216100392</p>
                  </div>
                  <Link
                    href="/settings/connections"
                    className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3.5 py-1.5 rounded-xl border border-emerald-500/30 transition"
                  >
                    <ExternalLink size={13} />
                    Open Connection Matrix
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Active Keyring</p>
                    <p className="text-lg font-bold text-white font-mono flex items-center gap-2">
                      <ShieldCheck size={18} className="text-emerald-400" />
                      Keyring v1 (AES-GCM)
                    </p>
                    <p className="text-xs text-zinc-500">Strict 256-bit authenticated encryption with IV & auth tag.</p>
                  </div>
                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Token Rotation Cycle</p>
                    <p className="text-lg font-bold text-white font-mono flex items-center gap-2">
                      <Activity size={18} className="text-violet-400" />
                      60-Day Auto Refresh
                    </p>
                    <p className="text-xs text-zinc-500">Supervised by background worker /api/cron/refresh-tokens.</p>
                  </div>
                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-2">
                    <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Compliance SLA</p>
                    <p className="text-lg font-bold text-white font-mono flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-cyan-400" />
                      GDPR / CCPA Active
                    </p>
                    <p className="text-xs text-zinc-500">Signed HMAC verification enabled on /api/data-deletion.</p>
                  </div>
                </div>
              </div>
            )}

            {/* === TAB: SYSTEM LOGS === */}
            {activeTab === "SYSTEM_LOGS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">System Diagnostics & Log Hub</h2>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Stream audit logs across Ingress Fortresses, Publishing Jobs, and AI Workflows</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/system/webhooks"
                      className="text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/30 transition"
                    >
                      Webhook Fortress
                    </Link>
                    <Link
                      href="/system/logs"
                      className="text-xs font-bold text-violet-400 bg-violet-500/10 hover:bg-violet-500/20 px-3 py-1.5 rounded-xl border border-violet-500/30 transition"
                    >
                      Real-Time Logs
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white font-display">Ingress Fortresses</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">LIVE</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                      HMAC-SHA256 timingSafeEqual signatures validated on Instagram, Facebook, and WhatsApp webhooks.
                    </p>
                    <Link href="/system/webhooks" className="text-xs text-violet-400 hover:text-violet-300 font-bold flex items-center gap-1">
                      Inspect Queue Stream <ArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white font-display">Cron Schedulers</span>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">HEALTHY</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                      Automated 5-minute queue drainer & 24h token rotation running under PM2 process supervision.
                    </p>
                    <Link href="/system/check/all" className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1">
                      Run 90-Item Check <ArrowRight size={12} />
                    </Link>
                  </div>

                  <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white font-display">Compliance Center</span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">VERIFIED</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                      Zero-auth public compliance endpoints active on /privacy, /terms, and /data-deletion/status.
                    </p>
                    <Link href="/data-deletion/status?code=SWYTCH-DEL-test" className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1">
                      Test Compliance SLA <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            )}

          </div>
        </ScrollArea>
      </div>
    </main>
  );
}