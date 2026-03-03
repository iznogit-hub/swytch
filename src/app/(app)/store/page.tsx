"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image"; 
import { 
  CreditCard, Package, Megaphone, ArrowLeft, 
  ShoppingCart, Smartphone, Box, Sparkles, Coins,
  Globe, Radio, Target, Layers, Gamepad2, Link as LinkIcon,
  Share2, CheckCircle2, TrendingUp, Activity, Zap
} from "lucide-react";
import { doc, updateDoc, increment, arrayUnion, addDoc, collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { TransitionLink } from "@/components/ui/transition-link";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { Badge } from "@/components/ui/badge";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/context/auth-context";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HackerText } from "@/components/ui/hacker-text";
import { Progress } from "@/components/ui/progress";

const MERCHANT = { vpa: "iznoatwork@okicici", name: "Loyalties_Network" };

const CREDIT_PACKS = [
  { id: "pack_starter", name: "Starter Pack", amount: 30, price: 2999, tag: "ENTRY" },
  { id: "pack_growth", name: "Growth Wallet", amount: 100, price: 7999, tag: "POPULAR", limited: true },
  { id: "pack_sovereign", name: "Sovereign Cache", amount: 250, price: 14999, tag: "WHALE" },
];

const WEB_UPGRADES = [
  { id: "upg_ecommerce", name: "E-Commerce Engine", desc: "Full Store + Stripe Integration", icon: ShoppingCart, cost: 20 },
  { id: "upg_web3", name: "Web3 Protocol", desc: "Wallet Logins + Smart Contracts", icon: LinkIcon, cost: 45 },
  { id: "upg_unity", name: "Unity WebGL", desc: "Immersive 3D Graphics Integration", icon: Gamepad2, cost: 60 },
  { id: "upg_portal", name: "Member Portal", desc: "Paywalls & User Authentication", icon: Layers, cost: 25 },
];

// === UPGRADED: DETAILED MARKETING PROTOCOLS ===
const MARKETING_PROTOCOL = [
  { 
    id: "mkt_pr_std", 
    name: "Standard PR Wire", 
    desc: "Establish base authority across the digital landscape.", 
    icon: Share2, 
    cost: 15,
    deliverables: ["Press release written by our copywriters", "Syndicated to 50+ mid-tier news sites", "Guaranteed Google News indexing", "Provides strong foundational SEO backlinks"],
    stats: { velocity: 40, authority: 50, longevity: 90 }
  },
  { 
    id: "mkt_surge", 
    name: "Influencer Micro-Surge", 
    desc: "A concentrated burst of targeted social traffic.", 
    icon: Target, 
    cost: 25,
    deliverables: ["Identified 3-5 niche-specific creators", "Coordinated shoutouts on IG / X", "Direct link-in-bio routing to your platform", "Est. 10k-25k authentic impressions"],
    stats: { velocity: 95, authority: 40, longevity: 20 }
  },
  { 
    id: "mkt_pr_prem", 
    name: "Premium Global PR", 
    desc: "Top-tier financial and tech publication dominance.", 
    icon: Radio, 
    cost: 35,
    deliverables: ["Feature on Yahoo Finance & Bloomberg terminals", "Distribution via AccessWire UK / US networks", "Massive trust signal for investors/clients", "Permanent high-DA SEO injection"],
    stats: { velocity: 60, authority: 100, longevity: 100 }
  },
  { 
    id: "mkt_ads", 
    name: "Performance Ad Engine", 
    desc: "1 Month of managed, high-conversion ad buying.", 
    icon: Megaphone, 
    cost: 40,
    deliverables: ["Custom ad creatives (Video & Static)", "Meta (FB/IG) or Google Search deployment", "A/B testing of target demographics", "Pixel integration & conversion tracking"],
    stats: { velocity: 85, authority: 30, longevity: 60 }
  },
];

const BUNDLES = [
  { id: "bundle_launch", name: "The Launch Protocol", items: ["Free Website", "E-Commerce Upgrade", "Standard PR"], original: 12999, price: 8999, tag: "SAVE 31%" },
  { id: "bundle_dominate", name: "Market Domination", items: ["Free Website", "Premium PR", "Influencer Surge", "Performance Ads"], original: 24999, price: 14999, tag: "HOT" },
];

export default function StorePage() {
  const { play } = useSfx();
  const { user, userData, loading } = useAuth();
  
  const [activeTab, setActiveTab] = useState<"LOAD" | "UPGRADES" | "MARKETING" | "BUNDLES">("LOAD");
  const [processing, setProcessing] = useState<string | null>(null);
  const [showQR, setShowQR] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<any>(null);
  const [activeUpgrades, setActiveUpgrades] = useState<any[]>([]);

  const credits = userData?.wallet?.credits ?? 0;

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(db, "users", user.uid), (doc) => {
      setActiveUpgrades(doc.data()?.activeUpgrades || []);
    });
    return unsub;
  }, [user]);

  const handlePurchase = async (item: any, type: "fiat" | "credits") => {
    if (!user) return;

    if (type === "fiat") {
      play("click");
      const txnRef = `${user.uid.substring(0,6)}_${Date.now()}`;
      const note = `LOYALTIES: ${item.name}`;
      const upiUrl = `upi://pay?pa=${MERCHANT.vpa}&pn=${MERCHANT.name}&am=${item.price}&cu=INR&tn=${note}`;
      
      setCurrentOrder({ ...item, upiUrl, txnRef });
      setShowQR(true);

      try {
        await addDoc(collection(db, "payment_attempts"), {
          uid: user.uid,
          username: userData?.username,
          brandName: userData?.brandName,
          item: item.name,
          amount: item.price,
          status: "QR_Shown",
          txnRef,
          timestamp: new Date().toISOString()
        });
      } catch(e) {}
      return;
    }

    if (type === "credits") {
      if (credits < item.cost) {
        play("error");
        toast.error(`INSUFFICIENT CREDITS // PLEASE LOAD WALLET`);
        return;
      }

      if (!confirm(`DEPLOY ${item.cost} CREDITS FOR ${item.name.toUpperCase()}?`)) return;

      setProcessing(item.id);
      play("kaching");
      try {
        await updateDoc(doc(db, "users", user.uid), {
          "wallet.credits": increment(-item.cost),
          activeUpgrades: arrayUnion({
            upgradeId: item.id,
            name: item.name,
            status: "pending_execution",
            purchasedAt: new Date().toISOString()
          })
        });
        toast.success(`UPGRADE SECURED: ${item.name.toUpperCase()}`);
        play("success");
      } catch (e) {
        toast.error("SYNC ERROR");
      } finally {
        setProcessing(null);
      }
    }
  };

  if (loading) return null;

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-900 selection:text-white">
      
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/images/store-bg.jpg" alt="Hub Background" fill priority className="object-cover opacity-10 grayscale contrast-150" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-600/10 blur-[150px] rounded-full animate-pulse" />
      </div>

      <SoundPrompter />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-cyan-900/60 bg-black/90 backdrop-blur-2xl">
        <div className="px-8 py-6 flex items-center justify-between">
          <TransitionLink href="/dashboard" className="flex items-center gap-6 group">
            <div className="w-16 h-16 border border-cyan-600/40 bg-black/60 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 transition-all rounded-xl">
              <ArrowLeft size={32} className="text-neutral-500 group-hover:text-cyan-400" />
            </div>
            <div>
              <HackerText text="UPGRADE_HUB" className="text-4xl font-black text-white" />
              <span className="block text-xs font-mono text-cyan-500 uppercase tracking-widest mt-1">Loyalties_Infrastructure</span>
            </div>
          </TransitionLink>

          <div className="flex items-center gap-12">
            <div className="text-right">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Wallet Balance</span>
              <div className="flex items-center gap-4 mt-1">
                <Coins size={32} className="text-cyan-500 animate-pulse" />
                <span className="text-5xl font-black text-cyan-400 tabular-nums">{credits.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex overflow-x-auto no-scrollbar border-t border-white/5">
          <button onClick={() => setActiveTab("LOAD")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "LOAD" ? "bg-cyan-950/40 text-cyan-400 border-b-2 border-cyan-400" : "text-neutral-500 hover:text-neutral-300")}>
            <CreditCard size={18} className="inline mr-3 mb-1" /> Load Wallet
          </button>
          <button onClick={() => setActiveTab("UPGRADES")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "UPGRADES" ? "bg-blue-950/40 text-blue-400 border-b-2 border-blue-400" : "text-neutral-500 hover:text-neutral-300")}>
            <Globe size={18} className="inline mr-3 mb-1" /> Web Upgrades
          </button>
          <button onClick={() => setActiveTab("MARKETING")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "MARKETING" ? "bg-purple-950/40 text-purple-400 border-b-2 border-purple-400" : "text-neutral-500 hover:text-neutral-300")}>
            <Megaphone size={18} className="inline mr-3 mb-1" /> Marketing
          </button>
          <button onClick={() => setActiveTab("BUNDLES")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "BUNDLES" ? "bg-white/10 text-white border-b-2 border-white" : "text-neutral-500 hover:text-neutral-300")}>
            <Package size={18} className="inline mr-3 mb-1" /> Bundles
          </button>
        </div>
      </header>

      {/* MAIN SHOP AREA */}
      <div className="relative z-40 flex-1 overflow-hidden p-8">
        <ScrollArea className="h-full pr-6">

          {/* LOAD WALLET TAB */}
          {activeTab === "LOAD" && (
            <div className="max-w-6xl mx-auto pb-20">
              <HackerText text="SECURE_CREDIT_EXCHANGE" className="text-3xl font-black text-cyan-400 mb-10 text-center" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CREDIT_PACKS.map((drop) => (
                  <div key={drop.id} className={cn("relative bg-neutral-950 border rounded-2xl overflow-hidden transition-all hover:scale-105", drop.limited ? "border-cyan-500 shadow-[0_0_30px_rgba(8,145,178,0.2)]" : "border-white/10")}>
                    {drop.limited && <Badge className="absolute top-4 right-4 bg-cyan-600 text-black text-xs px-3">POPULAR</Badge>}
                    <div className="p-8 text-center">
                      <Coins size={64} className="text-cyan-500 mx-auto mb-6" />
                      <Badge className="mb-4 bg-cyan-950 text-cyan-400 border border-cyan-800">{drop.tag}</Badge>
                      <h3 className="text-2xl font-black uppercase mb-4 text-white">{drop.name}</h3>
                      <div className="text-5xl font-black text-cyan-400 mb-2">{drop.amount.toLocaleString()}</div>
                      <p className="text-xs font-mono text-neutral-500 mb-8 tracking-widest uppercase">Credits Added Instantly</p>
                      <Button onClick={() => handlePurchase(drop, "fiat")} className="w-full py-6 text-lg font-black bg-cyan-600 hover:bg-cyan-500 text-black uppercase tracking-widest rounded-xl">
                        ₹{drop.price.toLocaleString()} • SECURE
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WEB UPGRADES TAB */}
          {activeTab === "UPGRADES" && (
            <div className="max-w-6xl mx-auto pb-20">
              <HackerText text="DEVELOPMENT_INFRASTRUCTURE" className="text-3xl font-black text-blue-400 mb-10 text-center" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {WEB_UPGRADES.map((item) => {
                  const owned = activeUpgrades.some(i => i.upgradeId === item.id);
                  return (
                    <div key={item.id} className={cn("relative bg-black border rounded-2xl p-8 flex items-center gap-8 transition-all", owned ? "border-green-500/50" : "border-white/10 hover:border-blue-500/50")}>
                      <div className="w-24 h-24 rounded-xl bg-blue-950/30 border border-blue-900/50 flex items-center justify-center shrink-0">
                          <item.icon size={40} className={owned ? "text-green-500" : "text-blue-500"} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-black uppercase text-white">{item.name}</h3>
                          {owned && <Badge className="bg-green-600 text-black">DEPLOYED</Badge>}
                        </div>
                        <p className="text-sm font-mono text-neutral-400 mb-6">{item.desc}</p>
                        
                        {!owned && (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Coins size={20} className="text-cyan-500" />
                              <span className="text-2xl font-black text-cyan-400">{item.cost}</span>
                            </div>
                            <Button onClick={() => handlePurchase(item, "credits")} disabled={processing === item.id || credits < item.cost} className="px-8 py-5 text-sm font-black bg-blue-600 hover:bg-blue-500 text-white uppercase tracking-widest rounded-lg">
                              {processing === item.id ? "SYNCING..." : "INTEGRATE"}
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* === UPGRADED MARKETING TAB === */}
          {activeTab === "MARKETING" && (
            <div className="max-w-6xl mx-auto pb-20">
              <div className="text-center mb-12">
                <HackerText text="DISTRIBUTION_CHANNELS" className="text-3xl font-black text-purple-400 mb-4" />
                <p className="text-neutral-400 font-mono text-sm uppercase tracking-widest max-w-2xl mx-auto">
                  A beautiful website without traffic is a dead asset. Deploy these marketing payloads to force the market to pay attention to your brand.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {MARKETING_PROTOCOL.map((item) => (
                    <div key={item.id} className="bg-neutral-950 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all flex flex-col">
                      
                      {/* Top Header */}
                      <div className="p-6 bg-black flex items-start gap-5 border-b border-white/5">
                        <div className="w-14 h-14 bg-purple-950/30 rounded-xl border border-purple-900/50 flex items-center justify-center shrink-0">
                            <item.icon size={28} className="text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-black uppercase text-white">{item.name}</h3>
                          <p className="text-xs font-mono text-neutral-400 mt-1">{item.desc}</p>
                        </div>
                      </div>

                      {/* Middle Body: Deliverables & Stats */}
                      <div className="p-6 flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Checklist */}
                        <div>
                          <h4 className="text-[10px] font-mono text-purple-400 uppercase tracking-widest mb-4">Execution Protocol:</h4>
                          <ul className="space-y-3">
                            {item.deliverables.map((task, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-xs font-mono text-neutral-300 leading-tight">{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Impact Stats */}
                        <div className="space-y-4 bg-black p-4 rounded-xl border border-white/5">
                          <div>
                            <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Traffic Velocity</span><span>{item.stats.velocity}%</span></div>
                            <Progress value={item.stats.velocity} className="h-1 bg-neutral-900 [&>div]:bg-orange-500" />
                          </div>
                          <div>
                            <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Domain Authority</span><span>{item.stats.authority}%</span></div>
                            <Progress value={item.stats.authority} className="h-1 bg-neutral-900 [&>div]:bg-purple-500" />
                          </div>
                          <div>
                            <div className="flex justify-between text-[9px] font-mono text-neutral-500 mb-1 uppercase"><span>Asset Longevity</span><span>{item.stats.longevity}%</span></div>
                            <Progress value={item.stats.longevity} className="h-1 bg-neutral-900 [&>div]:bg-cyan-500" />
                          </div>
                        </div>

                      </div>

                      {/* Bottom Footer: Purchase */}
                      <div className="p-6 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-3">
                          <Coins size={20} className="text-cyan-500" />
                          <span className="text-3xl font-black text-cyan-400 leading-none">{item.cost}</span>
                        </div>
                        <Button 
                          onClick={() => handlePurchase(item, "credits")} 
                          disabled={processing === item.id || credits < item.cost} 
                          className="px-8 py-6 text-sm font-black bg-purple-600 hover:bg-purple-500 text-white uppercase tracking-widest rounded-xl"
                        >
                          {processing === item.id ? "AUTHORIZING..." : "EXECUTE PAYLOAD"}
                        </Button>
                      </div>

                    </div>
                ))}
              </div>
            </div>
          )}

          {/* BUNDLES TAB */}
          {activeTab === "BUNDLES" && (
            <div className="max-w-5xl mx-auto pb-20">
              <HackerText text="FULL_DEPLOYMENT_PACKAGES" className="text-3xl font-black text-white mb-10 text-center" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {BUNDLES.map((bundle) => (
                  <div key={bundle.id} className="relative bg-black border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:border-white transition-all p-10">
                    <Badge className="absolute top-6 right-6 bg-red-600 text-white text-sm px-4 py-1">{bundle.tag}</Badge>
                    <Package size={64} className="text-white mb-8" />
                    <h3 className="text-3xl font-black uppercase mb-6 text-white">{bundle.name}</h3>
                    <ul className="space-y-4 mb-10">
                      {bundle.items.map((it, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm font-mono text-neutral-300 uppercase">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> {it}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-end gap-4 mb-8">
                      <span className="text-2xl font-mono text-neutral-500 line-through">₹{bundle.original.toLocaleString()}</span>
                      <span className="text-5xl font-black text-white">₹{bundle.price.toLocaleString()}</span>
                    </div>
                    <Button onClick={() => handlePurchase({ ...bundle, price: bundle.price }, "fiat")} className="w-full py-8 text-xl font-black bg-white hover:bg-neutral-200 text-black uppercase tracking-widest rounded-xl">
                      ACQUIRE BUNDLE
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </ScrollArea>
      </div>

      {/* QR MODAL (FIAT PAYMENTS) */}
      {showQR && currentOrder && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-8 bg-black/95 backdrop-blur-xl">
          <div className="relative bg-neutral-950 border border-cyan-500/50 rounded-3xl p-12 max-w-lg w-full shadow-[0_0_50px_rgba(8,145,178,0.2)]">
            <button onClick={() => setShowQR(false)} className="absolute top-6 right-6 text-neutral-500 hover:text-white text-2xl">✕</button>
            <HackerText text="SECURE PAYMENT GATEWAY" className="text-2xl font-black text-cyan-400 mb-8 text-center" />
            
            <div className="bg-white p-4 rounded-xl mb-8 flex justify-center">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentOrder.upiUrl)}`} alt="QR Code" className="w-48 h-48" />
            </div>
            
            <div className="text-center space-y-2 mb-8">
              <div className="text-4xl font-black text-white">₹{currentOrder.price.toLocaleString()}</div>
              <p className="text-sm font-mono uppercase text-cyan-500">{currentOrder.name}</p>
              <p className="text-[10px] text-neutral-500 font-mono">Txn Ref: {currentOrder.txnRef}</p>
            </div>
            
            <Button onClick={() => window.location.href = currentOrder.upiUrl} className="w-full py-8 text-lg font-black bg-cyan-600 hover:bg-cyan-500 text-black shadow-lg shadow-cyan-600/20 rounded-xl">
              PAY VIA UPI APP <Smartphone size={20} className="ml-3" />
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}