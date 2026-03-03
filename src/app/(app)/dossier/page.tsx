"use client";

import React, { useState } from "react";
import Image from "next/image"; 
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { doc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Terminal, Crown, Pencil, ArrowLeft, 
  LogOut, Instagram, CheckCircle2, ShieldCheck, 
  UserCog, Briefcase, Lock, Check, ShoppingCart, AlertTriangle,
  Zap, Flame, Trophy, Diamond, Activity, Radio, Sparkles, Coins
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
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

// --- LOYALTIES EXECUTIVE IDENTIFIERS ---
const AVATAR_DB = [
  // TIER 1: STANDARD ISSUE (Free)
  { id: "base_m1", src: "/avatars/1.jpg", name: "Operator (M)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_m2", src: "/avatars/2.jpg", name: "Founder (M)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_f1", src: "/avatars/3.jpg", name: "Operator (F)", type: "standard", cost: 0, rarity: "common" },
  { id: "base_f2", src: "/avatars/4.jpg", name: "Founder (F)", type: "standard", cost: 0, rarity: "common" },
  
  // TIER 2: PREMIUM (Costs Credits)
  { id: "exec_1", src: "/avatars/cyber_1.jpg", name: "The Visionary", type: "premium", cost: 3, rarity: "rare" },
  { id: "exec_2", src: "/avatars/cyber_2.jpg", name: "The Architect", type: "premium", cost: 5, rarity: "rare" },
  { id: "shadow_1", src: "/avatars/assassin_1.jpg", name: "Market Disruptor", type: "premium", cost: 8, rarity: "epic" },
  { id: "stealth_1", src: "/avatars/shadow_1.jpg", name: "Silent Capital", type: "premium", cost: 10, rarity: "epic" },

  // TIER 3: LEGENDARY (Status Flex for Whales)
  { id: "gold_1", src: "/avatars/gold_1.jpg", name: "The Syndicate", type: "elite", cost: 25, rarity: "legendary" },
  { id: "boss_1", src: "/avatars/boss_1.jpg", name: "Sector Sovereign", type: "elite", cost: 50, rarity: "legendary" },
  { id: "glitch_1", src: "/avatars/glitch_1.jpg", name: "Network God", type: "elite", cost: 100, rarity: "mythic" },
];

const getRarityStyle = (rarity: string) => {
  switch (rarity) {
    case "mythic": return { border: "border-purple-500/70", glow: "shadow-purple-500/60", tag: "bg-purple-600 text-white", pulse: "animate-pulse" };
    case "legendary": return { border: "border-yellow-500/70", glow: "shadow-yellow-500/60", tag: "bg-yellow-600 text-black", pulse: "" };
    case "epic": return { border: "border-blue-400/60", glow: "shadow-blue-500/40", tag: "bg-blue-600 text-white", pulse: "" };
    case "rare": return { border: "border-cyan-500/50", glow: "shadow-cyan-500/30", tag: "bg-cyan-600 text-black", pulse: "" };
    default: return { border: "border-white/20", glow: "", tag: "bg-neutral-700 text-neutral-400", pulse: "" };
  }
};

export default function DossierPage() {
  const { userData, user } = useAuth();
  const { play } = useSfx();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<"LOADOUT" | "SETTINGS">("LOADOUT");
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  
  // FIX: Cast userData to any to bypass strict TypeScript checks for instagramHandle
  const [igHandle, setIgHandle] = useState((userData as any)?.instagramHandle || "");
  const [isBinding, setIsBinding] = useState(false);
  const [buyingId, setBuyingId] = useState<string | null>(null);
  const [selectedSkin, setSelectedSkin] = useState<any>(null);

  const tier = userData?.membership?.tier || "Founder";
  const credits = userData?.wallet?.credits || 0;
  const username = userData?.username || "OPERATOR";
  const brandName = userData?.brandName || "UNASSIGNED ASSET";
  const currentAvatar = userData?.avatar || "/avatars/1.jpg";
  const inventory = (userData as any)?.inventory || [];
  const ownedCount = inventory.length;
  const totalSkins = AVATAR_DB.length;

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
          toast.error(`INSUFFICIENT CREDITS // LOAD WALLET IN DASHBOARD`);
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
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-900 selection:text-white">
      
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/images/profile-bg.jpg" alt="Dossier" fill priority className="object-cover opacity-15 grayscale contrast-150" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay animate-pulse" />
      </div>
      <SoundPrompter />
      <Background />

      {/* TOP HUD */}
      <header className="relative z-50 flex-none border-b border-cyan-900/60 bg-black/80 backdrop-blur-2xl">
        <div className="px-8 py-6 flex items-center justify-between">
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-white/20 bg-black/60 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-500 transition-all rounded-lg">
              <ArrowLeft size={24} className="text-neutral-500 group-hover:text-cyan-500" />
            </div>
            <span className="text-sm font-mono text-neutral-500 uppercase tracking-widest group-hover:text-white transition-colors">Return to Command</span>
          </TransitionLink>

          <div className="flex items-center gap-8">
            <div className="text-right">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Credit Ledger</span>
              <div className="flex items-center gap-3 mt-1">
                <Coins size={20} className="text-cyan-500 animate-pulse" />
                <span className="text-3xl font-black text-cyan-400 tabular-nums">{credits.toLocaleString()}</span>
              </div>
            </div>
            <div className="text-right border-l border-white/10 pl-8">
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Identity Archive</span>
              <div className="mt-1">
                <span className="text-3xl font-black text-white">{ownedCount}</span>
                <span className="text-lg font-mono text-neutral-500">/{totalSkins}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-white/5">
          <button onClick={() => setActiveTab("LOADOUT")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "LOADOUT" ? "bg-cyan-950/30 text-cyan-400 border-b-2 border-cyan-500" : "text-neutral-600 hover:text-neutral-300")}>
            <UserCog size={18} className="inline mr-3 mb-0.5" /> Executive_Lounge
          </button>
          <button onClick={() => setActiveTab("SETTINGS")} className={cn("flex-1 py-5 text-sm font-black uppercase tracking-widest transition-all", activeTab === "SETTINGS" ? "bg-blue-950/30 text-blue-400 border-b-2 border-blue-500" : "text-neutral-600 hover:text-neutral-300")}>
            <Terminal size={18} className="inline mr-3 mb-0.5" /> Core_Protocols
          </button>
        </div>
      </header>

      {/* MAIN GRID */}
      <div className="relative z-40 flex-1 flex flex-col lg:flex-row gap-10 p-8 overflow-hidden">

        {/* LEFT: OPERATIVE DOSSIER + BIG PREVIEW */}
        <aside className="w-full lg:w-1/2 flex flex-col gap-8">
          
          {/* MASSIVE AVATAR PREVIEW */}
          <div className="relative bg-neutral-950 border border-white/10 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
            <div className="relative z-10 p-12 flex flex-col items-center text-center">
              <div className="relative w-72 h-72 mb-10">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 animate-pulse" />
                <div className="absolute inset-2 rounded-full border border-white/10" />
                <Image 
                  src={currentAvatar} 
                  alt="Current Loadout" 
                  fill 
                  className="object-cover rounded-full p-3"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                {selectedSkin && selectedSkin.rarity && (
                  <div className={cn("absolute inset-0 rounded-full animate-ping opacity-20", getRarityStyle(selectedSkin.rarity).glow.replace("shadow-", "bg-"))} />
                )}
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-950/50 border border-cyan-900/50 rounded-full mb-6">
                <Crown size={14} className={tier === "sovereign" ? "text-yellow-500" : "text-cyan-500"} />
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-100">{tier} Level Access</span>
              </div>

              <HackerText text={username} className="text-5xl font-black tracking-wider mb-2 text-white" />
              <p className="text-sm font-mono text-cyan-500 tracking-[0.2em] uppercase mb-8">{brandName}</p>

              <Button 
                onClick={() => { setNewUsername(username); setShowNameEdit(true); play("click"); }}
                className="px-10 py-6 bg-black border border-white/20 hover:border-cyan-500 text-sm font-bold uppercase tracking-widest rounded-xl transition-all"
              >
                <Pencil size={16} className="mr-3 text-cyan-500" /> Update Alias
              </Button>
            </div>
          </div>

          {/* QUICK STATS */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-950/40 to-black border border-blue-900/50 p-6 text-center rounded-2xl backdrop-blur-md">
              <Activity size={28} className="text-blue-400 mx-auto mb-3" />
              <span className="block text-[10px] font-mono text-blue-300 uppercase tracking-widest">Active Deployments</span>
              <span className="text-3xl font-black mt-1 block">{(userData as any).activeUpgrades?.length || 0}</span>
            </div>
            <div className="bg-gradient-to-br from-cyan-950/40 to-black border border-cyan-900/50 p-6 text-center rounded-2xl backdrop-blur-md">
              <Coins size={28} className="text-cyan-400 mx-auto mb-3" />
              <span className="block text-[10px] font-mono text-cyan-300 uppercase tracking-widest">Available Credits</span>
              <span className="text-3xl font-black mt-1 block">{credits}</span>
            </div>
            <div className="bg-gradient-to-br from-green-950/40 to-black border border-green-900/50 p-6 text-center rounded-2xl backdrop-blur-md">
              <ShieldCheck size={28} className="text-green-400 mx-auto mb-3" />
              <span className="block text-[10px] font-mono text-green-300 uppercase tracking-widest">Authority Status</span>
              <span className="text-xl font-black text-green-400 mt-2 block tracking-widest">VERIFIED</span>
            </div>
          </div>
        </aside>

        {/* RIGHT: IDENTITY ARCHIVE (Avatars) */}
        {activeTab === "LOADOUT" && (
          <section className="flex-1">
            <div className="mb-8 flex items-center justify-between">
              <div>
                 <HackerText text="Executive_Identities" className="text-3xl font-black text-white" />
                 <p className="text-xs font-mono text-neutral-500 mt-2 uppercase tracking-widest">Acquire Network Status Indicators</p>
              </div>
            </div>

            <ScrollArea className="h-full pb-32 pr-4">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                                "group relative aspect-square border-2 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 bg-black",
                                isEquipped ? "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]" : rarityStyle.border,
                                rarityStyle.glow && `hover:shadow-2xl ${rarityStyle.glow}`
                            )}
                        >
                            {/* Image */}
                            <Image 
                                src={skin.src} 
                                alt={skin.name} 
                                fill 
                                className={cn("object-cover transition-all duration-700", !isOwned && "grayscale opacity-50", "group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110")} 
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                            {/* Rarity Tag */}
                            {skin.rarity && skin.rarity !== "common" && (
                              <div className={cn("absolute top-3 left-3 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest rounded-sm", rarityStyle.tag)}>
                                {skin.rarity}
                              </div>
                            )}

                            {/* Equipped Badge */}
                            {isEquipped && (
                              <div className="absolute top-3 right-3 bg-green-500 text-black px-2 py-0.5 rounded-sm text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                                <Check size={10} /> Active
                              </div>
                            )}

                            {/* Bottom Panel */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 text-center bg-gradient-to-t from-black via-black/80 to-transparent">
                              <h3 className="text-sm font-black uppercase mb-2 tracking-wider text-white">{skin.name}</h3>
                              
                              {isBuying ? (
                                <div className="text-cyan-400 font-black animate-pulse text-xs tracking-widest">SYNCING...</div>
                              ) : isOwned ? (
                                <div className="text-neutral-400 font-bold text-xs uppercase tracking-widest group-hover:text-white transition-colors">
                                  {isEquipped ? "Deployed" : "Equip"}
                                </div>
                              ) : (
                                <div className={cn("text-sm font-black flex items-center justify-center gap-1.5", isAffordable ? "text-cyan-400" : "text-red-500")}>
                                  {isAffordable ? <Coins size={14} /> : <Lock size={14} />}
                                  {skin.cost} CR
                                </div>
                              )}
                            </div>

                            {/* Premium Pulse */}
                            {!isOwned && skin.rarity && (skin.rarity === "mythic" || skin.rarity === "legendary") && (
                              <div className={cn("absolute inset-0 border-2 rounded-2xl animate-ping opacity-20", rarityStyle.border)} />
                            )}
                        </div>
                    );
                })}
              </div>
            </ScrollArea>
          </section>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "SETTINGS" && (
          <section className="flex-1 flex items-start justify-center pt-10">
            <div className="w-full max-w-2xl bg-neutral-950 border border-white/10 rounded-3xl p-10 space-y-12 shadow-2xl">
              <div>
                 <HackerText text="Core_Infrastructure" className="text-2xl font-black text-white" />
                 <p className="text-xs font-mono text-neutral-500 mt-2 uppercase tracking-widest">Manage your digital footprint and access.</p>
              </div>

              {/* Instagram Bind */}
              <div className="bg-black border border-white/5 p-8 rounded-2xl">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="w-16 h-16 bg-gradient-to-tr from-pink-600 to-purple-600 rounded-2xl flex items-center justify-center shrink-0">
                     <Instagram size={32} className="text-white" />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-sm font-bold text-white uppercase tracking-widest mb-1">
                      Link Digital Footprint
                    </label>
                    <p className="text-xs font-mono text-neutral-500 mb-4">Required for targeted Social Surge campaigns.</p>
                    
                    <div className="flex gap-3">
                      <Input 
                          value={igHandle}
                          onChange={(e) => setIgHandle(e.target.value)}
                          placeholder="@BRANDHANDLE"
                          disabled={!!(userData as any)?.instagramHandle}
                          className="h-14 text-sm bg-black border-white/20 text-white font-mono uppercase focus:border-pink-500 rounded-lg"
                      />
                      {!(userData as any)?.instagramHandle && (
                          <Button 
                            onClick={handleBindInstagram} 
                            disabled={isBinding}
                            className="h-14 px-8 text-sm font-black bg-pink-600 hover:bg-pink-500 tracking-widest rounded-lg"
                          >
                            {isBinding ? "SYNCING..." : "LINK"}
                          </Button>
                      )}
                    </div>
                    {(userData as any)?.instagramHandle && (
                      <p className="mt-3 text-green-400 font-mono text-xs flex items-center gap-2 uppercase tracking-widest">
                        <CheckCircle2 size={14} /> Asset Locked: {(userData as any).instagramHandle}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <Button 
                onClick={handleLogout} 
                variant="ghost"
                className="w-full py-8 text-sm font-black uppercase tracking-widest text-red-500 hover:text-red-400 hover:bg-red-950/30 border border-red-900/30 rounded-2xl transition-all"
              >
                <LogOut size={20} className="mr-3" /> Close Secure Session
              </Button>
            </div>
          </section>
        )}
      </div>

      {/* NAME EDIT MODAL */}
      {showNameEdit && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-xl p-8 animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-neutral-950 border border-cyan-500/50 rounded-3xl p-10 shadow-[0_0_50px_rgba(8,145,178,0.2)]">
            <HackerText text="Update Operator Alias" className="text-2xl font-black text-cyan-400 mb-2 text-center" />
            <p className="text-center text-xs font-mono text-neutral-500 mb-8 uppercase tracking-widest">Enter new designation for dashboard tracking.</p>
            <Input 
              value={newUsername} 
              onChange={(e) => setNewUsername(e.target.value.toUpperCase())} 
              className="h-16 text-xl text-center bg-black border-white/20 focus:border-cyan-500 font-black uppercase tracking-widest rounded-xl"
              placeholder="NEW ALIAS"
              autoFocus
            />
            <div className="flex gap-4 mt-8">
              <Button onClick={handleNameUpdate} className="flex-1 h-14 text-sm font-black tracking-widest bg-cyan-600 hover:bg-cyan-500 text-black uppercase rounded-xl">
                Confirm
              </Button>
              <Button onClick={() => setShowNameEdit(false)} variant="ghost" className="flex-1 h-14 text-sm font-black tracking-widest text-neutral-500 hover:text-white hover:bg-white/5 uppercase rounded-xl">
                Abort
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}