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
  Server, HardDrive
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TransitionLink } from "@/components/ui/transition-link";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

// Import Data for reference mapping
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

type TabState = "ORDERS" | "WEBSITES" | "COMMS" | "CLIENTS";

export default function AdminDashboardPage() {
  const { userData, loading: authLoading } = useAuth(); 
  const router = useRouter();
  const { play } = useSfx();
  
  const [activeTab, setActiveTab] = useState<TabState>("ORDERS");
  const [clients, setClients] = useState<any[]>([]);
  const [vercelLinks, setVercelLinks] = useState<Record<string, string>>({});
  const [terminalLogs, setTerminalLogs] = useState<Record<string, string>>({});
  
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // SECURE ADMIN CHECK (Amber)
  const isOverseer = userData?.email === "iznoatwork@gmail.com"; 

  useEffect(() => {
    if (!authLoading) {
      if (!userData) router.push("/auth/login");
      else if (!isOverseer) {
        play("error"); 
        toast.error("Access Denied. Admin Privileges Required."); 
        router.push("/dashboard");
      }
    }
  }, [isOverseer, authLoading, router, userData, play]);

  useEffect(() => {
    if (!isOverseer) return;
    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    setLoading(false);
    return () => unsubClients();
  }, [isOverseer]);

  // --- SAFE DERIVED STATES (Preventing undefined length crashes) ---
  const pendingOrders = clients.filter(c => c.deployment?.paymentStatus === "pending_verification");
  const pendingWebsites = clients.filter(c => {
     const ownedTpls = c.deployment?.ownedTemplates || [];
     const ownedMktg = c.deployment?.ownedMarketing || [];
     const hasBase = ownedTpls.length > 0 || ownedMktg.length > 0;
     return hasBase && c.websiteStatus !== "live";
  });
  const clientsWithComms = clients.filter(c => c.deployment);

  // --- ACTIONS ---
  const handleVerifyOrder = async (client: any) => {
      if (!confirm(`Verify Payment & Unlock Assets for: ${client.deployment?.brandData?.name || client.username}?`)) return;
      play("success"); setProcessing(client.id);
      
      try {
          await updateDoc(doc(db, "users", client.id), { 
              "deployment.paymentStatus": "verified",
              "websiteStatus": client.websiteStatus === "live" ? "live" : "building",
              "deployment.adminFeedback": `> [AMBER]: Payment verified. Security handshake complete.\n> [AMBER]: Payload decrypted and assets added to your Projects.\n> [AMBER]: Integrating source code into your repository now.`
          });
          toast.success(`Payment Verified. Client assets unlocked.`);
      } catch (e) { toast.error("Verification Failed."); } 
      finally { setProcessing(null); }
  };

  const handleMarkWebsiteLive = async (clientId: string) => {
      const link = vercelLinks[clientId];
      if (!link || !link.includes(".")) return toast.error("Provide a valid URL.");

      play("success"); setProcessing(clientId);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": link,
            "deployment.adminFeedback": `> [AMBER]: Build compilation successful. Zero errors.\n> [AMBER]: Live Node established at [ ${link} ]\n> [AMBER]: Systems are fully operational.`
          });
          toast.success("Protocol: LIVE. Client notified.");
      } catch (e) { toast.error("Update failed."); } 
      finally { setProcessing(null); }
  };

  const handlePushTerminalLog = async (clientId: string) => {
      const log = terminalLogs[clientId];
      if (!log) return toast.error("Log cannot be empty.");

      play("success"); setProcessing(`log_${clientId}`);
      try {
          const client = clients.find(c => c.id === clientId);
          const existingLog = client?.deployment?.adminFeedback || "";
          const newLog = `${existingLog}\n> [AMBER]: ${log}`;

          await updateDoc(doc(db, "users", clientId), { "deployment.adminFeedback": newLog });
          setTerminalLogs(prev => ({...prev, [clientId]: ""}));
          toast.success("Log pushed to client terminal.");
      } catch (e) { toast.error("Log push failed."); } 
      finally { setProcessing(null); }
  };

  // --- CINEMATIC LOADING STATE ---
  if (authLoading || (!isOverseer && !loading)) {
      return (
        <div className="flex flex-col h-screen items-center justify-center bg-[#050505] font-mono selection:bg-amber-500/30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.05)_0%,transparent_50%)] pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center p-8">
            <ShieldAlert className="h-12 w-12 text-amber-500 mb-6 animate-pulse" />
            <div className="flex items-center gap-3 text-amber-500 text-xs font-black tracking-widest uppercase mb-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Verifying Overseer Credentials
            </div>
            <div className="text-zinc-600 text-[10px] uppercase tracking-widest mt-4">Level 4 Clearance Required</div>
          </div>
        </div>
      );
  }

  return (
    <main className="relative min-h-screen bg-[#050505] text-zinc-400 font-sans flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />

      {/* ─── STICKY HEADER ─── */}
      <header className="relative z-50 flex-none border-b border-white/[0.05] bg-[#0A0B0E]/80 backdrop-blur-2xl">
        <div className="px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-7xl mx-auto w-full">
          <TransitionLink href="/dashboard" className="group flex items-center gap-4">
            <div className="w-12 h-12 border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <ArrowLeft size={20} className="text-emerald-400 group-hover:text-emerald-300 transition-colors" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase italic">Admin_Overseer</h1>
              <p className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest mt-1 flex items-center gap-1.5">
                <ShieldCheck size={12} /> Root Access Active (Amber)
              </p>
            </div>
          </TransitionLink>

          <div className="flex items-center gap-3 flex-wrap font-mono">
              <div className="bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-lg flex items-center gap-3 shadow-inner">
                  <Banknote size={16} className="text-orange-400" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-orange-500/70 uppercase font-black tracking-widest leading-none">Pending Funds</span>
                    <span className="text-xs text-orange-400 uppercase font-black leading-none mt-1">{pendingOrders.length} Invoices</span>
                  </div>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-lg flex items-center gap-3 shadow-inner">
                  <Server size={16} className="text-indigo-400" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-indigo-500/70 uppercase font-black tracking-widest leading-none">Active Builds</span>
                    <span className="text-xs text-indigo-400 uppercase font-black leading-none mt-1">{pendingWebsites.length} Nodes</span>
                  </div>
              </div>
          </div>
        </div>

        {/* ─── NAVIGATION TABS ─── */}
        <div className="flex max-w-7xl mx-auto w-full px-6">
          {(["ORDERS", "WEBSITES", "COMMS", "CLIENTS"] as TabState[]).map((tab) => (
            <button 
              key={tab} onClick={() => setActiveTab(tab)} 
              className={cn(
                "flex-1 py-4 text-xs font-black font-mono tracking-[0.15em] transition-all border-b-2 uppercase", 
                activeTab === tab 
                  ? "bg-white/[0.02] text-emerald-400 border-emerald-500 shadow-[inset_0_-20px_20px_-20px_rgba(16,185,129,0.2)]" 
                  : "text-zinc-600 border-transparent hover:text-zinc-400 hover:bg-white/[0.01]"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* ─── MAIN CONTENT AREA ─── */}
      <div className="relative z-40 flex-1 p-6 overflow-hidden">
        <ScrollArea className="h-full pr-4 max-w-7xl mx-auto w-full">
            
            {/* === TAB 1: NEW ORDERS (Payments) === */}
            {activeTab === "ORDERS" && (
                <div className="space-y-6 animate-in fade-in duration-500 pb-20">
                    <h2 className="text-xs font-black font-mono text-zinc-500 mb-6 flex items-center gap-2 uppercase tracking-widest border-b border-white/5 pb-4">
                      <Terminal size={16} className="text-orange-500" /> Pending_Payment_Verification
                    </h2>
                    
                    {pendingOrders.length === 0 && (
                      <div className="text-zinc-600 font-mono text-xs uppercase p-16 flex flex-col items-center justify-center border border-white/5 rounded-2xl border-dashed bg-black/50">
                        <CheckCircle2 size={32} className="text-emerald-500/50 mb-4" />
                        System Clear. No Pending Invoices.
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 gap-4">
                      {pendingOrders.map(c => {
                          const tpls = c.deployment?.ownedTemplates || [];
                          const comps = c.deployment?.ownedComponents || [];
                          const pbs = c.deployment?.ownedPlaybooks || [];
                          
                          return (
                            <div key={c.id} className="bg-[#0A0B0E] border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-orange-500/40 transition-all shadow-lg hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                      <div className="w-10 h-10 rounded-full bg-[#121212] border border-white/10 flex items-center justify-center font-black text-white uppercase">{c.username?.charAt(0) || "U"}</div>
                                      <div>
                                        <h3 className="text-xl font-black text-white uppercase tracking-tight">{c.deployment?.brandData?.name || c.username}</h3>
                                        <p className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">{c.email} {c.instagramHandle ? ` // IG: @${c.instagramHandle}` : ''}</p>
                                      </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-2 mt-4">
                                       {tpls.map((id:string) => <span key={id} className="text-[9px] font-black font-mono text-zinc-300 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-md uppercase tracking-widest shadow-inner">ARC: {NICHE_DATA[id]?.label || id}</span>)}
                                       {comps.map((id:string) => <span key={id} className="text-[9px] font-black font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md uppercase tracking-widest shadow-inner">UI: {id}</span>)}
                                       {pbs.map((id:string) => <span key={id} className="text-[9px] font-black font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-md uppercase tracking-widest shadow-inner">BK: {id}</span>)}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-3 shrink-0">
                                  <div className="text-[10px] font-mono bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-widest animate-pulse font-black flex items-center gap-2">
                                    <Activity size={12}/> Verify_Funds
                                  </div>
                                  <Button onClick={() => handleVerifyOrder(c)} disabled={processing === c.id} className="h-12 px-8 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-[10px] rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:scale-105">
                                      {processing === c.id ? <Loader2 className="animate-spin" size={16} /> : "Verify Payment & Unlock"}
                                  </Button>
                                </div>
                            </div>
                          );
                      })}
                    </div>
                </div>
            )}

            {/* === TAB 2: ACTIVE BUILDS === */}
            {activeTab === "WEBSITES" && (
                <div className="space-y-6 animate-in fade-in duration-500 pb-20">
                    <h2 className="text-xs font-black font-mono text-zinc-500 mb-6 flex items-center gap-2 uppercase tracking-widest border-b border-white/5 pb-4">
                      <Globe size={16} className="text-indigo-500" /> Active_Compilation_Pipeline
                    </h2>
                    
                    {pendingWebsites.length === 0 && (
                      <div className="text-zinc-600 font-mono text-xs uppercase p-16 flex flex-col items-center justify-center border border-white/5 rounded-2xl border-dashed bg-black/50">
                        <CheckCircle2 size={32} className="text-emerald-500/50 mb-4" />
                        Pipeline Empty. All Frameworks Compiled.
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 gap-4">
                    {pendingWebsites.map(c => (
                        <div key={c.id} className="bg-[#0A0B0E] border border-white/10 p-6 sm:p-8 rounded-2xl space-y-6 shadow-lg hover:border-indigo-500/30 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center shadow-inner">
                                        <HardDrive size={20} className="text-indigo-400" />
                                      </div>
                                      <div>
                                        <h3 className="text-xl font-black text-white uppercase tracking-tight">{c.deployment?.brandData?.name || c.username}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                          <div className="w-2 h-2 rounded-full border border-white/20 animate-pulse" style={{backgroundColor: c.deployment?.brandData?.colors || '#6366f1'}}/>
                                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Brand Color Target</span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="font-mono text-[10px] text-zinc-400 mt-6 flex flex-col gap-2 uppercase tracking-widest bg-black p-4 rounded-xl border border-white/5">
                                      <div className="flex items-center justify-between"><span className="text-zinc-600">Core Architecture:</span> <span className="text-emerald-400">{c.deployment?.ownedTemplates?.[0] ? NICHE_DATA[c.deployment.ownedTemplates[0]]?.label : "N/A"}</span></div>
                                      <div className="flex items-center justify-between"><span className="text-zinc-600">Requested Domain:</span> <span className="text-cyan-400">{c.deployment?.brandData?.domain || "Pending DNS"}</span></div>
                                    </div>
                                </div>
                                <div className="text-right shrink-0 bg-black border border-white/10 px-5 py-3 rounded-xl shadow-inner">
                                  <div className="text-[9px] font-mono font-black text-zinc-600 uppercase tracking-widest mb-1">Init Timestamp</div>
                                  <div className="text-sm font-mono font-bold text-white">{new Date(c.deployment?.startTime).toLocaleString()}</div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/5">
                                <div className="relative flex-1">
                                  <div className="absolute inset-y-0 left-4 flex items-center text-indigo-500 font-mono text-sm font-bold">{`>`}</div>
                                  <Input 
                                    placeholder="Paste Production Vercel URL..." 
                                    className="w-full bg-[#050505] border-white/10 text-indigo-400 font-mono text-xs h-14 pl-10 rounded-xl focus:border-indigo-500/50 shadow-inner" 
                                    value={vercelLinks[c.id] || ""} 
                                    onChange={(e) => setVercelLinks({...vercelLinks, [c.id]: e.target.value})} 
                                  />
                                </div>
                                <Button onClick={() => handleMarkWebsiteLive(c.id)} disabled={processing === c.id} className="h-14 px-8 bg-indigo-500/10 hover:bg-indigo-500 hover:text-black text-indigo-400 border border-indigo-500/30 font-black uppercase tracking-widest text-[10px] rounded-xl transition-all">
                                    {processing === c.id ? <Loader2 className="animate-spin" size={16} /> : "Set_Live_Protocol"}
                                </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 3: COMMS & LOGS === */}
            {activeTab === "COMMS" && (
                <div className="space-y-6 animate-in fade-in duration-500 pb-20">
                    <h2 className="text-xs font-black font-mono text-zinc-500 mb-6 flex items-center gap-2 uppercase tracking-widest border-b border-white/5 pb-4">
                      <MessageSquare size={16} className="text-emerald-500" /> Direct_Terminal_Access
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-6">
                    {clientsWithComms.map(c => (
                        <div key={c.id} className="bg-[#0A0B0E] border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col lg:flex-row gap-8 shadow-lg">
                            <div className="w-full lg:w-1/3 flex flex-col">
                               <div className="flex items-center gap-3 mb-4">
                                 <div className="w-10 h-10 bg-black border border-white/10 rounded-full flex items-center justify-center font-black text-white">{c.username?.charAt(0) || "U"}</div>
                                 <div>
                                   <h3 className="text-lg font-black text-white uppercase tracking-tight">{c.deployment?.brandData?.name || c.username}</h3>
                                   <p className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">{c.email}</p>
                                 </div>
                               </div>
                               <div className="flex-1 bg-[#050505] border border-white/5 p-4 rounded-xl overflow-y-auto font-mono text-[10px] text-zinc-400 whitespace-pre-wrap shadow-inner relative min-h-[150px]">
                                 <div className="sticky top-0 bg-[#050505] pb-2 text-emerald-500/50 mb-2 border-b border-white/5">// CURRENT LIVE TERMINAL LOG:</div>
                                 {c.deployment?.adminFeedback || "No logs outputted yet."}
                               </div>
                            </div>
                            
                            <div className="w-full lg:w-2/3 flex flex-col gap-4 justify-end">
                               <div className="relative w-full h-full min-h-[150px]">
                                 <div className="absolute top-4 left-4 text-emerald-500 font-mono font-bold">{`root@amber:~#`}</div>
                                 <textarea 
                                   placeholder="Type manual log or message to push..." 
                                   className="w-full h-full bg-[#050505] border border-white/10 rounded-xl pt-10 px-4 pb-4 text-sm text-emerald-400 font-mono focus:border-emerald-500/50 outline-none resize-none shadow-inner leading-relaxed placeholder:text-emerald-900/40"
                                   value={terminalLogs[c.id] || ""}
                                   onChange={(e) => setTerminalLogs({...terminalLogs, [c.id]: e.target.value})}
                                 />
                               </div>
                               <Button onClick={() => handlePushTerminalLog(c.id)} disabled={processing === `log_${c.id}`} className="self-end bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase tracking-widest text-[10px] h-12 px-8 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:scale-105 transition-all">
                                 {processing === `log_${c.id}` ? <Loader2 className="animate-spin" size={16} /> : <><Send size={14} className="mr-2"/> Push to Terminal</>}
                               </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 4: CLIENTS === */}
            {activeTab === "CLIENTS" && (
                <div className="space-y-6 animate-in fade-in duration-500 pb-20">
                  <h2 className="text-xs font-black font-mono text-zinc-500 mb-6 flex items-center gap-2 uppercase tracking-widest border-b border-white/5 pb-4">
                    <Users size={16} className="text-cyan-500" /> Database_Registry
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {clients.map(c => (
                        <div key={c.id} className="bg-[#0A0B0E] border border-white/10 p-6 rounded-2xl flex flex-col shadow-lg hover:border-white/20 transition-colors">
                            <div className="flex items-start gap-4 mb-6">
                              <div className="w-12 h-12 bg-black border border-white/10 rounded-xl flex items-center justify-center shrink-0 shadow-inner">
                                <Users className="text-zinc-600" size={20} />
                              </div>
                              <div className="overflow-hidden w-full pt-1">
                                <h3 className="text-base font-black text-white truncate uppercase tracking-tight">{c.deployment?.brandData?.name || c.username}</h3>
                                <p className="text-[10px] font-mono text-zinc-500 truncate tracking-widest">{c.email}</p>
                              </div>
                            </div>
                            <div className="bg-[#050505] p-4 rounded-xl border border-white/5 mt-auto shadow-inner flex items-center justify-between">
                                <span className="block text-[9px] font-black font-mono text-zinc-600 uppercase tracking-widest">Node Status</span>
                                <div className={cn("font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border", c.websiteStatus === "live" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-orange-500/10 text-orange-400 border-orange-500/20")}>
                                  {c.websiteStatus === "live" ? "ONLINE" : "PENDING"}
                                </div>
                            </div>
                        </div>
                      ))}
                  </div>
                </div>
            )}

        </ScrollArea>
      </div>
    </main>
  );
}