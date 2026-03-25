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
import { TransitionLink } from "@/components/ui/transition-link";
import { 
  Users, ArrowLeft, Crown, Link as LinkIcon,
  Send, Copy, Globe, ShieldCheck, Building, Wallet,
  MessageSquare, Lock, ArrowUpRight, CheckCircle2,
  TrendingUp, Search, Award
} from "lucide-react";
import { toast } from "sonner";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- TYPES ---
interface Message {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  timestamp: Timestamp;
}

interface CommunityMember extends UserData {
  id: string;
  online: boolean;
}

export default function FoundersNetworkPage() {
  const { user, userData } = useAuth();
  const { play } = useSfx();
  
  // DATA STATE
  const [networkMembers, setNetworkMembers] = useState<CommunityMember[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  
  const [totalNetworkCredits, setTotalNetworkCredits] = useState(0);

  // Transaction State
  const [transferTarget, setTransferTarget] = useState<CommunityMember | null>(null);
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
      
      // Calculate total network value (just for a fun community stat)
      const totalBank = members.reduce((sum, m) => sum + (m.wallet?.credits || 0), 0);
      setTotalNetworkCredits(totalBank); 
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
    } catch (err) {
      toast.error("Message failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  // --- 4. SECURE PEER TRANSFER ---
  const handleTransfer = async () => {
    if (!transferTarget || !user || !userData) return;
    const amount = parseInt(transferAmount);
    if (isNaN(amount) || amount <= 0 || amount > credits) {
        return toast.error("Invalid Amount", { description: "Please enter a valid credit amount within your balance." });
    }

    play("success");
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
      
      toast.success(`Credits Sent Successfully!`, { description: `${amount} CR sent to ${transferTarget.deployment?.brandData?.name || transferTarget.username}.` });
      setTransferTarget(null);
      setTransferAmount("");
    } catch (err) { 
      toast.error("Transfer failed. Please try again."); 
    }
  };

  const getAffiliateLink = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://loyalties.io';
    return `${origin}/auth/signup?ref=${user?.uid}`;
  };

  if (!userData) return null;

  return (
    <main className="relative h-screen bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 🌐 ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 blur-[100px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50/50 blur-[100px] rounded-full mix-blend-multiply" />
      </div>
      
      {/* 📡 TOP HEADER */}
      <header className="relative z-40 flex-none border-b border-slate-200 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="px-6 py-5 flex items-center justify-between max-w-[1800px] mx-auto w-full">
          
          {/* BACK TO DASHBOARD */}
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-slate-200 bg-slate-50 flex items-center justify-center group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all rounded-xl shadow-sm">
              <ArrowLeft size={20} className="text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </div>
            <div className="hidden md:block">
               <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">Founders Community</h1>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">Network & Collaborate</p>
            </div>
          </TransitionLink>

          {/* CENTER STAGE */}
          <div className="flex flex-col items-center justify-center absolute left-1/2 -translate-x-1/2 hidden lg:flex">
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full shadow-sm mb-1">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Community Live</span>
            </div>
            <p className="text-xs font-bold text-slate-500 tracking-wide">{networkMembers.length} Active Businesses Verified</p>
          </div>

          {/* RIGHT SIDE STATS */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-5 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm">
              <Wallet size={18} className="text-indigo-600" />
              <div>
                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Your Wallet</div>
                <div className="text-sm font-black text-slate-900 tabular-nums leading-none">{credits.toLocaleString()} CR</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 🖥️ UNIFIED HUD GRID */}
      <div className="flex-1 overflow-y-auto lg:overflow-hidden p-4 md:p-6 lg:p-8 relative z-10">
        <div className="max-w-[1800px] mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[1000px] lg:min-h-0">
          
          {/* === LEFT COLUMN: THE DIRECTORY === */}
          <div className="lg:col-span-3 flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/40">
             <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <Users className="text-indigo-600" size={22} />
                   <h2 className="text-lg font-black uppercase text-slate-900 tracking-tight">Directory</h2>
                </div>
                <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">{networkMembers.length} Members</span>
             </div>
             
             <ScrollArea className="flex-1 p-4 bg-slate-50/50">
                <div className="space-y-3 pb-6">
                  {networkMembers.map((member) => (
                    <div key={member.id} className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col group hover:border-indigo-300 hover:shadow-md transition-all">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-100 bg-slate-100 shrink-0">
                          <Image src={member.avatar || "/avatars/1.jpg"} alt="" fill className="object-cover" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <div className="flex items-center gap-2 mb-1 truncate">
                            <span className="font-bold text-sm text-slate-900 uppercase truncate tracking-wide">{member.deployment?.brandData?.name || member.username}</span>
                            {member.membership?.tier === "sovereign" && <Crown size={14} className="text-orange-500 shrink-0" />}
                          </div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase flex gap-2 items-center tracking-wider">
                              <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-indigo-500"/> {member.membership?.tier || "Founder"}</span>
                              <span className="text-slate-300">|</span>
                              <span className="text-emerald-600 flex items-center"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"/> Verified</span>
                          </div>
                        </div>
                      </div>
                      {member.id !== user?.uid && (
                          <Button 
                              size="sm" 
                              onClick={() => setTransferTarget(member)}
                              variant="outline"
                              className="w-full border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 text-[10px] uppercase font-bold tracking-wider h-10 rounded-xl transition-all"
                          >
                              Send Credits <ArrowUpRight size={14} className="ml-2"/>
                          </Button>
                      )}
                    </div>
                  ))}
                </div>
             </ScrollArea>
          </div>

          {/* === CENTER COLUMN: COMMUNITY LOUNGE === */}
          <div className="lg:col-span-6 flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/40">
             <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <MessageSquare className="text-indigo-600" size={22} />
                   <div>
                     <h2 className="text-lg font-black uppercase text-slate-900 tracking-tight">Community Lounge</h2>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Discuss strategies, seek help, network</p>
                   </div>
                </div>
                <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Lock size={12} /> Members Only
                </div>
             </div>

             <ScrollArea className="flex-1 p-6 bg-slate-50/50">
                <div className="flex flex-col gap-6 max-w-2xl mx-auto">
                  {messages.length === 0 ? (
                     <div className="text-center mt-20 text-slate-400 font-bold text-xs tracking-widest uppercase">
                       Start the conversation...
                     </div>
                  ) : (
                    messages.map((msg) => (
                      <div key={msg.id} className={cn("flex flex-col max-w-[85%]", msg.senderId === user?.uid ? "self-end items-end" : "self-start items-start")}>
                        <span className="text-[10px] font-bold tracking-widest text-slate-500 mb-1.5 uppercase flex items-center gap-1.5">
                          {msg.senderId !== user?.uid && <Building size={12} className="text-indigo-400"/>}
                          {msg.senderName}
                        </span>
                        <div className={cn(
                           "px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm", 
                           msg.senderId === user?.uid 
                              ? "bg-indigo-600 text-white font-medium rounded-br-none" 
                              : "bg-white text-slate-800 border border-slate-200 rounded-bl-none"
                        )}>
                          {msg.text}
                        </div>
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>
             </ScrollArea>

             <div className="p-4 md:p-6 bg-white border-t border-slate-100 shrink-0">
                <form onSubmit={sendMessage} className="relative flex items-center">
                  <Input 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message to the community..."
                    className="w-full h-14 pl-6 pr-16 bg-slate-50 border-slate-200 text-slate-900 text-sm focus:border-indigo-400 focus:bg-white rounded-2xl shadow-inner transition-colors"
                  />
                  <button 
                    type="submit" 
                    disabled={sending || !newMessage.trim()}
                    className="absolute right-2 w-10 h-10 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 transition-all shadow-sm"
                  >
                    <Send size={16} className="ml-1" />
                  </button>
                </form>
             </div>
          </div>

          {/* === RIGHT COLUMN: WALLET & AFFILIATE === */}
          <div className="lg:col-span-3 flex flex-col gap-6">
             
             {/* Wallet Module */}
             <div className="flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/40 p-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 blur-[40px] rounded-full pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-6 relative z-10">
                   <Wallet className="text-indigo-600" size={24} />
                   <h2 className="text-xl font-black uppercase text-slate-900 tracking-tight">Your Wallet</h2>
                </div>
                
                <div className="mb-8 relative z-10 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Available Balance</div>
                  <h2 className="text-4xl font-black text-indigo-700 tracking-tighter leading-none flex items-end">
                     {credits.toLocaleString()} <span className="text-indigo-400 text-lg ml-2 mb-1 font-bold">CR</span>
                  </h2>
                </div>

                <div className="space-y-3 relative z-10">
                   <TransitionLink href="/dashboard">
                      <Button asChild className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider rounded-xl shadow-md transition-all text-xs">
                          <span>Use Credits in Store</span>
                      </Button>
                   </TransitionLink>
                   <p className="text-[10px] font-bold text-slate-400 text-center uppercase tracking-wide px-2 leading-relaxed">
                     Credits can be used to purchase premium templates and marketing addons.
                   </p>
                </div>
             </div>

             {/* Affiliate / Earn Module */}
             <div className="flex-1 flex flex-col bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-200 rounded-3xl overflow-hidden shadow-lg shadow-orange-900/5 p-8 relative">
                <div className="flex items-center gap-3 mb-4 relative z-10">
                   <Award className="text-orange-500" size={24} />
                   <h2 className="text-xl font-black uppercase text-slate-900 tracking-tight">Earn Credits</h2>
                </div>

                <div className="space-y-6 relative z-10 flex-1 flex flex-col">
                   <p className="text-sm font-medium text-slate-600 leading-relaxed">
                     Invite other business owners to the network. When they deploy their first website, you both earn <strong className="text-orange-600">500 CR</strong>.
                   </p>
                   
                   <div className="bg-white border border-orange-200 p-4 rounded-2xl shadow-sm mt-auto">
                     <p className="text-[10px] font-bold text-orange-800 uppercase tracking-widest mb-2">Your Referral Link</p>
                     <div className="flex gap-2">
                       <Input value={getAffiliateLink()} readOnly className="flex-1 bg-slate-50 border-slate-200 text-slate-600 font-medium text-xs h-12 rounded-xl focus:border-orange-300 transition-colors" />
                       <Button onClick={() => { play("click"); navigator.clipboard.writeText(getAffiliateLink()); toast.success("Link Copied!"); }} className="h-12 w-12 bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-sm shrink-0 p-0">
                           <Copy size={16} />
                       </Button>
                     </div>
                   </div>
                </div>
             </div>

          </div>

        </div>
      </div>

      {/* SECURE TRANSFER MODAL */}
      {transferTarget && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in duration-300">
            <div className="w-full max-w-md bg-white border border-slate-200 p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <h2 className="text-2xl font-black text-slate-900 text-center mb-2 tracking-tight uppercase">Send Credits</h2>
                <p className="text-sm font-medium text-slate-500 text-center mb-8">Transfer CR to another community member.</p>
                
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 text-center shadow-sm relative z-10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Recipient Business</span>
                    <div className="text-lg font-black text-indigo-700 uppercase tracking-wider truncate">{transferTarget.deployment?.brandData?.name || transferTarget.username}</div>
                </div>

                <div className="space-y-8 relative z-10">
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Amount to Send</label>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Available: {credits} CR</span>
                    </div>
                    <Input 
                        type="number" 
                        value={transferAmount} 
                        onChange={(e) => setTransferAmount(e.target.value)} 
                        placeholder="0"
                        className="h-16 text-center text-3xl font-black bg-white border-slate-200 focus:border-indigo-400 text-slate-900 rounded-2xl placeholder:text-slate-300 shadow-sm transition-colors"
                    />
                  </div>
                  
                  <div className="flex gap-4">
                      <Button onClick={() => setTransferTarget(null)} variant="outline" className="h-14 flex-1 text-xs uppercase font-bold tracking-widest text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors border-slate-200">Cancel</Button>
                      <Button onClick={handleTransfer} className="h-14 flex-1 text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest rounded-xl shadow-md transition-all">Confirm Transfer</Button>
                  </div>
                </div>
            </div>
        </div>
      )}

      {/* FOOTER TICKER */}
      <div className="flex-none w-full bg-white border-t border-slate-200 py-3 overflow-hidden z-[100] relative shadow-sm">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                        COMMUNITY GUIDELINES APPLY
                    </span>
                    <ShieldCheck size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        NETWORK & COLLABORATE
                    </span>
                    <Users size={16} className="text-indigo-500" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                        GROW YOUR BUSINESS
                    </span>
                    <TrendingUp size={16} className="text-orange-500" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}