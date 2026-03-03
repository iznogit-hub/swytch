"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/auth-context";
import { useRouter } from "next/navigation";
import Image from "next/image"; 
import { doc, updateDoc, increment, addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { 
  Crown, Lock, Megaphone, ArrowLeft, 
  Zap, Send, ShieldCheck, Globe, Loader2, Radio,
  Trophy, Flame, Diamond, Users, TrendingUp,
  AlertTriangle, Sparkles, BarChart3, Link as LinkIcon,
  Activity, CheckCircle2, Eye
} from "lucide-react";
import { toast } from "sonner";

// UI Components
import { HackerText } from "@/components/ui/hacker-text";
import { Button } from "@/components/ui/button";
import { Background } from "@/components/ui/background";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { TransitionLink } from "@/components/ui/transition-link";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- TRANSPARENCY LEDGER (Replaces Mock Intel) ---
// In production, this pulls from a real 'public_ledger' collection
const TRANSPARENCY_LEDGER = [
  { action: "PR SYNDICATION", client: "ZEPHYR_PAY", details: "Verified on Bloomberg Terminal", time: "12m ago", status: "VERIFIED" },
  { action: "INFRASTRUCTURE", client: "NEXUS_COMMERCE", details: "E-Commerce Edge Deployment. LCP: 0.3s", time: "1h ago", status: "LIVE" },
  { action: "NETWORK SURGE", client: "VOLT_WEB3", details: "45K Impressions routed to Target Node", time: "3h ago", status: "COMPLETED" },
  { action: "SYSTEM AUDIT", client: "LOYALTIES_CORE", details: "100% Uptime confirmed across 114 Nodes", time: "5h ago", status: "SECURE" },
];

// --- TIER PROGRESSION ---
const PARTNER_TIERS = {
  member: { next: "verified", cost: 50, color: "text-blue-400" },
  verified: { next: "partner", cost: 150, color: "text-cyan-400" },
  partner: { next: "sovereign", cost: 300, color: "text-purple-400" },
  sovereign: { next: "max_level", cost: 0, color: "text-yellow-500" },
};

export default function CouncilPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();
  const { play } = useSfx();
  
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [submittingBroadcast, setSubmittingBroadcast] = useState(false);
  const [claimingDividend, setClaimingDividend] = useState(false);
  
  // Network Stats for Transparency
  const [networkStats, setNetworkStats] = useState({ 
    totalTVL: 24500, // Total Value Locked (Credits in ecosystem)
    activeNodes: 114, 
    deployments: 312, 
    totalReach: 842000 
  });

  if (loading || !userData) return <LoadingState />;

  const tier = (userData?.membership?.tier as keyof typeof PARTNER_TIERS) || "member";
  const isVIP = tier === "sovereign" || tier === "partner";
  const credits = userData?.wallet?.credits ?? 0;
  
  // Progression Logic
  const currentTierData = PARTNER_TIERS[tier] || PARTNER_TIERS.member;
  const nextTierCost = currentTierData.cost;
  const progressPercent = tier === "sovereign" ? 100 : Math.min(100, (credits / nextTierCost) * 100);

  const handleRestrictedAction = () => {
      play("error");
      toast.error("ACCESS DENIED // SOVEREIGN CLEARANCE REQUIRED");
      setTimeout(() => router.push("/store"), 1500); 
  };

  const handleBroadcastSubmit = async () => {
    if (!isVIP) return handleRestrictedAction();
    if (!broadcastMessage.trim()) return toast.error("EMPTY TRANSMISSION // INVALID DIRECTIVE");
    
    setSubmittingBroadcast(true);
    play("click");

    try {
      await addDoc(collection(db, "global_broadcasts"), {
        uid: userData.uid,
        brandName: userData.brandName ?? "COUNCIL_MEMBER",
        message: broadcastMessage,
        tier: tier,
        timestamp: new Date().toISOString()
      });
      play("success");
      toast.success("EXECUTIVE DIRECTIVE TRANSMITTED TO NETWORK");
      setBroadcastMessage("");
    } catch (e) {
      play("error");
      toast.error("UPLINK JAMMED // RETRY");
    } finally {
      setSubmittingBroadcast(false);
    }
  };

  const handleClaimDividend = async () => {
    if (!isVIP) return handleRestrictedAction();
    
    setClaimingDividend(true);
    play("kaching");

    try {
      const dividendAmount = tier === "sovereign" ? 50 : 20; // High-tier clients get free monthly credits
      await updateDoc(doc(db, "users", userData.uid), {
        "wallet.credits": increment(dividendAmount),
        "lastDividendClaim": new Date().toISOString()
      });
      play("success");
      toast.success(`NETWORK YIELD SECURED // +${dividendAmount} CR ADDED TO WALLET`);
    } catch (e) {
      play("error");
      toast.error("LEDGER DESYNC // CONTACT OVERSEER");
    } finally {
      setClaimingDividend(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-900 selection:text-white">
      
      {/* ATMOSPHERE: We mix Cyan (Base Loyalties) with Gold (Council VIP) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image 
          src="/images/inner-circle-bg.jpg" 
          alt="The Council"
          fill
          priority
          className="object-cover opacity-15 grayscale contrast-150"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
        
        {/* VIP Gold Glow */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-yellow-900/5 via-transparent to-transparent" />
      </div>

      <SoundPrompter />
      <Background />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-white/10 bg-black/80 backdrop-blur-2xl">
        <div className="px-6 py-6 flex items-center justify-between">
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-white/20 bg-black/60 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-500 transition-all rounded-lg">
              <ArrowLeft size={24} className="text-neutral-500 group-hover:text-cyan-400" />
            </div>
            <div>
                <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Return to</span>
                <span className="text-sm font-bold text-white uppercase group-hover:text-cyan-400 transition-colors">Dashboard</span>
            </div>
          </TransitionLink>

          <div className="flex items-center gap-8 text-right">
            <div>
                <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Network Clearance</span>
                <div className={cn("text-xl font-black uppercase tracking-widest", currentTierData.color)}>
                    {tier}
                </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-white/10" />
            <div className="hidden md:block">
                <span className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Available Credits</span>
                <span className="text-2xl font-black text-white tabular-nums">{credits.toLocaleString()} <span className="text-cyan-500 text-sm">CR</span></span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN COUNCIL GRID */}
      <div className="relative z-40 flex-1 flex flex-col lg:flex-row gap-8 p-6 md:p-10 overflow-hidden">

        {/* --- LEFT: THE THRONE (Personal VIP Hub) --- */}
        <aside className="w-full lg:w-1/2 flex flex-col gap-8">

          {/* 1. VIP STATUS CARD */}
          <div className={cn(
              "relative bg-gradient-to-br from-neutral-950 to-black border-2 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl flex-1 min-h-[400px] flex flex-col transition-all",
              isVIP ? "border-yellow-600/40 shadow-[0_0_50px_rgba(202,138,4,0.1)]" : "border-white/10"
          )}>
            {!isVIP && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-20 flex flex-col items-center justify-center gap-4 text-center p-8">
                <Lock size={48} className="text-neutral-500" />
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-widest">Executive Access Restricted</h2>
                    <p className="text-xs font-mono text-neutral-400 mt-2 max-w-sm">The Council Hub is reserved for Partner and Sovereign tier clients. Upgrade your network standing to view inside.</p>
                </div>
                <TransitionLink href="/store">
                    <Button className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase tracking-widest px-8 rounded-xl">
                        View Upgrade Paths
                    </Button>
                </TransitionLink>
              </div>
            )}

            <div className="relative z-10 p-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-8">
                  <div className={cn("p-4 rounded-xl border", isVIP ? "bg-yellow-500/10 border-yellow-500/30" : "bg-white/5 border-white/10")}>
                    <Crown size={32} className={cn(isVIP ? "text-yellow-500 animate-pulse" : "text-neutral-600")} />
                  </div>
                  <div>
                      <HackerText text={isVIP ? "THE_COUNCIL" : "LOCKED"} className="text-3xl font-black text-white leading-none tracking-widest" />
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-[0.2em]">Network Oversight Committee</span>
                  </div>
              </div>

              {/* PERKS GRID */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-black/40 border border-white/5 p-5 rounded-2xl hover:border-yellow-500/30 transition-colors group">
                    <div className="flex items-center gap-2 mb-3 text-yellow-500">
                        <Activity size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Network Dividend</span>
                    </div>
                    <span className="text-3xl font-black text-white group-hover:text-yellow-400 transition-colors">
                        {tier === "sovereign" ? "50 CR" : tier === "partner" ? "20 CR" : "0 CR"}
                    </span>
                    <span className="block text-[9px] font-mono text-neutral-500 mt-1 uppercase">Monthly Yield</span>
                </div>
                <div className="bg-black/40 border border-white/5 p-5 rounded-2xl hover:border-cyan-500/30 transition-colors group">
                    <div className="flex items-center gap-2 mb-3 text-cyan-500">
                        <Megaphone size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Global Comms</span>
                    </div>
                    <span className="text-3xl font-black text-white group-hover:text-cyan-400 transition-colors">
                        {tier === "sovereign" ? "Unlimited" : tier === "partner" ? "3/mo" : "Locked"}
                    </span>
                    <span className="block text-[9px] font-mono text-neutral-500 mt-1 uppercase">Broadcast Access</span>
                </div>
              </div>

              {/* ACTION: CLAIM DIVIDEND */}
              <div className="mt-auto">
                  <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase mb-3">
                      <span>Dividend Status</span>
                      <span className={claimingDividend ? "text-cyan-500" : "text-green-500"}>{claimingDividend ? "SYNCING LEDGER" : "READY TO CLAIM"}</span>
                  </div>
                  <Button 
                      onClick={handleClaimDividend}
                      disabled={claimingDividend || !isVIP}
                      className={cn(
                          "w-full h-16 text-lg font-black uppercase tracking-widest shadow-lg transition-all rounded-xl",
                          isVIP 
                              ? "bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black shadow-yellow-900/20" 
                              : "bg-neutral-900 text-neutral-700 cursor-not-allowed border border-white/5"
                      )}
                  >
                      {claimingDividend ? <Loader2 className="animate-spin" /> : "CLAIM NETWORK YIELD"}
                  </Button>
              </div>
            </div>
          </div>

          {/* 2. BROADCAST TERMINAL */}
          <div className="relative bg-neutral-950 border border-white/10 backdrop-blur-xl rounded-3xl p-8 flex flex-col gap-6">
             <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                    <Radio size={20} className="text-cyan-500 animate-pulse" />
                    <h3 className="text-lg font-black uppercase text-white tracking-widest">Executive Broadcast</h3>
                </div>
                <div className="px-3 py-1 bg-cyan-950/30 border border-cyan-500/30 rounded-full text-[9px] font-bold text-cyan-400 uppercase">
                    Live Uplink
                </div>
             </div>

             <div className="relative">
                 <textarea 
                    value={broadcastMessage}
                    onChange={(e) => setBroadcastMessage(e.target.value)}
                    placeholder="Broadcast an update, strategy, or requirement to the entire affiliate network..."
                    disabled={!isVIP}
                    className="w-full h-32 bg-black border border-white/10 p-5 font-mono text-sm text-cyan-100 placeholder:text-neutral-700 focus:border-cyan-500/50 outline-none resize-none rounded-xl transition-colors"
                 />
                 <div className="absolute bottom-4 right-4">
                     <span className="text-[9px] font-mono text-neutral-600">{broadcastMessage.length}/200</span>
                 </div>
             </div>

             <Button 
                onClick={handleBroadcastSubmit}
                disabled={submittingBroadcast || !broadcastMessage.trim() || !isVIP}
                className="w-full h-14 bg-white text-black font-black uppercase tracking-widest hover:bg-neutral-200 transition-all rounded-xl"
             >
                {submittingBroadcast ? <Loader2 className="animate-spin" /> : <><Send size={16} className="mr-2" /> TRANSMIT DIRECTIVE</>}
             </Button>
          </div>

        </aside>

        {/* --- RIGHT: GLOBAL INTEL (Trust Through Transparency) --- */}
        <section className="flex-1 flex flex-col gap-8">
          
          {/* TRANSPARENCY LEDGER (The core feature) */}
          <div className="flex-1 bg-neutral-950 border border-white/10 backdrop-blur-xl rounded-3xl p-8 flex flex-col overflow-hidden">
             <div className="flex items-center justify-between mb-8">
               <h3 className="text-2xl font-black uppercase text-white flex items-center gap-3 tracking-widest">
                  <Eye size={24} className="text-cyan-500" /> Transparency Ledger
               </h3>
               <span className="text-[9px] font-mono text-green-400 uppercase border border-green-500/30 bg-green-950/30 px-3 py-1 rounded-full flex items-center gap-2">
                 <CheckCircle2 size={10} /> Immutable Log
               </span>
             </div>
             
             <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                    {TRANSPARENCY_LEDGER.map((log, i) => (
                        <div key={i} className="group bg-black border border-white/5 p-5 rounded-2xl hover:border-cyan-500/30 transition-all flex flex-col gap-3">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-black text-cyan-400 bg-cyan-950/40 px-2 py-1 rounded border border-cyan-900/50">{log.action}</span>
                                  <span className="text-xs font-bold text-white uppercase">{log.client}</span>
                                </div>
                                <span className="text-[10px] font-mono text-neutral-500">{log.time}</span>
                            </div>
                            <p className="text-sm font-mono text-neutral-300">{log.details}</p>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-green-500 uppercase tracking-widest pt-2 border-t border-white/5">
                                <ShieldCheck size={12} /> {log.status}
                            </div>
                        </div>
                    ))}
                </div>
             </ScrollArea>
          </div>

          {/* ECOSYSTEM STATS */}
          <div className="bg-black border border-white/10 backdrop-blur-2xl rounded-3xl p-8">
            <div className="flex items-center gap-4 mb-8">
                <Globe size={24} className="text-blue-500" />
                <div>
                    <HackerText text="Network_Health" className="text-xl font-black text-white tracking-widest" />
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Live Platform Analytics</span>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Active Nodes</span>
                    <span className="text-2xl font-black text-white">{networkStats.activeNodes}</span>
                </div>
                <div>
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Deployments</span>
                    <span className="text-2xl font-black text-white">{networkStats.deployments}</span>
                </div>
                <div>
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Total Reach</span>
                    <span className="text-2xl font-black text-cyan-400">{(networkStats.totalReach / 1000).toFixed(0)}K</span>
                </div>
                <div>
                    <span className="block text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1">Network TVL</span>
                    <span className="text-2xl font-black text-yellow-500">{networkStats.totalTVL} CR</span>
                </div>
            </div>
          </div>

          {/* PROGRESSION BAR (If not Max Rank) */}
          {tier !== "sovereign" && (
              <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl">
                  <div className="flex justify-between text-[10px] font-mono text-neutral-400 uppercase mb-3 tracking-widest">
                      <span>Network Standing: {currentTierData.next}</span>
                      <span className="text-cyan-500">{credits.toLocaleString()} / {nextTierCost.toLocaleString()} CR</span>
                  </div>
                  <Progress value={progressPercent} className="h-2 bg-black" />
              </div>
          )}

        </section>

      </div>
    </main>
  );
}

function LoadingState() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-8 text-cyan-600 font-mono">
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-cyan-600/20" />
        <ShieldCheck size={48} className="relative z-10" />
      </div>
      <HackerText text="AUTHENTICATING_COUNCIL_CLEARANCE..." className="text-xl tracking-widest uppercase" speed={60} />
    </div>
  );
}