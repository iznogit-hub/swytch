"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image"; 
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { doc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Terminal, Crown, Pencil, ArrowLeft, 
  LogOut, Instagram, CheckCircle2, ShieldCheck, 
  UserCog, Lock, Check, Activity, Coins, Globe,
  Fingerprint, ScanFace, Database, Flame, Skull, Zap
} from "lucide-react";
import { toast } from "sonner";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Background } from "@/components/ui/background";
import { TransitionLink } from "@/components/ui/transition-link";
import { SoundPrompter } from "@/components/ui/sound-prompter";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- DIGITAL IDENTITY ARCHIVE ---
const AVATAR_DB = [
  // TIER 1: BASE (Free)
  { id: "base_m1", src: "/avatars/1.jpg", name: "Founder (M)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_m2", src: "/avatars/2.jpg", name: "Builder (M)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_f1", src: "/avatars/3.jpg", name: "Founder (F)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_f2", src: "/avatars/4.jpg", name: "Builder (F)", type: "standard", cost: 0, rarity: "common" },
  
  // TIER 2: PREMIUM (Costs Credits)
  { id: "exec_1", src: "/avatars/cyber_1.jpg", name: "The Architect", type: "premium", cost: 3, rarity: "rare" },
  { id: "exec_2", src: "/avatars/cyber_2.jpg", name: "The Visionary", type: "premium", cost: 5, rarity: "rare" },
  { id: "shadow_1", src: "/avatars/assassin_1.jpg", name: "Market Disruptor", type: "premium", cost: 8, rarity: "epic" },
  { id: "stealth_1", src: "/avatars/shadow_1.jpg", name: "Silent Capital", type: "premium", cost: 10, rarity: "epic" },

  // TIER 3: LEGENDARY (Status Flex for Whales)
  { id: "gold_1", src: "/avatars/gold_1.jpg", name: "The Syndicate", type: "elite", cost: 25, rarity: "legendary" },
  { id: "boss_1", src: "/avatars/boss_1.jpg", name: "Sector Sovereign", type: "elite", cost: 50, rarity: "legendary" },
  { id: "glitch_1", src: "/avatars/glitch_1.jpg", name: "Network God", type: "elite", cost: 100, rarity: "mythic" },
];

const getRarityStyle = (rarity: string) => {
  switch (rarity) {
    case "mythic": return { border: "border-purple-500", glow: "shadow-[0_0_40px_rgba(168,85,247,0.5)]", tag: "bg-purple-600 text-white", text: "text-purple-400" };
    case "legendary": return { border: "border-yellow-500", glow: "shadow-[0_0_40px_rgba(234,179,8,0.5)]", tag: "bg-yellow-500 text-black", text: "text-yellow-400" };
    case "epic": return { border: "border-blue-500", glow: "shadow-[0_0_30px_rgba(59,130,246,0.5)]", tag: "bg-blue-600 text-white", text: "text-blue-400" };
    case "rare": return { border: "border-cyan-500", glow: "shadow-[0_0_30px_rgba(6,182,212,0.5)]", tag: "bg-cyan-600 text-black", text: "text-cyan-400" };
    default: return { border: "border-white/10", glow: "shadow-none", tag: "bg-neutral-800 text-neutral-400", text: "text-neutral-400" };
  }
};

