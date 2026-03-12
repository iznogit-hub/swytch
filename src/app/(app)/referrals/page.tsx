"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image"; 
import { useAuth, UserData } from "@/lib/context/auth-context"; 
import { 
  collection, query, where, limit, orderBy,
  onSnapshot, doc, updateDoc, increment,
  serverTimestamp, addDoc, Timestamp
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Background } from "@/components/ui/background";
import { TransitionLink } from "@/components/ui/transition-link";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { 
  Users, ArrowLeft, Crown, Radar,
  Send, Copy, Globe, ShieldCheck, Activity, Building, Coins,
  Terminal, Lock, ArrowUpRight, Zap,
  Target, X, MessageSquareDashed
} from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- TYPES ---
interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  timestamp: Timestamp;
}

interface SyndicateMember extends UserData {
  id: string;
  online: boolean;
}

export default function FoundersNetworkPage() {
  const { user, userData } = useAuth();
  const { play } = useSfx();
  
  // UI STATE
  const [activePanel, setActivePanel] = useState<"NONE" | "DIRECTORY" | "EXPANSION" | "LEDGER">("NONE");
  
  // DATA STATE
  const [networkMembers, setNetworkMembers] = useState<SyndicateMember[]>([]);
  const [radarTargets, setRadarTargets] = useState<any[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  
  const networkName = "FOUNDERS_NETWORK";
  const [vaultBalance, setVaultBalance] = useState(0);

  // Transaction State
  const [transferTarget, setTransferTarget] = useState<SyndicateMember | null>(null);
  const [transferAmount, setTransferAmount] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const credits = userData?.wallet?.credits ?? 0;

  // --- 1. FETCH NETWORK MEMBERS ---
  useEffect(() => {
    if (!userData) return;

    const q = query(
      collection(db, "users"),
      where("status", "==", "active"),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const members = snap.docs.map(doc => {
        const data = doc.data() as UserData;
        return { ...data, id: doc.id, online: true };
      });
      
      // Sort by authority (Credits)
      setNetworkMembers(members.sort((a, b) => (b.wallet?.credits || 0) - (a.wallet?.credits || 0)));
      
      // Calculate total network value
      const totalBank = members.reduce((sum, m) => sum + (m.wallet?.credits || 0), 0);
      setVaultBalance(totalBank * 100); // Simulated Total Value Locked
    });

    return () => unsubscribe();
  }, [userData]);

  // --- 2. REAL-TIME COMMS ---
  useEffect(() => {
    const chatQuery = query(
      collection(db, "network_messages"),
      orderBy("timestamp", "asc"),
      limit(100)
    );

    const unsubscribe = onSnapshot(chatQuery, (snap) => {
      const msgs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
      setMessages(msgs);
      setTimeout(scrollToBottom, 150);
    });

    return () => unsubscribe();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // --- 3. SEND MESSAGE ---
  const sendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !userData) return;
    setSending(true);
    play("click"); 

    try {
      await addDoc(collection(db, "network_messages"), {
        text: newMessage.trim(),
        senderId: userData.uid,
        senderName: userData.deployment?.brandData?.name || userData.username, 
        timestamp: serverTimestamp()
      });
      setNewMessage("");
      play("success"); 
    } catch (err) {
      toast.error("ENCRYPTION FAILED // RETRY");
    } finally {
      setSending(false);
    }
  };

  // --- 4. RADAR SCAN (Affiliate Outreach) ---
  const scanRadar = async () => {
    setLoading(true);
    play("scan");
    
    setTimeout(() => {
        setRadarTargets([
            { id: "1", name: "Automata Systems", industry: "AI Agency", potential: 500 },
            { id: "2", name: "Neon Threads", industry: "Streetwear", potential: 850 },
            { id: "3", name: "Apex Visuals", industry: "Unreal 3D", potential: 1200 },
        ]);
        play("success");
        setLoading(false);
    }, 2000);
  };

  // --- 5. SECURE PEER WIRE TRANSFER ---
  const handleTransfer = async () => {
    if (!transferTarget || !user || !userData) return;
    const amount = parseInt(transferAmount);
    if (isNaN(amount) || amount <= 0 || amount > credits) return toast.error("INVALID FUNDS");

    play("kaching");
    try {
      await updateDoc(doc(db, "users", user.uid), { 
        "wallet.credits": increment(-amount) 
      });

      await addDoc(collection(db, "transfer_requests"), {
        senderId: user.uid,
        senderName: userData.deployment?.brandData?.name || userData.username,
        receiverId: transferTarget.id,
        receiverName: transferTarget.deployment?.brandData?.name || transferTarget.username,
        amount: amount,
        status: "pending_clearance",
        timestamp: serverTimestamp()
      });
      
      toast.success(`TRANSFER SUBMITTED // AWAITING HQ CLEARANCE`);
      setTransferTarget(null);
      setTransferAmount("");
    } catch (err) { 
      toast.error("WIRE TRANSFER FAILED"); 
    }
  };

  const getAffiliateLink = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://loyalties.io';
    return `${origin}/auth/signup?ref=${user?.uid}`;
  };

  if (!userData) return null;

  return (
    <main className="relative h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-900 selection:text-white">
      
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/images/radar-bg.jpg" alt="Grid" fill priority className="object-cover opacity-10 grayscale contrast-150" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <SoundPrompter />
      <Background />

      {/* 📡 TOP HUD */}
      <header className="relative z-40 flex-none border-b border-cyan-900/60 bg-black/80 backdrop-blur-md h-20">
        <div className="h-full px-4 md:px-8 flex items-center justify-between">
          
          {/* BACK TO DASHBOARD */}
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-10 h-10 border border-white/20 bg-black/60 flex items-center justify-center group-hover:border-cyan-500 transition-all rounded-lg">
              <ArrowLeft size={20} className="text-neutral-500 group-hover:text-cyan-500" />
            </div>
            <span className="hidden md:block text-xs font-mono text-neutral-500 uppercase tracking-widest group-hover:text-white transition-colors">Command Center</span>
          </TransitionLink>

          {/* CENTER STAGE */}
          <div className="flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-2 mb-0.5">
              <Building size={16} className="text-cyan-500" />
              <HackerText text={networkName} className="text-lg md:text-xl font-black text-cyan-400 tracking-[0.2em]" />
            </div>
            <div className="flex items-center gap-3 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              <span className="text-cyan-500 animate-pulse flex items-center gap-1"><Globe size={10} /> Live Feed Active</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:flex items-center gap-1 text-emerald-400"><Activity size={10}/> Net TVL: ₹{vaultBalance.toLocaleString()}</span>
            </div>
          </div>

          {/* RIGHT SIDE ICONS (Slide-out Triggers) */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-cyan-950/30 border border-cyan-900/50 rounded-lg mr-2">
              <Coins size={14} className="text-cyan-500" />
              <span className="text-xs font-black text-cyan-400 tabular-nums">{credits} CR</span>
            </div>

            <button onClick={() => { setActivePanel("DIRECTORY"); play("click"); }} className={cn("w-10 h-10 flex items-center justify-center border rounded-lg transition-colors", activePanel === "DIRECTORY" ? "border-cyan-500 bg-cyan-950/50 text-cyan-400" : "border-white/10 hover:border-neutral-500 bg-neutral-900/50 text-neutral-400")}>
              <Users size={18} />
            </button>
            <button onClick={() => { setActivePanel("EXPANSION"); scanRadar(); }} className={cn("w-10 h-10 flex items-center justify-center border rounded-lg transition-colors", activePanel === "EXPANSION" ? "border-purple-500 bg-purple-950/50 text-purple-400" : "border-white/10 hover:border-neutral-500 bg-neutral-900/50 text-neutral-400")}>
              <Radar size={18} />
            </button>
            <button onClick={() => { setActivePanel("LEDGER"); play("click"); }} className={cn("w-10 h-10 flex items-center justify-center border rounded-lg transition-colors", activePanel === "LEDGER" ? "border-emerald-500 bg-emerald-950/50 text-emerald-400" : "border-white/10 hover:border-neutral-500 bg-neutral-900/50 text-neutral-400")}>
              <Coins size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* 💬 MAIN STAGE: GLOBAL COMMS */}
      <section className="relative z-10 flex-1 flex flex-col overflow-hidden w-full max-w-5xl mx-auto border-x border-white/5">
        
        <div className="p-3 border-b border-white/5 bg-black/40 flex justify-between items-center z-10 backdrop-blur-sm">
          <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-3 ml-2">
            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]" /> 
            Global Encrypted Channel
          </span>
          <Lock size={12} className="text-neutral-600 mr-2" />
        </div>

        {/* Messages Feed */}
        <ScrollArea className="flex-1 p-4 md:p-6 bg-[url('/noise.png')] opacity-95 mix-blend-screen">
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            {messages.length === 0 ? (
               <div className="text-center mt-20 text-neutral-500 font-mono text-xs animate-pulse tracking-widest uppercase">
                 Awaiting network transmissions...
               </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.senderId === user?.uid ? "self-end items-end" : "self-start items-start")}>
                  <span className="text-[9px] font-mono tracking-widest text-neutral-500 mb-1.5 uppercase flex items-center gap-2">
                    {msg.senderId !== user?.uid && <Terminal size={10} className="text-cyan-500"/>}
                    {msg.senderName}
                  </span>
                  <div className={cn("px-5 py-3 rounded-2xl text-sm leading-relaxed font-mono shadow-md", msg.senderId === user?.uid ? "bg-cyan-600 text-black rounded-br-none" : "bg-neutral-900 text-gray-300 border border-white/10 rounded-bl-none")}>
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Chat Input */}
        <div className="p-4 bg-black/80 backdrop-blur-xl border-t border-white/10">
          <form onSubmit={sendMessage} className="max-w-3xl mx-auto relative flex items-center">
            <MessageSquareDashed size={18} className="absolute left-4 text-neutral-500" />
            <Input 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="BROADCAST TO NETWORK..."
              className="w-full h-14 pl-12 pr-14 bg-neutral-950 border-white/10 text-white font-mono text-sm focus:border-cyan-500 rounded-xl"
            />
            <button 
              type="submit" 
              disabled={sending || !newMessage.trim()}
              className="absolute right-2 w-10 h-10 flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 text-black rounded-lg disabled:opacity-50 disabled:bg-neutral-800 disabled:text-neutral-500 transition-colors"
            >
              <Send size={16} className="ml-0.5" />
            </button>
          </form>
        </div>
      </section>

      {/* 🗂️ SLIDE-OUT PANEL CONTROLLER */}
      <div className={cn("fixed inset-y-0 right-0 z-50 w-full md:w-[450px] lg:w-[500px] bg-neutral-950 border-l border-white/10 shadow-2xl transition-transform duration-500 ease-in-out flex flex-col", activePanel !== "NONE" ? "translate-x-0" : "translate-x-full")}>
        
        {/* PANEL HEADER */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            {activePanel === "DIRECTORY" && <><Users className="text-cyan-500" /><span className="font-black uppercase tracking-widest text-lg">The Directory</span></>}
            {activePanel === "EXPANSION" && <><Radar className="text-purple-500" /><span className="font-black uppercase tracking-widest text-lg">Expansion Radar</span></>}
            {activePanel === "LEDGER" && <><Coins className="text-emerald-500" /><span className="font-black uppercase tracking-widest text-lg">Revenue Ledger</span></>}
          </div>
          <button onClick={() => setActivePanel("NONE")} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><X size={20} className="text-neutral-400" /></button>
        </div>

        {/* PANEL BODY */}
        <ScrollArea className="flex-1 p-6">
          
          {/* --- DIRECTORY UI --- */}
          {activePanel === "DIRECTORY" && (
            <div className="space-y-4 pb-20">
               <div className="mb-6">
                 <p className="text-xs font-mono text-cyan-500 uppercase tracking-widest">Connect and wire funds to verified founders.</p>
               </div>
               {networkMembers.map((member) => (
                  <div key={member.id} className="bg-black border border-white/5 p-4 rounded-2xl flex flex-col group hover:border-cyan-500/30 transition-all shadow-lg">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/10 group-hover:border-cyan-400 transition-colors shrink-0">
                        <Image src={member.avatar || "/avatars/1.jpg"} alt="" fill className="object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <div className="flex items-center gap-2 mb-1 truncate">
                          <span className="font-black text-sm text-white uppercase truncate">{member.deployment?.brandData?.name || member.username}</span>
                          {member.membership?.tier === "sovereign" && <Crown size={12} className="text-yellow-500 shrink-0" />}
                        </div>
                        <div className="text-[9px] font-mono text-neutral-500 uppercase flex gap-2 items-center">
                            <span className="flex items-center gap-1"><ShieldCheck size={10} className="text-cyan-500"/> {member.membership?.tier || "Founder"}</span>
                            <span className="text-cyan-900">|</span>
                            <span className="text-emerald-500"><Zap size={10} className="inline mr-1"/>Deployed</span>
                        </div>
                      </div>
                    </div>
                    {member.id !== user?.uid && (
                        <Button 
                            size="sm" 
                            onClick={() => setTransferTarget(member)}
                            className="w-full bg-cyan-950/20 border border-cyan-900/50 hover:border-cyan-500 hover:bg-cyan-900/50 text-cyan-400 text-[10px] uppercase font-black tracking-widest h-10 rounded-lg transition-all"
                        >
                            Wire Credits <ArrowUpRight size={14} className="ml-2"/>
                        </Button>
                    )}
                  </div>
               ))}
            </div>
          )}

          {/* --- EXPANSION UI --- */}
          {activePanel === "EXPANSION" && (
            <div className="space-y-8 pb-20">
               <div className="bg-purple-950/10 border border-purple-900/30 p-5 rounded-2xl">
                 <p className="text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-3">Your Affiliate Intel Link</p>
                 <div className="flex gap-2">
                   <Input value={getAffiliateLink()} readOnly className="flex-1 bg-black border-purple-500/30 text-purple-300 font-mono text-xs h-12 rounded-lg focus:ring-0" />
                   <Button onClick={() => { play("click"); navigator.clipboard.writeText(getAffiliateLink()); toast.success("LINK COPIED TO CLIPBOARD"); }} className="h-12 w-12 bg-purple-600 hover:bg-purple-500 text-white rounded-lg">
                       <Copy size={16} />
                   </Button>
                 </div>
               </div>

               <div className="pt-4 border-t border-white/10">
                 <Button onClick={scanRadar} disabled={loading} className="w-full h-14 mb-6 bg-transparent border-2 border-purple-600/50 text-purple-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 font-black uppercase text-[10px] tracking-[0.2em] rounded-xl transition-all">
                    {loading ? "Scanning Frequencies..." : "Scan For Vulnerable Brands"}
                 </Button>

                 {loading ? (
                     <div className="flex flex-col items-center justify-center py-10">
                         <Radar size={48} className="text-purple-500 mb-4 animate-spin-slow opacity-50" />
                         <HackerText text="LOCATING_TARGETS..." className="text-sm text-purple-400 animate-pulse tracking-widest" />
                     </div>
                 ) : (
                     <div className="space-y-4">
                         {radarTargets.map((target) => (
                             <div key={target.id} className="bg-black border border-white/5 p-5 rounded-2xl flex flex-col hover:border-purple-500/30 transition-all group">
                                 <div className="flex items-center gap-4 mb-4">
                                   <div className="w-12 h-12 rounded-xl bg-purple-950/20 border border-purple-900/50 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                                      <Target size={20} className="text-purple-500" />
                                   </div>
                                   <div>
                                     <h3 className="text-sm font-black text-white uppercase tracking-tight mb-1">{target.name}</h3>
                                     <div className="text-[9px] font-mono text-neutral-500 uppercase flex gap-2">
                                       <span>{target.industry}</span>
                                       <span className="text-purple-400">EST. {target.potential} CR</span>
                                     </div>
                                   </div>
                                 </div>
                                 <Button onClick={() => { play("success"); toast.success(`INVITATION DISPATCHED TO ${target.name}`); setRadarTargets(prev => prev.filter(t => t.id !== target.id)); }} className="w-full h-10 bg-purple-950/30 hover:bg-purple-600 text-purple-400 hover:text-white font-bold uppercase text-[10px] tracking-widest rounded-lg transition-colors">
                                     Dispatch Invite Link
                                 </Button>
                             </div>
                         ))}
                     </div>
                 )}
               </div>
            </div>
          )}

          {/* --- LEDGER UI --- */}
          {activePanel === "LEDGER" && (
            <div className="flex flex-col items-center pt-8 pb-20 space-y-10">
               <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 blur-[80px] rounded-full animate-pulse" />
                  <div className="w-24 h-24 bg-emerald-950/30 border border-emerald-500/30 rounded-full flex items-center justify-center relative z-10">
                    <Coins size={40} className="text-emerald-400" />
                  </div>
               </div>
               
               <div className="text-center">
                 <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.4em] mb-2">Available Capital</div>
                 <h2 className="text-6xl font-black text-white tracking-tighter leading-none flex items-end justify-center">
                    {credits.toLocaleString()} <span className="text-emerald-500 text-2xl ml-2 mb-1">CR</span>
                 </h2>
               </div>

               <div className="w-full space-y-4">
                  <div className="bg-black border border-white/5 p-6 rounded-2xl text-center">
                      <h3 className="text-sm font-black uppercase text-white mb-2">Reinvest in Empire</h3>
                      <p className="text-[10px] font-mono text-neutral-500 mb-6">Acquire new architectures in the Armory.</p>
                      <TransitionLink href="/dashboard">
                          <Button asChild className="w-full h-12 bg-emerald-600 text-black hover:bg-emerald-500 font-black uppercase tracking-widest rounded-xl">
                              <span>Open Armory</span>
                          </Button>
                      </TransitionLink>
                  </div>
                  
                  <div className="bg-black border border-white/5 p-6 rounded-2xl text-center">
                      <h3 className="text-sm font-black uppercase text-white mb-2">Extract Fiat</h3>
                      <p className="text-[10px] font-mono text-neutral-500 mb-6">Convert credits to INR via secure UPI.</p>
                      <Button onClick={() => { play("error"); toast.error("MINIMUM 500 CR REQUIRED FOR FIAT EXTRACTION"); }} className="w-full h-12 bg-transparent border-2 border-white/10 hover:border-emerald-500 hover:text-emerald-400 text-white font-black uppercase tracking-widest rounded-xl transition-all">
                          Withdraw Funds
                      </Button>
                  </div>
               </div>
            </div>
          )}
        </ScrollArea>
      </div>

      {/* OVERLAY FOR DRAWERS */}
      {activePanel !== "NONE" && (
        <div onClick={() => setActivePanel("NONE")} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-in fade-in" />
      )}

      {/* SECURE P2P TRANSFER MODAL (Absolute top priority) */}
      {transferTarget && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-in fade-in zoom-in duration-300">
            <div className="w-full max-w-md bg-neutral-950 border border-cyan-500/50 p-8 rounded-3xl shadow-[0_0_80px_rgba(6,182,212,0.2)]">
                <HackerText text="P2P WIRE TRANSFER" className="text-xl font-black text-cyan-400 text-center mb-6" />
                
                <div className="bg-black p-4 rounded-2xl border border-white/10 mb-6 text-center">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mb-1 block">Recipient Empire</span>
                    <div className="text-lg font-black text-white uppercase tracking-wide truncate">{transferTarget.deployment?.brandData?.name || transferTarget.username}</div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <label className="text-[9px] font-mono text-cyan-500 uppercase tracking-widest">Amount to Wire</label>
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">Avail: {credits} CR</span>
                    </div>
                    <Input 
                        type="number" 
                        value={transferAmount} 
                        onChange={(e) => setTransferAmount(e.target.value)} 
                        placeholder="0"
                        className="h-16 text-center text-3xl font-black bg-cyan-950/10 border-cyan-900/50 focus:border-cyan-400 text-cyan-400 rounded-xl placeholder:text-cyan-900"
                    />
                  </div>
                  
                  <div className="flex gap-3">
                      <Button onClick={() => setTransferTarget(null)} variant="ghost" className="h-14 flex-1 text-xs uppercase font-bold tracking-widest text-neutral-500 hover:text-white hover:bg-white/5 rounded-xl transition-colors">Abort</Button>
                      <Button onClick={handleTransfer} className="h-14 flex-1 text-xs bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">Authorize</Button>
                  </div>
                </div>
            </div>
        </div>
      )}

    </main>
  );
}