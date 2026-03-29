"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, doc, updateDoc, query, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ArrowLeft, Globe, Banknote, CheckCircle2, Users, ExternalLink, 
  Terminal, Megaphone, ShieldCheck, LayoutTemplate, Briefcase,
  Activity, Zap, Loader2, MessageSquare, Send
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

export default function AdminDashboardPage() {
  const { userData, loading: authLoading } = useAuth(); 
  const router = useRouter();
  const { play } = useSfx();
  
  const [activeTab, setActiveTab] = useState<"ORDERS" | "WEBSITES" | "COMMS" | "CLIENTS">("ORDERS");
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
        play("error"); toast.error("Access Denied. Admin Privileges Required."); router.push("/dashboard");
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

  // --- DERIVED STATES ---
  const pendingOrders = clients.filter(c => c.deployment?.paymentStatus === "pending_verification");
  const pendingWebsites = clients.filter(c => {
     const hasBase = (c.deployment?.ownedTemplates?.length > 0) || (c.deployment?.ownedMarketing?.length > 0);
     return hasBase && c.websiteStatus !== "live";
  });
  const clientsWithComms = clients.filter(c => c.deployment); // For the comms tab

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

  if (authLoading || (!isOverseer && !loading)) {
      return <div className="flex h-screen items-center justify-center bg-[#050505] font-mono text-zinc-500 text-xs tracking-widest uppercase"><Loader2 className="mr-3 h-4 w-4 animate-spin" /> Authorizing Admin...</div>;
  }

  return (
    <main className="relative min-h-screen bg-[#050505] text-zinc-400 font-sans flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />

      <header className="relative z-50 flex-none border-b border-white/[0.05] bg-[#0A0B0E]/80 backdrop-blur-2xl">
        <div className="px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 max-w-7xl mx-auto w-full">
          <TransitionLink href="/dashboard" className="group flex items-center gap-4">
            <div className="w-10 h-10 border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all rounded-lg">
              <ArrowLeft size={18} className="text-emerald-500 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div>
              <h1 className="text-xl font-medium text-white tracking-tight">Admin_Overseer</h1>
              <p className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest mt-1 flex items-center gap-1.5"><ShieldCheck size={10} /> Root Access Active (Amber)</p>
            </div>
          </TransitionLink>

          <div className="flex items-center gap-3 flex-wrap font-mono">
              <div className="bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-md flex items-center gap-2">
                  <Banknote size={14} className="text-orange-400" />
                  <span className="text-[10px] text-orange-400 uppercase font-medium">{pendingOrders.length} Pending Payments</span>
              </div>
              <div className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-md flex items-center gap-2">
                  <Globe size={14} className="text-indigo-400" />
                  <span className="text-[10px] text-indigo-400 uppercase font-medium">{pendingWebsites.length} Active Builds</span>
              </div>
          </div>
        </div>

        <div className="flex max-w-7xl mx-auto w-full px-6">
          {["ORDERS", "WEBSITES", "COMMS", "CLIENTS"].map((tab) => (
            <button 
              key={tab} onClick={() => setActiveTab(tab as any)} 
              className={cn("flex-1 py-4 text-[10px] font-mono tracking-[0.2em] transition-all border-b", activeTab === tab ? "bg-white/[0.02] text-white border-emerald-500 shadow-[inset_0_-1px_10px_rgba(16,185,129,0.1)]" : "text-zinc-600 border-transparent hover:text-zinc-300")}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="relative z-40 flex-1 p-6 overflow-hidden">
        <ScrollArea className="h-full pr-4 max-w-7xl mx-auto w-full">
            
            {/* === TAB 1: NEW ORDERS (Payments) === */}
            {activeTab === "ORDERS" && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-sm font-mono text-zinc-500 mb-4 flex items-center gap-2 uppercase tracking-widest"><Terminal size={14} className="text-orange-500" /> Pending_Payment_Verification</h2>
                    {pendingOrders.length === 0 && <div className="text-zinc-600 font-mono text-[10px] uppercase p-12 text-center border border-white/5 rounded-xl border-dashed">System Clear. No Pending Invoices.</div>}
                    
                    <div className="grid grid-cols-1 gap-4">
                      {pendingOrders.map(c => {
                          const tpls = c.deployment?.ownedTemplates || [];
                          const comps = c.deployment?.ownedComponents || [];
                          const pbs = c.deployment?.ownedPlaybooks || [];
                          
                          return (
                            <div key={c.id} className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-emerald-500/30 transition-all">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                      <h3 className="text-lg font-medium text-white">{c.deployment?.brandData?.name || c.username}</h3>
                                      <div className="text-[9px] font-mono bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded border border-orange-500/20 uppercase tracking-widest animate-pulse">Verify_Funds</div>
                                    </div>
                                    <p className="text-xs font-mono text-zinc-600 mb-4 tracking-tighter">{c.email} {c.instagramHandle ? ` // IG: ${c.instagramHandle}` : ''}</p>
                                    
                                    <div className="flex flex-wrap gap-2 mt-2">
                                       {tpls.map((id:string) => <span key={id} className="text-[9px] font-mono text-zinc-300 bg-white/[0.03] border border-white/[0.08] px-2 py-1 rounded">ARC: {NICHE_DATA[id]?.label || id}</span>)}
                                       {comps.map((id:string) => <span key={id} className="text-[9px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-1 rounded">UI: {id}</span>)}
                                       {pbs.map((id:string) => <span key={id} className="text-[9px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-1 rounded">BK: {id}</span>)}
                                    </div>
                                </div>
                                <Button onClick={() => handleVerifyOrder(c)} disabled={processing === c.id} className="h-12 px-6 bg-emerald-500 hover:bg-emerald-600 text-black font-bold uppercase tracking-widest text-[10px] rounded-lg shrink-0">
                                    {processing === c.id ? "Processing..." : "Verify Payment & Unlock"}
                                </Button>
                            </div>
                          );
                      })}
                    </div>
                </div>
            )}

            {/* === TAB 2: ACTIVE BUILDS === */}
            {activeTab === "WEBSITES" && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-sm font-mono text-zinc-500 mb-4 flex items-center gap-2 uppercase tracking-widest"><Globe size={14} className="text-indigo-500" /> Active_Compilation_Pipeline</h2>
                    {pendingWebsites.length === 0 && <div className="text-zinc-600 font-mono text-[10px] uppercase p-12 text-center border border-white/5 rounded-xl border-dashed">Pipeline Empty. All Frameworks Compiled.</div>}
                    
                    <div className="grid grid-cols-1 gap-4">
                    {pendingWebsites.map(c => (
                        <div key={c.id} className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-xl space-y-6">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                      <div className="w-3 h-3 rounded-full border border-white/10" style={{backgroundColor: c.deployment?.brandData?.colors || '#10b981'}}/>
                                      <h3 className="text-lg font-medium text-white uppercase tracking-tight">{c.deployment?.brandData?.name || c.username}</h3>
                                    </div>
                                    <div className="font-mono text-[10px] text-zinc-500 mt-4 space-y-1 uppercase tracking-widest">
                                      <div>Core: {c.deployment?.ownedTemplates?.[0] ? NICHE_DATA[c.deployment.ownedTemplates[0]]?.label : "N/A"}</div>
                                      <div>Host_Req: {c.deployment?.brandData?.domain || "Pending DNS"}</div>
                                    </div>
                                </div>
                                <div className="text-right shrink-0 bg-white/[0.02] border border-white/[0.05] px-4 py-2 rounded-md">
                                  <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Init Timestamp</div>
                                  <div className="text-xs font-mono text-zinc-400">{new Date(c.deployment?.startTime).toLocaleDateString()}</div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/[0.05]">
                                <Input placeholder="Production Vercel URL..." className="flex-1 bg-black border-white/[0.1] text-emerald-400 font-mono text-xs h-12 rounded-lg focus:border-emerald-500/50" value={vercelLinks[c.id] || ""} onChange={(e) => setVercelLinks({...vercelLinks, [c.id]: e.target.value})} />
                                <Button onClick={() => handleMarkWebsiteLive(c.id)} disabled={processing === c.id} className="h-12 px-6 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 font-bold uppercase tracking-widest text-[10px] rounded-lg">
                                    Set_Live_Protocol
                                </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 3: COMMS & LOGS === */}
            {activeTab === "COMMS" && (
                <div className="space-y-6 animate-in fade-in duration-500">
                    <h2 className="text-sm font-mono text-zinc-500 mb-4 flex items-center gap-2 uppercase tracking-widest"><MessageSquare size={14} className="text-emerald-500" /> Direct_Terminal_Access</h2>
                    
                    <div className="grid grid-cols-1 gap-6">
                    {clientsWithComms.map(c => (
                        <div key={c.id} className="bg-[#0A0B0E] border border-white/[0.05] p-6 rounded-xl flex flex-col lg:flex-row gap-6">
                            <div className="w-full lg:w-1/3">
                               <h3 className="text-sm font-bold text-white mb-1">{c.deployment?.brandData?.name || c.username}</h3>
                               <p className="text-[10px] font-mono text-zinc-500 mb-4">{c.email}</p>
                               <div className="bg-black border border-white/5 p-3 rounded-lg h-32 overflow-y-auto font-mono text-[9px] text-zinc-400 whitespace-pre-wrap">
                                 <span className="text-zinc-600 block mb-2">// Current Live Terminal Output on Client Dashboard:</span>
                                 {c.deployment?.adminFeedback || "No logs outputted yet."}
                               </div>
                            </div>
                            <div className="w-full lg:w-2/3 flex flex-col gap-3 justify-end">
                               <textarea 
                                 placeholder="Type a manual log or message to push to the client's terminal..." 
                                 className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-emerald-400 font-mono focus:border-emerald-500/50 outline-none resize-none h-24"
                                 value={terminalLogs[c.id] || ""}
                                 onChange={(e) => setTerminalLogs({...terminalLogs, [c.id]: e.target.value})}
                               />
                               <Button onClick={() => handlePushTerminalLog(c.id)} disabled={processing === `log_${c.id}`} className="self-end bg-emerald-500 hover:bg-emerald-600 text-black font-bold uppercase tracking-widest text-[10px]">
                                 <Send size={14} className="mr-2"/> Push to Terminal
                               </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 4: CLIENTS === */}
            {activeTab === "CLIENTS" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in duration-500">
                    {clients.map(c => (
                      <div key={c.id} className="bg-[#0A0B0E] border border-white/[0.05] p-5 rounded-xl flex flex-col">
                          <div className="flex items-start gap-4 mb-5">
                            <div className="w-10 h-10 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-center shrink-0">
                              <Users className="text-zinc-600" size={16} />
                            </div>
                            <div className="overflow-hidden w-full">
                              <h3 className="text-sm font-medium text-white truncate">{c.deployment?.brandData?.name || c.username}</h3>
                              <p className="text-[10px] font-mono text-zinc-600 truncate">{c.email}</p>
                            </div>
                          </div>
                          <div className="bg-black/40 p-2 rounded border border-white/[0.03] mt-auto">
                              <span className="block text-[8px] font-mono text-zinc-600 uppercase mb-1 tracking-widest">Status</span>
                              <span className={cn("font-mono text-[10px] uppercase", c.websiteStatus === "live" ? "text-emerald-500" : "text-orange-500")}>
                                {c.websiteStatus === "live" ? "ONLINE" : "PENDING/IDLE"}
                              </span>
                          </div>
                      </div>
                    ))}
                </div>
            )}

        </ScrollArea>
      </div>
    </main>
  );
}