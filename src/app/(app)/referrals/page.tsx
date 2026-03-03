"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image"; 
import { useAuth, UserData } from "@/lib/context/auth-context"; 
import { 
  collection, query, where, getDocs, limit, orderBy,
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
  Users, ArrowLeft, Crown, Radar, MessageSquare,
  Send, Trophy, Copy, Globe, ShieldCheck, Activity, Building, Coins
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

export default function SyndicateLobbyPage() {
  const { user, userData } = useAuth();
  const { play } = useSfx();
  
  // STATE
  const [activeTab, setActiveTab] = useState<"NETWORK" | "COMMS" | "OUTREACH" | "VAULT">("NETWORK");
  const [syndicateMembers, setSyndicateMembers] = useState<SyndicateMember[]>([]);
  const [radarTargets, setRadarTargets] = useState<any[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  
  // Syndicate Data
  const syndicateName = "LOYALTIES_SYNDICATE";
  const [vaultBalance, setVaultBalance] = useState(0);

  // Transaction State
  const [transferTarget, setTransferTarget] = useState<SyndicateMember | null>(null);
  const [transferAmount, setTransferAmount] = useState("");
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const credits = userData?.wallet?.credits ?? 0;

  // --- 1. FETCH NETWORK MEMBERS ---
  useEffect(() => {
    if (!userData) return;

    // Fetching all verified founders in the network
    const q = query(
      collection(db, "users"),
      where("status", "==", "active"),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const members = snap.docs.map(doc => {
        const data = doc.data() as UserData;
        return { ...data, id: doc.id, online: true };
      });
      
      // Sort by authority (Credits)
      setSyndicateMembers(members.sort((a, b) => (b.wallet?.credits || 0) - (a.wallet?.credits || 0)));
      
      // Calculate total network value (Gamification)
      const totalBank = members.reduce((sum, m) => sum + (m.wallet?.credits || 0), 0);
      setVaultBalance(totalBank * 10); 
    });

    return () => unsubscribe();
  }, [userData]);

  // --- 2. REAL-TIME COMMS (Founder Chat) ---
  useEffect(() => {
    if (activeTab !== "COMMS") return;

    const chatQuery = query(
      collection(db, "network_messages"),
      orderBy("timestamp", "asc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(chatQuery, (snap) => {
      const msgs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message));
      setMessages(msgs);
      setTimeout(scrollToBottom, 100);
    });

    return () => unsubscribe();
  }, [activeTab]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // --- 3. SEND MESSAGE ---
  const sendMessage = async () => {
    if (!newMessage.trim() || !userData) return;
    setSending(true);
    play("click"); 

    try {
      await addDoc(collection(db, "network_messages"), {
        text: newMessage.trim(),
        senderId: userData.uid,
        senderName: userData.brandName || userData.username, 
        timestamp: serverTimestamp()
      });
      setNewMessage("");
      play("success"); 
    } catch (e) {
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
            { id: "1", name: "Apex Dynamics", industry: "SaaS", potential: 500 },
            { id: "2", name: "Nexus Commerce", industry: "E-Commerce", potential: 850 },
            { id: "3", name: "Volt Web3", industry: "Blockchain", potential: 1200 },
        ]);
        play("success");
        setLoading(false);
    }, 2000);
  };

  // --- 5. SECURE PEER WIRE TRANSFER (Clearing House Logic) ---
  const handleTransfer = async () => {
    if (!transferTarget || !user || !userData) return;
    const amount = parseInt(transferAmount);
    if (isNaN(amount) || amount <= 0 || amount > credits) return toast.error("INVALID FUNDS");

    play("kaching");
    try {
      // 1. Deduct funds from sender
      await updateDoc(doc(db, "users", user.uid), { 
        "wallet.credits": increment(-amount) 
      });

      // 2. Submit Transfer Request to Admin Clearing House
      await addDoc(collection(db, "transfer_requests"), {
        senderId: user.uid,
        senderName: userData.brandName || userData.username,
        receiverId: transferTarget.id,
        receiverName: transferTarget.brandName || transferTarget.username,
        amount: amount,
        status: "pending_clearance",
        timestamp: serverTimestamp()
      });
      
      toast.success(`TRANSFER SUBMITTED // AWAITING HQ CLEARANCE`);
      setTransferTarget(null);
      setTransferAmount("");
    } catch (e) { 
      toast.error("WIRE TRANSFER FAILED"); 
    }
  };

  const getAffiliateLink = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://loyalties.io';
    return `${origin}/auth/signup?ref=${user?.uid}`;
  };

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-900 selection:text-white">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/images/radar-bg.jpg" alt="Grid" fill priority className="object-cover opacity-10 grayscale contrast-150" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
      </div>

      <SoundPrompter />
      <Background />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-cyan-900/60 bg-black/90 backdrop-blur-2xl">
        <div className="px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group self-start md:self-center">
            <div className="w-12 h-12 border border-cyan-600/40 bg-black/60 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 transition-all rounded-lg">
              <ArrowLeft size={24} className="text-neutral-500 group-hover:text-cyan-400" />
            </div>
            <span className="text-sm font-mono text-neutral-400 uppercase tracking-widest hidden md:inline group-hover:text-white transition-colors">Return to Dashboard</span>
          </TransitionLink>

          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Building size={28} className="text-cyan-500" />
              <HackerText text={syndicateName} className="text-3xl md:text-4xl font-black text-white tracking-widest" />
            </div>
            <div className="flex items-center justify-center gap-6 text-xs font-mono text-cyan-600 uppercase tracking-widest">
              <span>{syndicateMembers.length} Verified Partners</span>
              <span>•</span>
              <span className="text-blue-400 flex items-center gap-1"><Activity size={12}/> Network TVL: {vaultBalance.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex gap-2 self-end md:self-center">
             <div className="bg-cyan-950/30 border border-cyan-500/30 px-4 py-2 rounded-lg text-xs font-mono text-cyan-400 flex items-center gap-2">
                <Globe size={14} /> Global Status: ACTIVE
             </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex border-t border-white/10 overflow-x-auto no-scrollbar">
          <button onClick={() => setActiveTab("NETWORK")} className={cn("flex-1 min-w-[100px] py-4 text-sm font-black uppercase tracking-widest transition-all border-b-2", activeTab === "NETWORK" ? "bg-cyan-950/40 text-cyan-400 border-cyan-500" : "text-neutral-600 border-transparent hover:text-white")}>
            <Users size={18} className="inline mr-2 mb-0.5" /> Network
          </button>
          <button onClick={() => setActiveTab("COMMS")} className={cn("flex-1 min-w-[100px] py-4 text-sm font-black uppercase tracking-widest transition-all border-b-2", activeTab === "COMMS" ? "bg-blue-950/40 text-blue-400 border-blue-500" : "text-neutral-600 border-transparent hover:text-white")}>
            <MessageSquare size={18} className="inline mr-2 mb-0.5" /> Comms
          </button>
          <button onClick={() => { setActiveTab("OUTREACH"); scanRadar(); }} className={cn("flex-1 min-w-[100px] py-4 text-sm font-black uppercase tracking-widest transition-all border-b-2", activeTab === "OUTREACH" ? "bg-purple-950/40 text-purple-400 border-purple-500" : "text-neutral-600 border-transparent hover:text-white")}>
            <Radar size={18} className="inline mr-2 mb-0.5" /> Outreach
          </button>
          <button onClick={() => setActiveTab("VAULT")} className={cn("flex-1 min-w-[100px] py-4 text-sm font-black uppercase tracking-widest transition-all border-b-2", activeTab === "VAULT" ? "bg-green-950/40 text-green-400 border-green-500" : "text-neutral-600 border-transparent hover:text-white")}>
            <Coins size={18} className="inline mr-2 mb-0.5" /> Rewards
          </button>
        </div>
      </header>

      {/* MAIN LOBBY CONTENT */}
      <div className="relative z-40 flex-1 p-4 md:p-8 overflow-hidden flex flex-col">

        {/* 1. NETWORK TAB (Roster) */}
        {activeTab === "NETWORK" && (
          <div className="h-full flex flex-col max-w-6xl mx-auto w-full">
            <div className="flex justify-between items-end mb-8">
                <div>
                  <HackerText text="VERIFIED_PARTNERS" className="text-3xl font-black text-white" />
                  <p className="text-xs font-mono text-cyan-500 uppercase tracking-widest mt-2">Connect and collaborate with network operators.</p>
                </div>
            </div>
            
            <ScrollArea className="flex-1 -mr-4 pr-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-20">
                {syndicateMembers.map((member) => (
                  <div key={member.id} className="bg-black/60 border border-white/10 p-5 rounded-2xl flex items-center justify-between group hover:border-cyan-500/50 hover:bg-cyan-950/10 transition-all">
                    <div className="flex items-center gap-5">
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/20 group-hover:border-cyan-400 transition-colors">
                        <Image src={member.avatar || "/avatars/1.jpg"} alt="" fill className="object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-lg text-white uppercase">{member.brandName || member.username}</span>
                          {member.membership?.tier === "sovereign" && <Crown size={14} className="text-yellow-500" />}
                        </div>
                        <div className="text-[10px] font-mono text-neutral-500 uppercase flex gap-3 mt-1">
                            <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-cyan-600"/> {member.membership?.tier || "Founder"}</span>
                            <span className="text-cyan-600">•</span>
                            <span className="flex items-center gap-1"><Activity size={12} className="text-blue-500"/> OP LEVEL: HIGH</span>
                        </div>
                      </div>
                    </div>
                    
                    {member.id !== user?.uid && (
                        <Button 
                            size="sm" 
                            onClick={() => setTransferTarget(member)}
                            className="bg-black border border-white/20 hover:border-cyan-500 hover:text-cyan-400 text-xs uppercase font-bold h-10 px-4 rounded-lg transition-all"
                        >
                            Wire Credits
                        </Button>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}

        {/* 2. CHAT TAB (Comms) */}
        {activeTab === "COMMS" && (
          <div className="h-full flex flex-col max-w-4xl mx-auto w-full bg-neutral-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-white/10 bg-black flex justify-between items-center">
                <span className="text-xs font-mono text-cyan-500 uppercase tracking-widest flex items-center gap-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" /> Encrypted Founder Channel
                </span>
            </div>
            
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.senderId === user?.uid ? "self-end items-end" : "self-start items-start")}>
                    <span className="text-[10px] font-bold tracking-widest text-neutral-500 mb-1.5 uppercase">{msg.senderName}</span>
                    <div className={cn("px-5 py-3 rounded-2xl text-sm leading-relaxed", msg.senderId === user?.uid ? "bg-blue-600 text-white rounded-br-none" : "bg-neutral-900 text-gray-200 border border-white/5 rounded-bl-none")}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="p-4 bg-black border-t border-white/10 flex gap-3">
              <Input 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Transmit Strategy / Ask Council..."
                className="h-14 bg-neutral-900 border-white/10 text-white placeholder:text-neutral-600 focus:border-blue-500 rounded-xl"
                disabled={sending}
              />
              <Button onClick={sendMessage} disabled={sending} className="h-14 w-14 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-500/20">
                <Send size={20} />
              </Button>
            </div>
          </div>
        )}

        {/* 3. RADAR TAB (Outreach / Affiliates) */}
        {activeTab === "OUTREACH" && (
          <div className="h-full flex flex-col max-w-6xl mx-auto w-full">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                <div>
                  <HackerText text="Affiliate_Radar" className="text-3xl font-black text-purple-400 mb-2" />
                  <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Identify leads. Send invites. Earn network credits.</p>
                </div>
                <div className="flex gap-3">
                  <Input value={getAffiliateLink()} readOnly className="w-64 bg-black border-purple-500/30 text-purple-300 font-mono text-xs h-12 rounded-lg" />
                  <Button onClick={() => { play("click"); navigator.clipboard.writeText(getAffiliateLink()); toast.success("LINK COPIED TO CLIPBOARD"); }} className="h-12 bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase tracking-widest rounded-lg">
                      <Copy size={16} className="mr-2" /> Copy
                  </Button>
                </div>
             </div>

             {loading ? (
                 <div className="flex-1 flex flex-col items-center justify-center">
                     <Radar size={48} className="text-purple-500 mx-auto mb-6 animate-spin-slow" />
                     <HackerText text="SCANNING_INDUSTRY_LEADS..." className="text-lg text-purple-400 animate-pulse" />
                 </div>
             ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-20">
                     {radarTargets.map((target) => (
                         <div key={target.id} className="bg-neutral-950 border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center hover:border-purple-500/50 transition-all group">
                             <div className="w-16 h-16 rounded-2xl bg-purple-950/30 border border-purple-900/50 flex items-center justify-center mb-6">
                                <Building size={28} className="text-purple-400" />
                             </div>
                             <h3 className="text-xl font-black text-white uppercase mb-2">{target.name}</h3>
                             <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-8 uppercase tracking-widest">
                                <span>{target.industry}</span>
                                <span>•</span>
                                <span className="text-purple-400">{target.potential} CR Potential</span>
                             </div>
                             <Button onClick={() => { play("success"); toast.success(`INVITATION DISPATCHED TO ${target.name}`); setRadarTargets(prev => prev.filter(t => t.id !== target.id)); }} className="w-full h-12 bg-transparent border-2 border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white font-black uppercase text-xs tracking-[0.2em] rounded-xl transition-all">
                                 Dispatch Invite
                             </Button>
                         </div>
                     ))}
                 </div>
             )}
          </div>
        )}

        {/* 4. REWARDS TAB (Vault) */}
        {activeTab === "VAULT" && (
          <div className="h-full flex flex-col items-center justify-center max-w-3xl mx-auto w-full">
             <div className="relative mb-12">
                <div className="absolute inset-0 bg-green-500/20 blur-[80px] rounded-full animate-pulse" />
                <Coins size={80} className="text-green-400 relative z-10" />
             </div>
             
             <h2 className="text-6xl font-black text-white mb-4 tracking-tighter">
                {credits.toLocaleString()} <span className="text-green-500 text-4xl">CR</span>
             </h2>
             <p className="text-sm font-mono text-neutral-400 uppercase tracking-widest mb-12 text-center">
                Available Marketing Credits <br/> Earn more by referring partners via the Outreach tab.
             </p>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl text-center flex flex-col justify-between">
                    <h3 className="text-lg font-black uppercase text-white mb-2">Deploy Upgrades</h3>
                    <p className="text-xs font-mono text-neutral-500 mb-8">Use your credits to build architecture or launch PR campaigns.</p>
                    <TransitionLink href="/dashboard">
                        <Button asChild className="w-full h-14 bg-white text-black hover:bg-neutral-200 font-black uppercase tracking-widest rounded-xl">
                            Enter Pipeline
                        </Button>
                    </TransitionLink>
                </div>
                <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl text-center flex flex-col justify-between">
                    <h3 className="text-lg font-black uppercase text-white mb-2">Claim Payout</h3>
                    <p className="text-xs font-mono text-neutral-500 mb-8">Convert earned affiliate credits into fiat currency (UPI/Wire).</p>
                    <Button onClick={() => { play("error"); toast.error("MINIMUM 500 CR REQUIRED FOR FIAT WITHDRAWAL"); }} className="w-full h-14 bg-transparent border-2 border-white/20 hover:border-green-500 hover:text-green-400 text-white font-black uppercase tracking-widest rounded-xl transition-all">
                        Withdraw Fiat
                    </Button>
                </div>
             </div>
          </div>
        )}

      </div>

      {/* SECURE WIRE TRANSFER MODAL */}
      {transferTarget && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-200">
            <div className="w-full max-w-md bg-neutral-950 border border-cyan-500/30 p-10 rounded-3xl shadow-[0_0_50px_rgba(8,145,178,0.1)]">
                <HackerText text="Wire Transfer" className="text-2xl font-black text-cyan-400 text-center mb-8" />
                
                <div className="bg-black p-5 rounded-xl border border-white/5 mb-8 text-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1 block">Recipient Node</span>
                    <div className="text-xl font-black text-white uppercase">{transferTarget.brandName || transferTarget.username}</div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest ml-1 mb-2 block">Amount (CR)</label>
                    <Input 
                        type="number" 
                        value={transferAmount} 
                        onChange={(e) => setTransferAmount(e.target.value)} 
                        placeholder="0"
                        className="h-16 text-center text-2xl font-black bg-cyan-950/20 border-cyan-900/50 focus:border-cyan-500 text-cyan-400 rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                      <Button onClick={() => setTransferTarget(null)} variant="ghost" className="h-14 uppercase font-bold text-neutral-500 hover:text-white rounded-xl">Abort</Button>
                      <Button onClick={handleTransfer} className="h-14 bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase tracking-widest rounded-xl shadow-lg shadow-cyan-600/20">Authorize</Button>
                  </div>
                </div>
            </div>
        </div>
      )}

    </main>
  );
}