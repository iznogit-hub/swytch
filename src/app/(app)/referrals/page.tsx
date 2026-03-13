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
  Target, MessageSquareDashed, AlertTriangle, Flame, Skull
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
  
  // DATA STATE
  const [networkMembers, setNetworkMembers] = useState<SyndicateMember[]>([]);
  const [radarTargets, setRadarTargets] = useState<any[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [glitch, setGlitch] = useState(false);
  
  const networkName = "FOUNDERS_NETWORK";
  const [vaultBalance, setVaultBalance] = useState(0);

  // Transaction State
  const [transferTarget, setTransferTarget] = useState<SyndicateMember | null>(null);
  const [transferAmount, setTransferAmount] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const credits = userData?.wallet?.credits ?? 0;

  // --- ATMOSPHERIC GLITCH ---
  useEffect(() => {
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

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
    <main className={cn(
        "relative h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/images/radar-bg.jpg" alt="Grid" fill priority className="object-cover opacity-[0.15] grayscale contrast-150 mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/95" />
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <SoundPrompter />
      
      {/* 📡 TOP HUD */}
      <header className="relative z-40 flex-none border-b border-cyan-500/30 bg-black/60 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="px-6 py-5 flex items-center justify-between">
          
          {/* BACK TO DASHBOARD */}
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-white/10 bg-black/50 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all rounded-xl">
              <ArrowLeft size={20} className="text-neutral-500 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div className="hidden md:block">
               <span className="block text-xs font-black italic text-cyan-500 uppercase tracking-widest group-hover:text-white transition-colors">Command Center</span>
               <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-[0.3em]">Return to Mainframe</span>
            </div>
          </TransitionLink>

          {/* CENTER STAGE */}
          <div className="flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-3 mb-1">
              <Building size={18} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
              <HackerText text={networkName} className="text-xl md:text-3xl font-black italic text-white tracking-[0.2em] font-orbitron drop-shadow-md" />
            </div>
            <div className="flex items-center gap-3 text-[9px] font-mono text-neutral-400 uppercase tracking-widest bg-cyan-950/30 px-4 py-1 rounded-full border border-cyan-500/20">
              <span className="text-cyan-400 animate-pulse flex items-center gap-1.5 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"><Globe size={12} /> Live Feed Active</span>
              <span className="hidden md:inline text-white/20">|</span>
              <span className="hidden md:flex items-center gap-1.5 text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]"><Activity size={12}/> Net TVL: ₹{vaultBalance.toLocaleString()}</span>
            </div>
          </div>

          {/* RIGHT SIDE STATS */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-5 py-2.5 bg-black/50 backdrop-blur-md border border-cyan-500/30 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <Coins size={16} className="text-cyan-400" />
              <div>
                <div className="text-[9px] font-mono text-cyan-500 uppercase tracking-widest leading-none mb-1">Network Capital</div>
                <div className="text-sm font-black italic text-cyan-400 tabular-nums leading-none drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">{credits.toLocaleString()} CR</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 🖥️ UNIFIED HUD GRID */}
      <div className="flex-1 overflow-y-auto lg:overflow-hidden p-4 md:p-6 lg:p-8 relative z-10">
        <div className="max-w-[1800px] mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[1200px] lg:min-h-0">
          
          {/* === LEFT COLUMN: THE DIRECTORY === */}
          <div className="lg:col-span-3 flex flex-col bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
             <div className="p-6 border-b border-white/10 bg-black/40 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <Users className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" size={20} />
                   <h2 className="text-lg font-black italic uppercase text-white tracking-widest drop-shadow-md">Directory</h2>
                </div>
                <span className="bg-cyan-950/50 text-cyan-400 text-[9px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">{networkMembers.length} ONLINE</span>
             </div>
             
             <ScrollArea className="flex-1 p-4">
                <div className="space-y-3 pb-6">
                  {networkMembers.map((member) => (
                    <div key={member.id} className="bg-black border border-white/5 p-4 rounded-2xl flex flex-col group hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 group-hover:border-cyan-400 transition-colors shrink-0">
                          <Image src={member.avatar || "/avatars/1.jpg"} alt="" fill className="object-cover mix-blend-screen grayscale group-hover:grayscale-0 transition-all" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <div className="flex items-center gap-2 mb-1 truncate">
                            <span className="font-black text-sm text-white uppercase truncate tracking-wide">{member.deployment?.brandData?.name || member.username}</span>
                            {member.membership?.tier === "sovereign" && <Crown size={12} className="text-yellow-400 shrink-0 drop-shadow-[0_0_5px_rgba(234,179,8,0.8)]" />}
                          </div>
                          <div className="text-[9px] font-mono text-neutral-500 uppercase flex gap-2 items-center tracking-wider">
                              <span className="flex items-center gap-1"><ShieldCheck size={10} className="text-cyan-500"/> {member.membership?.tier || "Founder"}</span>
                              <span className="text-white/10">|</span>
                              <span className="text-emerald-500"><Zap size={10} className="inline mr-1"/>Deployed</span>
                          </div>
                        </div>
                      </div>
                      {member.id !== user?.uid && (
                          <Button 
                              size="sm" 
                              onClick={() => setTransferTarget(member)}
                              className="w-full bg-cyan-950/20 border border-cyan-900/50 hover:border-cyan-400 hover:text-black hover:bg-cyan-500 text-cyan-400 text-[10px] uppercase font-black italic tracking-widest h-10 rounded-xl transition-all"
                          >
                              Wire Credits <ArrowUpRight size={14} className="ml-2"/>
                          </Button>
                      )}
                    </div>
                  ))}
                </div>
             </ScrollArea>
          </div>

          {/* === CENTER COLUMN: GLOBAL COMMS === */}
          <div className="lg:col-span-6 flex flex-col bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)]">
             <div className="p-6 border-b border-cyan-500/30 bg-black/40 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <Terminal className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" size={20} />
                   <div>
                     <h2 className="text-lg font-black italic uppercase text-white tracking-widest drop-shadow-md">Global Comms</h2>
                     <p className="text-[9px] font-mono text-cyan-500/80 uppercase tracking-widest">Encrypted Syndicate Channel</p>
                   </div>
                </div>
                <Lock size={16} className="text-cyan-500/50" />
             </div>

             <ScrollArea className="flex-1 p-6 bg-[url('/noise.png')] opacity-95 mix-blend-screen">
                <div className="flex flex-col gap-6 max-w-2xl mx-auto">
                  {messages.length === 0 ? (
                     <div className="text-center mt-20 text-cyan-500/50 font-mono text-xs animate-pulse tracking-widest uppercase">
                       Awaiting network transmissions...
                     </div>
                  ) : (
                    messages.map((msg) => (
                      <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.senderId === user?.uid ? "self-end items-end" : "self-start items-start")}>
                        <span className="text-[9px] font-mono tracking-widest text-neutral-400 mb-1.5 uppercase flex items-center gap-2">
                          {msg.senderId !== user?.uid && <Terminal size={10} className="text-cyan-400"/>}
                          {msg.senderName}
                        </span>
                        <div className={cn(
                           "px-5 py-3.5 rounded-2xl text-sm leading-relaxed font-mono shadow-md backdrop-blur-md", 
                           msg.senderId === user?.uid 
                              ? "bg-cyan-600 text-black font-bold rounded-br-none shadow-[0_0_15px_rgba(6,182,212,0.3)]" 
                              : "bg-black/80 text-cyan-50 border border-cyan-500/20 rounded-bl-none"
                        )}>
                          {msg.text}
                        </div>
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>
             </ScrollArea>

             <div className="p-6 bg-black/80 backdrop-blur-2xl border-t border-cyan-500/30 shrink-0">
                <form onSubmit={sendMessage} className="relative flex items-center">
                  <MessageSquareDashed size={20} className="absolute left-5 text-cyan-500/50" />
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="BROADCAST TO NETWORK..."
                    className="w-full h-16 pl-14 pr-16 bg-black border-cyan-500/30 text-white font-mono text-sm focus:border-cyan-400 rounded-2xl shadow-inner placeholder:text-neutral-600 transition-colors"
                  />
                  <button 
                    type="submit" 
                    disabled={sending || !newMessage.trim()}
                    className="absolute right-2 w-12 h-12 flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 text-black rounded-xl disabled:opacity-50 disabled:bg-neutral-800 disabled:text-neutral-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  >
                    <Send size={18} className="ml-1" />
                  </button>
                </form>
             </div>
          </div>

          {/* === RIGHT COLUMN: LEDGER & EXPANSION === */}
          <div className="lg:col-span-3 flex flex-col gap-6">
             
             {/* Ledger Module */}
             <div className="flex flex-col bg-black/60 backdrop-blur-xl border border-emerald-500/30 rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.1)] p-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none" />
                <div className="flex items-center gap-3 mb-8 relative z-10">
                   <Coins className="text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]" size={20} />
                   <h2 className="text-lg font-black italic uppercase text-white tracking-widest drop-shadow-md">Revenue Ledger</h2>
                </div>
                
                <div className="mb-8 relative z-10">
                  <div className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.4em] mb-2">Available Capital</div>
                  <h2 className="text-5xl font-black italic text-white tracking-tighter leading-none flex items-end drop-shadow-md">
                     {credits.toLocaleString()} <span className="text-emerald-400 text-2xl ml-2 mb-1 not-italic">CR</span>
                  </h2>
                </div>

                <div className="space-y-3 relative z-10">
                   <TransitionLink href="/dashboard">
                      <Button asChild className="w-full h-12 bg-emerald-600 hover:bg-emerald-500 text-black font-black italic uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all">
                          <span>Open Armory</span>
                      </Button>
                   </TransitionLink>
                   <Button onClick={() => { play("error"); toast.error("MINIMUM 500 CR REQUIRED FOR FIAT EXTRACTION"); }} className="w-full h-12 bg-black border border-white/10 hover:border-emerald-400 hover:text-emerald-400 text-neutral-400 font-bold uppercase text-[10px] tracking-widest rounded-xl transition-all">
                      Extract Fiat
                   </Button>
                </div>
             </div>

             {/* Expansion Radar Module */}
             <div className="flex-1 flex flex-col bg-black/60 backdrop-blur-xl border border-purple-500/30 rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.1)] p-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />
                <div className="flex items-center gap-3 mb-6 relative z-10">
                   <Radar className="text-purple-400 drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]" size={20} />
                   <h2 className="text-lg font-black italic uppercase text-white tracking-widest drop-shadow-md">Radar</h2>
                </div>

                <div className="space-y-6 relative z-10 flex-1 flex flex-col">
                   <div className="bg-black/50 border border-purple-500/20 p-4 rounded-2xl shadow-inner">
                     <p className="text-[9px] font-mono text-purple-400 uppercase tracking-widest mb-2">Affiliate Intel Link</p>
                     <div className="flex gap-2">
                       <Input value={getAffiliateLink()} readOnly className="flex-1 bg-black border-white/10 text-purple-200 font-mono text-xs h-12 rounded-xl focus:border-purple-400 transition-colors" />
                       <Button onClick={() => { play("click"); navigator.clipboard.writeText(getAffiliateLink()); toast.success("LINK COPIED TO CLIPBOARD"); }} className="h-12 w-12 bg-purple-600 hover:bg-purple-500 text-white rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                           <Copy size={16} />
                       </Button>
                     </div>
                   </div>

                   <Button onClick={scanRadar} disabled={loading} className="w-full h-14 bg-transparent border-2 border-purple-500/50 text-purple-400 hover:bg-purple-600 hover:text-white hover:border-purple-600 font-black italic uppercase text-[10px] tracking-[0.2em] rounded-2xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                      {loading ? "Scanning Frequencies..." : "Scan Targets"}
                   </Button>

                   <ScrollArea className="flex-1 -mx-2 px-2">
                     {loading ? (
                         <div className="flex flex-col items-center justify-center py-10 h-full">
                             <Radar size={40} className="text-purple-500 mb-4 animate-spin-slow opacity-80" />
                             <HackerText text="LOCATING_TARGETS..." className="text-xs text-purple-400 animate-pulse tracking-widest" />
                         </div>
                     ) : (
                         <div className="space-y-3 pb-4">
                             {radarTargets.map((target) => (
                                 <div key={target.id} className="bg-black/80 border border-white/5 p-4 rounded-2xl flex flex-col hover:border-purple-500/40 transition-all group">
                                     <div className="flex items-center gap-3 mb-3">
                                       <div className="w-10 h-10 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 shadow-inner">
                                          <Target size={16} className="text-purple-400" />
                                       </div>
                                       <div>
                                         <h3 className="text-xs font-black italic text-white uppercase tracking-wider mb-0.5">{target.name}</h3>
                                         <div className="text-[9px] font-mono text-neutral-500 uppercase flex gap-2">
                                           <span>{target.industry}</span>
                                           <span className="text-white/20">|</span>
                                           <span className="text-purple-400">EST. {target.potential} CR</span>
                                         </div>
                                       </div>
                                     </div>
                                     <Button onClick={() => { play("success"); toast.success(`INVITATION DISPATCHED TO ${target.name}`); setRadarTargets(prev => prev.filter(t => t.id !== target.id)); }} className="w-full h-10 bg-purple-950/40 hover:bg-purple-600 text-purple-300 hover:text-white font-bold uppercase text-[9px] tracking-widest rounded-xl transition-colors">
                                         Dispatch Invite
                                     </Button>
                                 </div>
                             ))}
                         </div>
                     )}
                   </ScrollArea>
                </div>
             </div>

          </div>

        </div>
      </div>

      {/* SECURE P2P TRANSFER MODAL */}
      {transferTarget && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 animate-in fade-in zoom-in duration-300">
            <div className="w-full max-w-md bg-black/80 border border-cyan-500/50 p-8 md:p-10 rounded-[3rem] shadow-[0_0_80px_rgba(6,182,212,0.3)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-600" />
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-600/20 blur-[80px] rounded-full pointer-events-none" />

                <HackerText text="P2P WIRE TRANSFER" className="text-2xl font-black italic text-cyan-400 text-center mb-8 drop-shadow-md" />
                
                <div className="bg-black/50 p-5 rounded-2xl border border-white/10 mb-8 text-center shadow-inner relative z-10">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 block">Recipient Empire</span>
                    <div className="text-xl font-black italic text-white uppercase tracking-wider truncate">{transferTarget.deployment?.brandData?.name || transferTarget.username}</div>
                </div>

                <div className="space-y-8 relative z-10">
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <label className="text-[10px] font-mono text-cyan-500 font-bold uppercase tracking-widest">Amount to Wire</label>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">Avail: {credits} CR</span>
                    </div>
                    <Input 
                        type="number" 
                        value={transferAmount} 
                        onChange={(e) => setTransferAmount(e.target.value)} 
                        placeholder="0"
                        className="h-20 text-center text-4xl font-black italic bg-black/80 border-cyan-500/40 focus:border-cyan-400 text-cyan-400 rounded-2xl placeholder:text-cyan-900/50 shadow-inner transition-colors"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                      <Button onClick={() => setTransferTarget(null)} variant="ghost" className="h-16 flex-1 text-xs uppercase font-bold tracking-widest text-neutral-500 hover:text-white hover:bg-white/10 rounded-2xl transition-colors border border-transparent hover:border-white/20">Abort</Button>
                      <Button onClick={handleTransfer} className="h-16 flex-1 text-xs bg-cyan-600 hover:bg-cyan-500 text-black font-black italic uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all">Authorize</Button>
                  </div>
                </div>
            </div>
        </div>
      )}

      {/* FOOTER TICKER */}
      <div className="flex-none w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-[100] relative">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        GLOBAL COMMS SECURE
                    </span>
                    <Zap size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        NETWORK SYNCHRONIZED
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        FUNDS VERIFIED
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}