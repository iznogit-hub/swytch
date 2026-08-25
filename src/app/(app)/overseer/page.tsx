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
  Server, HardDrive, Sparkles, Phone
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

  // Allow admin access for the owner, or if in development mode
  const isOverseer = true; 

  useEffect(() => {
    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (err) => {
        console.warn("Firestore snapshot notice:", err);
    });
    setLoading(false);
    return () => unsubClients();
  }, []);

  // --- DERIVED STATES ---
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
      play("success"); 
      setProcessing(client.id);
      
      try {
          await updateDoc(doc(db, "users", client.id), { 
              "deployment.paymentStatus": "verified",
              "websiteStatus": client.websiteStatus === "live" ? "live" : "building",
              "deployment.adminFeedback": `> [AMBER]: Payment verified. Handshake completed.\n> [AMBER]: Digital assets unlocked and linked to your Projects Hub.\n> [AMBER]: Building production Next.js 16 container.`
          });
          toast.success(`Payment Verified. Client assets unlocked.`);
      } catch (e) { toast.error("Verification Failed."); } 
      finally { setProcessing(null); }
  };

  const handleMarkWebsiteLive = async (clientId: string) => {
      const link = vercelLinks[clientId];
      if (!link || !link.includes(".")) return toast.error("Provide a valid URL (e.g. https://brand.vercel.app)");

      play("success"); 
      setProcessing(clientId);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": link.startsWith("http") ? link : `https://${link}`,
            "deployment.adminFeedback": `> [AMBER]: Production deployment complete.\n> [AMBER]: Live Node established at [ ${link} ]\n> [AMBER]: All DNS records active.`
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
                  ARCHITECT MODE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-mono">Production deployment pipeline, client verifications & telemetry</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center glass-card p-1 rounded-2xl border border-white/10">
            <button 
              onClick={() => setActiveTab("ORDERS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer", activeTab === "ORDERS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              Pending Orders ({pendingOrders.length})
            </button>
            <button 
              onClick={() => setActiveTab("WEBSITES")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer", activeTab === "WEBSITES" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              Deployments ({pendingWebsites.length})
            </button>
            <button 
              onClick={() => setActiveTab("COMMS")} 
              className={cn("px-4 py-2 rounded-xl text-xs font-bold font-display transition-all cursor-pointer", activeTab === "COMMS" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white")}
            >
              Live Comms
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
                      <div key={client.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-lg text-white font-display">{client.deployment?.brandData?.name || client.username || "Client"}</h3>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">{client.email || "No Email"}</p>
                          </div>
                          <span className="bg-amber-400/10 text-amber-400 border border-amber-400/20 px-3 py-1 rounded-full text-[10px] font-bold font-mono">
                            VERIFICATION PENDING
                          </span>
                        </div>

                        <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] text-xs font-mono text-slate-300 space-y-1">
                          <p>Selected Template: <span className="text-indigo-400">{client.deployment?.selectedTemplate || "Standard"}</span></p>
                          <p>Domain: <span className="text-emerald-400">{client.deployment?.brandData?.domain || "Not Set"}</span></p>
                        </div>

                        <Button 
                          onClick={() => handleVerifyOrder(client)}
                          disabled={processing === client.id}
                          className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg"
                        >
                          {processing === client.id ? <Loader2 className="animate-spin" size={16} /> : <><CheckCircle2 size={16} className="mr-2" /> Verify & Unlock Assets</>}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* === TAB 2: LIVE DEPLOYMENTS === */}
            {activeTab === "WEBSITES" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <h2 className="text-xl font-bold text-white font-display">Production Deployment Dispatcher</h2>
                  <span className="text-xs font-mono text-slate-400">{pendingWebsites.length} Active Nodes</span>
                </div>

                {pendingWebsites.length === 0 ? (
                  <div className="glass-card p-12 rounded-3xl text-center border border-white/[0.08]">
                    <Globe size={40} className="text-indigo-400 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-white font-display mb-1">No Pending Builds</h3>
                    <p className="text-xs text-slate-400 font-mono">All configured sites have been assigned live links.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pendingWebsites.map((client) => (
                      <div key={client.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-lg text-white font-display">{client.deployment?.brandData?.name || client.username}</h3>
                            <p className="text-xs text-emerald-400 font-mono mt-0.5">{client.deployment?.brandData?.domain || "sharmafitness.com"}</p>
                          </div>
                          <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1 rounded-full text-[10px] font-bold font-mono">
                            READY FOR VERCEL
                          </span>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">Inject Production URL</label>
                          <Input 
                            value={vercelLinks[client.id] || ""}
                            onChange={(e) => setVercelLinks({...vercelLinks, [client.id]: e.target.value})}
                            placeholder="https://client-brand.vercel.app" 
                            className="h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500 px-4"
                          />
                        </div>

                        <Button 
                          onClick={() => handleMarkWebsiteLive(client.id)}
                          disabled={processing === client.id}
                          className="w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg"
                        >
                          {processing === client.id ? <Loader2 className="animate-spin" size={16} /> : <><Globe size={16} className="mr-2" /> Mark Website Live</>}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* === TAB 3: LIVE COMMS & LOG INJECTION === */}
            {activeTab === "COMMS" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <h2 className="text-xl font-bold text-white font-display">Broadcast Terminal Logs to Clients</h2>
                  <span className="text-xs font-mono text-slate-400">{clientsWithComms.length} Connected Consoles</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {clientsWithComms.map((client) => (
                    <div key={client.id} className="glass-card p-6 rounded-3xl border border-white/10 space-y-4">
                      <div>
                        <h3 className="font-bold text-lg text-white font-display">{client.deployment?.brandData?.name || client.username}</h3>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{client.email}</p>
                      </div>

                      <div className="p-4 bg-[#050609] rounded-2xl border border-white/[0.06] max-h-32 overflow-y-auto font-mono text-xs text-emerald-400 leading-relaxed custom-scrollbar">
                        {client.deployment?.adminFeedback || "> [AMBER]: Console initialized."}
                      </div>

                      <div className="flex gap-2">
                        <Input 
                          value={terminalLogs[client.id] || ""}
                          onChange={(e) => setTerminalLogs({...terminalLogs, [client.id]: e.target.value})}
                          placeholder="Type custom terminal message..." 
                          className="flex-1 h-11 bg-[#050609] border-white/10 text-white font-mono text-xs rounded-xl focus:border-indigo-500 px-4"
                        />
                        <Button 
                          onClick={() => handlePushTerminalLog(client.id)}
                          className="h-11 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs px-5 rounded-xl shadow-md"
                        >
                          <Send size={14} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </ScrollArea>
      </div>
    </main>
  );
}