export default function DossierPage() {
  const { userData, user } = useAuth();
  const { play } = useSfx();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<"ARCHIVE" | "INFRASTRUCTURE">("ARCHIVE");
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [glitch, setGlitch] = useState(false);
  
  const [igHandle, setIgHandle] = useState((userData as any)?.instagramHandle || "");
  const [isBinding, setIsBinding] = useState(false);
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [selectedSkin, setSelectedSkin] = useState<any>(null);

  const tier = userData?.membership?.tier || "Founder";
  const credits = userData?.wallet?.credits || 0;
  const username = userData?.username || "FOUNDER";
  
  const brandName = userData?.deployment?.brandData?.name || "UNASSIGNED EMPIRE";
  const currentAvatar = userData?.avatar || "/avatars/1.jpg";
  const inventory = (userData as any)?.inventory || [];
  const ownedCount = inventory.length;
  const totalSkins = AVATAR_DB.length;

  useEffect(() => {
    // Random Glitch Effect to match the Warlord aesthetic
    const glitchInterval = setInterval(() => {
        if (Math.random() < 0.05) {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 150);
        }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  const handlePurchaseOrEquip = async (skin: any) => {
      if (!user) return;
      const isOwned = skin.type === "standard" || inventory.some((item: any) => item.itemId === skin.id);

      if (isOwned) {
          play("click");
          try {
              await updateDoc(doc(db, "users", user.uid), { avatar: skin.src });
              toast.success(`IDENTITY EQUIPPED // ${skin.name.toUpperCase()} ACTIVE`);
              setSelectedSkin(skin);
          } catch (e) {
              toast.error("EQUIP FAILED // SYSTEM ERROR");
          }
          return;
      }

      if (credits < skin.cost) {
          play("error");
          toast.error(`INSUFFICIENT CREDITS // LOAD WALLET IN ARMORY`);
          return;
      }

      if (!confirm(`AUTHORIZE TRANSFER // UNLOCK ${skin.name.toUpperCase()} FOR ${skin.cost} CREDITS?`)) return;

      setBuyingId(skin.id);
      play("kaching");

      try {
          await updateDoc(doc(db, "users", user.uid), {
              "wallet.credits": increment(-skin.cost),
              inventory: arrayUnion({ itemId: skin.id, name: skin.name, purchasedAt: new Date().toISOString() }),
              avatar: skin.src
          });
          toast.success(`ACQUISITION COMPLETE // ${skin.name.toUpperCase()} UNLOCKED`);
          setSelectedSkin(skin);
      } catch (e) {
          toast.error("TRANSACTION ABORTED");
      } finally {
          setBuyingId(null);
      }
  };

  const handleLogout = async () => {
      play("off");
      await signOut(auth);
      router.push("/");
  };

  const handleBindInstagram = async () => {
      if (!igHandle.startsWith("@")) return toast.error("INVALID FORMAT // MUST START WITH @");
      if (!user) return;
      setIsBinding(true);
      play("click");
      try {
          await updateDoc(doc(db, "users", user.uid), { instagramHandle: igHandle });
          toast.success("DIGITAL FOOTPRINT LINKED");
          play("success");
      } catch (e) { toast.error("BINDING FAILED"); } 
      finally { setIsBinding(false); }
  };

  const handleNameUpdate = async () => {
     if (!newUsername.trim() || !user) return;
     play("click");
     try {
        await updateDoc(doc(db, "users", user.uid), { username: newUsername.trim().toUpperCase() });
        toast.success("ALIAS UPDATED");
        setShowNameEdit(false);
     } catch (e) { toast.error("UPDATE FAILED"); }
  };

  if (!userData) return null;

  return (
    <main className={cn(
        "relative min-h-screen bg-black text-white font-sans overflow-x-hidden flex flex-col selection:bg-cyan-500 selection:text-black pb-16",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌐 GLOBAL OVERLAYS (Cyberpunk/Noise Vibe) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <Image src="/images/profile-bg.jpg" alt="Dossier" fill priority className="object-cover opacity-10 grayscale contrast-150 mix-blend-screen" />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/90" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>
      <SoundPrompter />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-cyan-500/30 bg-black/60 backdrop-blur-2xl">
        <div className="px-6 md:px-10 py-5 flex items-center justify-between">
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-10 h-10 border border-white/10 bg-black/50 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all rounded-lg">
              <ArrowLeft size={18} className="text-neutral-500 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div>
              <HackerText text="OPERATIVE_DOSSIER" className="text-xl font-black italic tracking-widest text-white uppercase font-orbitron drop-shadow-md" />
              <div className="text-[9px] font-mono text-cyan-500 uppercase tracking-[0.3em] mt-0.5">Classified Identity Archive</div>
            </div>
          </TransitionLink>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-3 bg-cyan-950/30 border border-cyan-500/30 px-5 py-2.5 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <Coins size={16} className="text-cyan-400 animate-pulse" />
              <div>
                <div className="text-[9px] font-mono text-cyan-500 uppercase tracking-widest">Network Capital</div>
                <div className="text-lg font-black italic text-cyan-400 tabular-nums leading-none drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">{credits.toLocaleString()} CR</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-black/50 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-xl hover:border-white/30 transition-colors">
              <ScanFace size={16} className="text-neutral-400" />
              <div>
                <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Identities</div>
                <div className="text-lg font-black italic text-white leading-none">{ownedCount}<span className="text-sm text-neutral-600">/{totalSkins}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-cyan-500/20">
          <button onClick={() => setActiveTab("ARCHIVE")} className={cn("flex-1 py-4 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2", activeTab === "ARCHIVE" ? "bg-cyan-950/40 text-cyan-400 border-b-2 border-cyan-400 shadow-[inset_0_-10px_20px_rgba(6,182,212,0.1)]" : "text-neutral-500 hover:text-white hover:bg-white/5")}>
            <UserCog size={16} /> Identity Vault
          </button>
          <button onClick={() => setActiveTab("INFRASTRUCTURE")} className={cn("flex-1 py-4 text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2", activeTab === "INFRASTRUCTURE" ? "bg-blue-950/40 text-blue-400 border-b-2 border-blue-400 shadow-[inset_0_-10px_20px_rgba(59,130,246,0.1)]" : "text-neutral-500 hover:text-white hover:bg-white/5")}>
            <Globe size={16} /> Security & Uplinks
          </button>
        </div>
      </header>

      {/* MAIN GRID */}
      <div className="relative z-40 flex-1 flex flex-col lg:flex-row gap-8 p-6 md:p-10 overflow-hidden max-w-[1600px] mx-auto w-full">

        {/* LEFT: THE ID CARD (Sticky Dossier) */}
        <aside className="w-full lg:w-[400px] shrink-0">
          <div className="bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.15)] relative">
            
            {/* Holographic Header */}
            <div className="h-24 bg-gradient-to-r from-cyan-950/50 to-blue-950/50 border-b border-cyan-500/30 relative overflow-hidden flex items-start justify-between p-6">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
               <div className="relative z-10 flex flex-col">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-1 flex items-center gap-1.5"><ShieldCheck size={12}/> ID_CARD_ACTIVE</span>
                  <span className="text-white font-black italic tracking-widest text-sm drop-shadow-md">LOYALTIES NETWORK</span>
               </div>
               {/* Fake Barcode */}
               <div className="relative z-10 flex gap-0.5 opacity-50">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="bg-cyan-400 h-8 shadow-[0_0_5px_rgba(34,211,238,0.5)]" style={{ width: Math.random() * 4 + 1 + 'px' }} />
                  ))}
               </div>
            </div>

            <div className="p-8 flex flex-col items-center text-center relative -mt-12 z-20">
              {/* Avatar Hexagon / Container */}
              <div className="relative w-36 h-36 mb-6 group">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
                <div className="relative w-full h-full rounded-2xl border-2 border-cyan-500/50 bg-black overflow-hidden shadow-2xl p-1.5">
                  <div className="relative w-full h-full rounded-xl overflow-hidden">
                    <Image src={currentAvatar} alt="Current Loadout" fill className="object-cover mix-blend-screen grayscale-[0.2]" />
                  </div>
                </div>
                {/* Rarity Ring */}
                {selectedSkin && selectedSkin.rarity && (
                  <div className={cn("absolute -inset-3 border border-dashed rounded-3xl opacity-60 animate-[spin_10s_linear_infinite]", getRarityStyle(selectedSkin.rarity).border)} />
                )}
              </div>

              {/* Clearance Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/80 backdrop-blur-md border border-cyan-500/30 rounded-full mb-4 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                <Crown size={12} className={tier === "sovereign" ? "text-yellow-400 drop-shadow-[0_0_5px_rgba(234,179,8,0.8)]" : "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"} />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-100/80">{tier} Clearance</span>
              </div>

              {/* Identity Info */}
              <HackerText text={username} className="text-4xl font-black italic uppercase tracking-wider mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 drop-shadow-lg" />
              <p className="text-[10px] font-mono text-cyan-400 tracking-[0.3em] uppercase mb-8 flex items-center justify-center gap-2 bg-cyan-950/30 px-3 py-1 rounded border border-cyan-500/20">
                <Database size={10} /> {brandName}
              </p>

              <Button 
                onClick={() => { setNewUsername(username); setShowNameEdit(true); play("click"); }}
                className="w-full h-14 bg-black/50 backdrop-blur-md border border-cyan-500/30 hover:bg-cyan-900/40 hover:border-cyan-400 text-cyan-400 hover:text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.1)] group"
              >
                <Pencil size={14} className="mr-2 text-cyan-500 group-hover:text-white transition-colors" /> Rewrite Alias
              </Button>
            </div>

            {/* Tactical Stats Footer */}
            <div className="grid grid-cols-2 divide-x divide-cyan-500/20 border-t border-cyan-500/30 bg-black/80 backdrop-blur-xl">
              <div className="p-5 text-center">
                <span className="block text-[9px] font-mono text-cyan-500/70 uppercase tracking-widest mb-1.5">Architecture</span>
                <span className="text-sm font-black text-emerald-400 flex items-center justify-center gap-1.5 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"/> ACTIVE
                </span>
              </div>
              <div className="p-5 text-center">
                <span className="block text-[9px] font-mono text-cyan-500/70 uppercase tracking-widest mb-1.5">Payloads</span>
                <span className="text-sm font-black text-white italic drop-shadow-md">{userData?.deployment?.selectedAddons?.length || 0} MODS</span>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT: IDENTITY VAULT / SETTINGS */}
        <section className="flex-1 bg-black/60 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.1)]">
          {activeTab === "ARCHIVE" && (
            <>
              <div className="p-8 border-b border-cyan-500/20 flex items-center justify-between bg-black/40">
                <div>
                   <HackerText text="Black Market Archive" className="text-3xl font-black italic uppercase text-white font-orbitron drop-shadow-md" />
                   <p className="text-[10px] font-mono text-cyan-400/80 mt-2 uppercase tracking-widest">Acquire High-Value Network Indicators</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-cyan-400 text-[10px] font-mono uppercase tracking-widest bg-cyan-950/30 px-3 py-1.5 rounded border border-cyan-500/30">
                  <Fingerprint size={14} /> Encrypted Connection
                </div>
              </div>

              <ScrollArea className="flex-1 p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
                  {AVATAR_DB.map((skin) => {
                      const isOwned = skin.type === "standard" || inventory.some((item: any) => item.itemId === skin.id);
                      const isEquipped = currentAvatar === skin.src;
                      const isAffordable = credits >= skin.cost;
                      const isBuying = buyingId === skin.id;
                      const rarityStyle = getRarityStyle(skin.rarity || "common");

                      return (
                          <div 
                              key={skin.id} 
                              onClick={() => handlePurchaseOrEquip(skin)}
                              className={cn(
                                  "group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 bg-black/80 backdrop-blur-xl border-2",
                                  isEquipped ? "border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.3)]" : rarityStyle.border,
                                  rarityStyle.glow && `hover:${rarityStyle.glow}`,
                                  !isOwned && "hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                              )}
                          >
                              {/* Background Glow for High Tiers */}
                              {!isOwned && skin.rarity && (skin.rarity === "mythic" || skin.rarity === "legendary") && (
                                <div className={cn("absolute inset-0 opacity-20 animate-pulse", rarityStyle.tag)} />
                              )}

                              {/* Image */}
                              <div className="absolute inset-2 rounded-xl overflow-hidden bg-black">
                                <Image 
                                    src={skin.src} 
                                    alt={skin.name} 
                                    fill 
                                    className={cn("object-cover mix-blend-screen transition-all duration-700", !isOwned && "grayscale opacity-50 blur-[2px]", "group-hover:grayscale-0 group-hover:opacity-100 group-hover:blur-none group-hover:scale-110")} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                              </div>

                              {/* Rarity Tag */}
                              {skin.rarity && skin.rarity !== "common" && (
                                <div className={cn("absolute top-4 left-4 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded shadow-lg", rarityStyle.tag)}>
                                  {skin.rarity}
                                </div>
                              )}

                              {/* Equipped Badge */}
                              {isEquipped && (
                                <div className="absolute top-4 right-4 bg-emerald-500 text-black px-3 py-1.5 rounded text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.6)]">
                                  <Check size={12} /> Active
                                </div>
                              )}

                              {/* Bottom Info Panel */}
                              <div className="absolute bottom-2 left-2 right-2 p-4 text-center bg-black/90 backdrop-blur-xl rounded-xl border border-white/10 transform translate-y-1 group-hover:translate-y-0 transition-transform shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
                                <h3 className="text-sm font-black italic uppercase mb-2 tracking-wider text-white truncate">{skin.name}</h3>
                                
                                {isBuying ? (
                                  <div className="text-cyan-400 font-black animate-pulse text-[10px] tracking-widest uppercase">Decrypting...</div>
                                ) : isOwned ? (
                                  <div className={cn("font-bold text-[10px] uppercase tracking-widest transition-colors", isEquipped ? "text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]" : "text-cyan-500/70 group-hover:text-cyan-300")}>
                                    {isEquipped ? "Deployed Node" : "Click to Initialize"}
                                  </div>
                                ) : (
                                  <div className={cn("text-xs font-black italic flex items-center justify-center gap-1.5", isAffordable ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" : "text-red-500")}>
                                    {isAffordable ? <Coins size={14} /> : <Lock size={14} />}
                                    {skin.cost} CR
                                  </div>
                                )}
                              </div>
                          </div>
                      );
                  })}
                </div>
              </ScrollArea>
            </>
          )}

          {activeTab === "INFRASTRUCTURE" && (
            <div className="p-8 md:p-12 flex-1 flex flex-col max-w-4xl">
              <HackerText text="Core_Infrastructure" className="text-3xl font-black italic uppercase text-white font-orbitron mb-2 drop-shadow-md" />
              <p className="text-xs font-mono text-cyan-500/70 uppercase tracking-widest mb-12">Manage digital footprint and session security.</p>

              <div className="space-y-8">
                {/* Instagram Bind */}
                <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 p-8 rounded-3xl relative overflow-hidden group hover:border-cyan-500/40 transition-colors shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.2)]">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
                    <div className="w-16 h-16 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.3)] group-hover:scale-105 transition-transform">
                        <Instagram size={32} className="text-cyan-400" />
                    </div>
                    <div className="flex-1 w-full">
                      <label className="block text-sm font-black italic text-white uppercase tracking-widest mb-1">
                        Link Social Mainframe
                      </label>
                      <p className="text-[10px] font-mono text-neutral-400 mb-5 uppercase tracking-wider">Bind Instagram for network verification & syndicate credibility.</p>
                      
                      <div className="flex gap-3">
                        <Input 
                            value={igHandle}
                            onChange={(e) => setIgHandle(e.target.value)}
                            placeholder="@BRANDHANDLE"
                            disabled={!!(userData as any)?.instagramHandle}
                            className="h-14 text-sm bg-black/50 border-cyan-500/30 text-white font-mono uppercase focus:border-cyan-400 rounded-xl placeholder:text-neutral-600 transition-colors"
                        />
                        {!(userData as any)?.instagramHandle && (
                            <Button 
                              onClick={handleBindInstagram} 
                              disabled={isBinding}
                              className="h-14 px-8 text-xs font-black italic bg-cyan-600 hover:bg-cyan-500 text-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
                            >
                              {isBinding ? "SYNCING..." : "INITIALIZE"}
                            </Button>
                        )}
                      </div>
                      {(userData as any)?.instagramHandle && (
                        <p className="mt-4 text-emerald-400 font-mono text-[10px] flex items-center gap-2 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]">
                          <CheckCircle2 size={14} /> Verified Node: {(userData as any).instagramHandle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent my-10 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />

                <Button 
                  onClick={handleLogout} 
                  variant="ghost"
                  className="w-full h-16 text-xs font-black italic uppercase tracking-[0.2em] text-red-500 hover:text-white hover:bg-red-600 border border-red-900/40 rounded-2xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.1)] hover:shadow-[0_0_40px_rgba(239,68,68,0.4)]"
                >
                  <LogOut size={18} className="mr-3" /> Sever Secure Session
                </Button>
              </div>
            </div>
          )}
        </section>

      </div>

      {/* NAME EDIT MODAL (Terminal Override Style) */}
      {showNameEdit && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-6 animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-black/80 border border-cyan-500/50 rounded-3xl p-8 shadow-[0_0_80px_rgba(6,182,212,0.2)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-blue-600" />
            {/* Modal Ambient Glow */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-600/20 blur-[80px] rounded-full mix-blend-screen pointer-events-none" />

            <div className="flex items-center gap-3 mb-6 border-b border-cyan-500/20 pb-4 relative z-10">
              <Terminal className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]" size={20} />
              <span className="font-mono text-xs text-cyan-500/80 uppercase tracking-widest">System Override</span>
            </div>
            
            <HackerText text="UPDATE_ALIAS" className="text-2xl font-black italic uppercase text-white mb-2 relative z-10 font-orbitron" />
            <p className="text-[10px] font-mono text-neutral-400 mb-6 uppercase tracking-widest relative z-10">Enter new designation for global tracking.</p>
            
            <Input 
              value={newUsername} 
              onChange={(e) => setNewUsername(e.target.value.toUpperCase())} 
              className="relative z-10 h-14 text-lg bg-black/50 border-cyan-500/40 focus:border-cyan-400 font-black uppercase tracking-widest rounded-xl text-cyan-400 mb-8 shadow-inner"
              placeholder="NEW ALIAS"
              autoFocus
            />
            
            <div className="flex gap-3 relative z-10">
              <Button onClick={() => setShowNameEdit(false)} variant="ghost" className="flex-1 h-14 text-xs font-black tracking-widest text-neutral-500 hover:text-white hover:bg-white/10 uppercase rounded-xl border border-transparent hover:border-white/20 transition-all">
                Abort
              </Button>
              <Button onClick={handleNameUpdate} className="flex-[2] h-14 text-xs font-black italic tracking-widest bg-cyan-600 hover:bg-cyan-500 text-black uppercase rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all">
                Execute
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER TICKER */}
      <div className="fixed bottom-0 w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-[100]">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        IDENTITY ARCHIVE SECURE
                    </span>
                    <Zap size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        NETWORK CLEARANCE VALID
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        DOSSIER SYNCHRONIZED
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}