"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  collection, doc, updateDoc, query, increment, onSnapshot, orderBy, addDoc 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ArrowLeft, Globe, Banknote, CheckCircle2, Send, ShieldAlert, Zap, Users, Megaphone, ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { HackerText } from "@/components/ui/hacker-text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Background } from "@/components/ui/background";
import { TransitionLink } from "@/components/ui/transition-link";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function OverseerPage() {
  const { userData, loading: authLoading } = useAuth(); 
  const router = useRouter();
  const { play } = useSfx();
  
  const [activeTab, setActiveTab] = useState<"WEBSITES" | "CAMPAIGNS" | "PAYMENTS" | "CLIENTS">("PAYMENTS");
  
  const [clients, setClients] = useState<any[]>([]);
  const [deployments, setDeployments] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [vercelLinks, setVercelLinks] = useState<Record<string, string>>({});
  
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // GOD MODE CHECK
  const isOverseer = userData?.email === "iznoatwork@gmail.com"; 

  useEffect(() => {
    if (!authLoading) {
      if (!userData) router.push("/auth/login");
      else if (!isOverseer) {
        play("error");
        toast.error("CLEARANCE DENIED // UNAUTHORIZED");
        router.push("/dashboard");
      }
    }
  }, [isOverseer, authLoading, router, userData, play]);

  // --- DATA SYNC (Real-time Listeners) ---
  useEffect(() => {
    if (!isOverseer) return;

    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubDeployments = onSnapshot(query(collection(db, "active_deployments"), orderBy("timestamp", "desc")), (snap) => {
        setDeployments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubPayments = onSnapshot(query(collection(db, "payment_attempts"), orderBy("timestamp", "desc")), (snap) => {
        setPayments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    setLoading(false);
    return () => { unsubClients(); unsubDeployments(); unsubPayments(); };
  }, [isOverseer]);

  // --- ACTIONS: PAYMENTS (UPDATED ECONOMY: 1 CR = ₹100) ---
  const handleVerifyPayment = async (payment: any) => {
      if (!confirm(`Verify ₹${payment.amount} and inject credits?`)) return;
      play("kaching");
      setProcessing(payment.id);
      
      try {
          const creditsToAdd = Math.floor(payment.amount / 100); 
          
          await updateDoc(doc(db, "users", payment.uid), { "wallet.credits": increment(creditsToAdd) });
          await updateDoc(doc(db, "payment_attempts", payment.id), { status: "verified" });
          
          toast.success(`VERIFIED // ${creditsToAdd} CR INJECTED`);
      } catch (e) { toast.error("VERIFICATION FAILED"); } 
      finally { setProcessing(null); }
  };

  // --- ACTIONS: WEBSITES (NOW WITH VERCEL URL HANDOVER) ---
  const handleMarkWebsiteLive = async (clientId: string) => {
      const link = vercelLinks[clientId];
      if (!link || !link.includes("vercel.app")) {
        return toast.error("PLEASE ENTER A VALID VERCEL URL");
      }

      play("success");
      setProcessing(clientId);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": link
          });
          toast.success("WEBSITE DEPLOYED // URL PUSHED TO CLIENT");
      } catch (e) { toast.error("DEPLOYMENT UPDATE FAILED"); }
      finally { setProcessing(null); }
  };

  // --- ACTIONS: CAMPAIGNS ---
  const handleMarkCampaignComplete = async (campaign: any) => {
      play("success");
      setProcessing(campaign.id);
      try {
          await updateDoc(doc(db, "active_deployments", campaign.id), { status: "completed" });
          await addDoc(collection(db, "public_ledger"), {
              action: "CAMPAIGN DEPLOYED",
              client: campaign.brandName,
              details: `Executed ${campaign.campaignName}`,
              time: new Date().toLocaleTimeString(),
              status: "VERIFIED"
          });
          toast.success("CAMPAIGN COMPLETED");
      } catch (e) { toast.error("UPDATE FAILED"); }
      finally { setProcessing(null); }
  };

  if (authLoading || (!isOverseer && !loading)) return null;

  const pendingWebsites = clients.filter(c => c.websiteStatus === "pending_deployment");
  const unverifiedPayments = payments.filter(p => p.status === "QR_Shown");

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col">
      <Background /> 
      <SoundPrompter />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-cyan-900/50 bg-black/95 backdrop-blur-2xl">
        <div className="px-6 py-6 flex items-center justify-between">
          <TransitionLink href="/dashboard" className="group flex items-center gap-4">
            <div className="w-12 h-12 border border-cyan-600/40 bg-black/70 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 transition-all rounded-lg">
              <ArrowLeft size={24} className="text-cyan-500 group-hover:text-cyan-300" />
            </div>
            <HackerText text="OVERSEER_TERMINAL" className="text-2xl font-black text-cyan-400" />
          </TransitionLink>

          <div className="flex items-center gap-6">
              <div className="bg-red-950/40 border border-red-500/30 px-4 py-2 rounded-lg flex items-center gap-2">
                  <Banknote size={16} className="text-red-400" />
                  <span className="text-xs font-mono text-red-400 uppercase font-bold">{unverifiedPayments.length} PENDING</span>
              </div>
              <div className="bg-yellow-950/40 border border-yellow-500/30 px-4 py-2 rounded-lg flex items-center gap-2">
                  <Globe size={16} className="text-yellow-400" />
                  <span className="text-xs font-mono text-yellow-400 uppercase font-bold">{pendingWebsites.length} SITES QUEUED</span>
              </div>
          </div>
        </div>

        <div className="flex border-t border-white/5">
          {["PAYMENTS", "WEBSITES", "CAMPAIGNS", "CLIENTS"].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab as any)} 
              className={cn("flex-1 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2", 
              activeTab === tab ? "bg-cyan-950/30 text-cyan-400 border-cyan-500" : "text-neutral-500 border-transparent hover:text-white")}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="relative z-40 flex-1 p-8 overflow-hidden">
        <ScrollArea className="h-full pr-4">
            
            {/* 1. PAYMENTS */}
            {activeTab === "PAYMENTS" && (
                <div className="max-w-5xl mx-auto space-y-4">
                    {unverifiedPayments.map(p => (
                        <div key={p.id} className="bg-neutral-900 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold uppercase text-white">{p.brandName || p.username}</h3>
                                <p className="text-xs font-mono text-cyan-500">₹{p.amount.toLocaleString()} for {p.item}</p>
                            </div>
                            <Button onClick={() => handleVerifyPayment(p)} disabled={processing === p.id} className="h-12 px-6 bg-green-600 hover:bg-green-500 text-black font-black uppercase text-xs">
                                Verify & Inject Credits
                            </Button>
                        </div>
                    ))}
                </div>
            )}

            {/* 2. WEBSITES (NOW WITH HANDOVER) */}
            {activeTab === "WEBSITES" && (
                <div className="max-w-5xl mx-auto space-y-6">
                    {pendingWebsites.map(client => (
                        <div key={client.id} className="bg-neutral-900 border border-white/10 p-6 rounded-2xl space-y-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-bold uppercase text-white">{client.brandName}</h3>
                                    <p className="text-xs font-mono text-neutral-500 mt-1">Foundation: {client.preferredFoundation?.toUpperCase() || "TECH"}</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Input 
                                    placeholder="Paste Vercel URL: https://client-site.vercel.app" 
                                    className="flex-1 bg-black border-white/10 text-xs font-mono h-12"
                                    value={vercelLinks[client.id] || ""}
                                    onChange={(e) => setVercelLinks({...vercelLinks, [client.id]: e.target.value})}
                                />
                                <Button onClick={() => handleMarkWebsiteLive(client.id)} disabled={processing === client.id} className="h-12 px-8 bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase text-xs whitespace-nowrap">
                                    Mark Site Live
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* 3. CAMPAIGNS */}
            {activeTab === "CAMPAIGNS" && (
                <div className="max-w-5xl mx-auto space-y-4">
                    {deployments.map(camp => (
                        <div key={camp.id} className="bg-neutral-900 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-white uppercase">{camp.brandName}</h3>
                                <p className="text-xs font-mono text-cyan-400">{camp.campaignName}</p>
                            </div>
                            <Button onClick={() => handleMarkCampaignComplete(camp)} disabled={processing === camp.id} className="h-12 px-6 bg-purple-600 text-white font-bold uppercase text-xs">
                                Mark Complete
                            </Button>
                        </div>
                    ))}
                </div>
            )}

            {/* 4. CLIENTS */}
            {activeTab === "CLIENTS" && (
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clients.map(c => (
                        <div key={c.id} className="bg-neutral-900 border border-white/10 p-6 rounded-2xl">
                            <h3 className="text-lg font-black text-white truncate">{c.brandName || c.username}</h3>
                            <p className="text-[10px] font-mono text-neutral-500 truncate mb-4">{c.email}</p>
                            <div className="bg-black p-3 rounded-xl border border-white/5">
                                <span className="block text-[8px] text-neutral-500 uppercase mb-1">Wallet</span>
                                <span className="font-bold text-yellow-400 text-sm">{c.wallet?.credits || 0} Credits</span>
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