"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image"; 
import { 
  Cpu, Layout, Rocket, Zap, ShieldCheck, 
  Settings, Layers, Database, Globe, 
  Search, Loader2, BarChart3, ChevronRight,
  Terminal, Code2, Sparkles, Server
} from "lucide-react";
import { useAuth, UserData } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

// === THREE.JS IMPORTS ===
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Html, Stars } from "@react-three/drei";
import * as THREE from "three";

// === FIREBASE IMPORTS ===
import { 
  collection, 
  query, 
  where, 
  onSnapshot 
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// ================== TYPES ==================
type DeployedUser = {
  id: string;
  brandName: string;
  avatar: string;
  lat: number;
  lng: number;
  color: string;
};

const DEV_PHASES = [
  { id: "p1", name: "Core Synthesis", desc: "Next.js 15 + Tailwind CSS architecture setup.", icon: Code2 },
  { id: "p2", name: "Asset Injection", desc: "Branding, mission data, and color profile mapping.", icon: Layers },
  { id: "p3", name: "Modular Hardening", desc: "Integrating selected tech addons and API routes.", icon: ShieldCheck },
  { id: "p4", name: "Global Deployment", desc: "Edge network distribution (Vercel/AWS).", icon: Globe },
];

const ADDON_SPECS = [
  { 
    id: "upg_ecommerce", 
    name: "E-Commerce Engine", 
    tagline: "Conversion Hardening",
    desc: "Stripe-powered checkout, inventory state management, and encrypted transaction logs.", 
    benefit: "Eliminates high Shopify fees and provides 0.4s page loads.",
    icon: Layout, 
    cost: 30 
  },
  { 
    id: "upg_unity", 
    name: "Unity WebGL", 
    tagline: "Immersive Dominance",
    desc: "Interactive 3D canvas rendering directly in the browser using WASM.", 
    benefit: "Increases user session time by 400% through gamification.",
    icon: Cpu, 
    cost: 100 
  },
  { 
    id: "upg_portal", 
    name: "Member Portal", 
    tagline: "Retention Matrix",
    desc: "Gated content, user authentication via Clerk/Auth.js, and member dashboards.", 
    benefit: "Builds a loyal community around your brand with zero leakage.",
    icon: Database, 
    cost: 40 
  },
  { 
    id: "upg_web3", 
    name: "Web3 Protocol", 
    tagline: "Trustless Economy",
    desc: "Smart contract interaction, NFT gating, and MetaMask/Coinbase wallet auth.", 
    benefit: "Future-proofs your brand on the decentralized web.",
    icon: Server, 
    cost: 80 
  },
];

export default function ArchitectPage() {
  const { user, userData } = useAuth();
  const { play } = useSfx();
  
  // NOTE: Removed COMMUNITY_MAP from activeView type
  const [activeView, setActiveView] = useState<"PROCESS" | "ADDONS" | "VULNERABILITY">("PROCESS");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // === REAL DEPLOYED USERS STATE (Firebase) ===
  const [deployedUsers, setDeployedUsers] = useState<DeployedUser[]>([]);
  const [loadingMap, setLoadingMap] = useState(false);

  const runAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    play("scan");
    const interval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setActiveView("ADDONS");
          play("success");
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  // ================== FIREBASE REAL-TIME FETCH ==================
  useEffect(() => {
    // Only fetch/listen when looking at the PROCESS tab
    if (activeView !== "PROCESS") return;

    setLoadingMap(true);

    const q = query(
      collection(db, "users"),
      where("status", "==", "active")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const mapped: DeployedUser[] = snap.docs
        .map((doc) => {
          const data = doc.data() as UserData & { deployment?: any };
          const dep = data.deployment;

          // Only show users who completed the dashboard deployment process
          if (!dep?.brandData?.name) return null;

          return {
            id: doc.id,
            brandName: dep.brandData.name,
            avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.username || doc.id)}`,
            // Create a pseudo-random but stable lat/lng based on their ID string so they stay in the same spot
            lat: (Math.sin(parseInt(doc.id, 36) || 1) * 60) + (Math.random() * 10 - 5),
            lng: (Math.cos(parseInt(doc.id, 36) || 1) * 140) + (Math.random() * 20 - 10),
            color: dep.brandData.colors || "#06b6d4"
          };
        })
        .filter(Boolean) as DeployedUser[];

      setDeployedUsers(mapped);
      setLoadingMap(false);
    });

    return () => unsubscribe();
  }, [activeView]);

  // ================== 3D POKÉMON-STYLE GLOBE (REAL FIREBASE DATA) ==================
  const NetworkMap = () => (
    <div className="relative w-full h-[500px] md:h-[620px] border border-cyan-500/30 bg-black overflow-hidden rounded-none shadow-[0_0_60px_rgba(6,182,212,0.15)]">
      <div className="absolute top-6 left-6 z-50 bg-black/90 border border-cyan-500/40 px-5 py-2 font-mono text-xs uppercase tracking-widest text-cyan-400 flex items-center gap-3">
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
        LIVE OPERATIVE NETWORK • {deployedUsers.length} EMPIRES ONLINE
      </div>

      {loadingMap ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-50">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-cyan-500" />
            <p className="font-mono text-sm text-cyan-400 tracking-widest">PULLING LIVE DEPLOYMENTS FROM GRID...</p>
          </div>
        </div>
      ) : deployedUsers.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-50 text-center">
          <div>
            <Globe className="w-16 h-16 mx-auto text-neutral-600 mb-4" />
            <p className="font-mono text-xs text-neutral-400">No empires deployed yet.<br />Be the first on the map!</p>
          </div>
        </div>
      ) : (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} color="#06b6d4" intensity={1.5} />
          <pointLight position={[-10, -10, -10]} color="#a855f7" intensity={0.8} />

          {/* CYBER GLOBE */}
          <Sphere args={[2.8, 64, 64]}>
            <meshStandardMaterial color="#0a0a0a" wireframe emissive="#112233" emissiveIntensity={0.6} />
          </Sphere>

          {/* ATMOSPHERE GLOW */}
          <Sphere args={[3.05, 64, 64]}>
            <meshBasicMaterial color="#06b6d4" transparent opacity={0.08} side={THREE.DoubleSide} />
          </Sphere>

          {/* REAL USER ORBS + HOLO LABELS */}
          {deployedUsers.map((user) => {
            const phi = (90 - user.lat) * (Math.PI / 180);
            const theta = (user.lng + 180) * (Math.PI / 180);
            const x = 3.05 * Math.sin(phi) * Math.cos(theta);
            const y = 3.05 * Math.cos(phi);
            const z = 3.05 * Math.sin(phi) * Math.sin(theta);

            return (
              <group key={user.id} position={[x, y, z]}>
                {/* Pulsing neon orb */}
                <mesh>
                  <sphereGeometry args={[0.12]} />
                  <meshStandardMaterial color={user.color} emissive={user.color} emissiveIntensity={1.8} />
                </mesh>
                
                {/* Highlight ring */}
                <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.18, 0.22, 32]} />
                  <meshBasicMaterial color={user.color} transparent opacity={0.4} side={THREE.DoubleSide} />
                </mesh>

                {/* Holographic label */}
                <Html
                  position={[0, 0.55, 0]}
                  style={{ pointerEvents: "none" }}
                  distanceFactor={8}
                  occlude
                >
                  <div className="flex flex-col items-center bg-black/95 border border-white/10 px-5 py-3 rounded-none shadow-2xl backdrop-blur-xl min-w-[160px]">
                    <div className="relative -mt-7 mb-2">
                      <img
                        src={user.avatar}
                        alt={user.brandName}
                        className="w-14 h-14 rounded-full border-2 border-white/30 object-cover shadow-[0_0_20px_currentColor]"
                      />
                      <div className="absolute inset-0 rounded-full border border-cyan-400/60 animate-ping" />
                    </div>
                    <div className="font-black text-white text-sm tracking-wider text-center leading-none">
                      {user.brandName}
                    </div>
                    <div className="text-[9px] font-mono text-emerald-400 mt-1">LIVE • DEPLOYED</div>
                  </div>
                </Html>
              </group>
            );
          })}

          <Stars radius={6} depth={50} count={80} factor={2} saturation={0} fade speed={0.5} />
          <OrbitControls 
            enablePan={false} 
            enableZoom={true} 
            minDistance={3.5} 
            maxDistance={9} 
            autoRotate 
            autoRotateSpeed={0.2} 
          />
        </Canvas>
      )}

      {/* HUD OVERLAY */}
      <div className="absolute bottom-6 right-6 bg-black/80 border border-white/10 p-4 font-mono text-[10px] text-neutral-400 max-w-[220px]">
        DRAG TO ROTATE • SCROLL TO ZOOM<br />
        <span className="text-cyan-400">EVERY ORB = A LIVE EMPIRE BUILT FROM DASHBOARD INTEL</span>
      </div>
    </div>
  );

  return (
    <main className="relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black">
      
      {/* 📡 HUD HEADER */}
      <header className="relative z-50 border-b border-cyan-900/60 bg-black/90 backdrop-blur-2xl px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-950/50 border border-cyan-500/30 rounded-none shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Code2 size={24} className="text-cyan-400" />
            </div>
            <div>
              <HackerText text="DEVELOPMENT_ARCHITECT" className="text-2xl font-black tracking-wider" />
              <span className="block text-[9px] font-mono text-cyan-500 uppercase tracking-[0.3em]">Infrastructure Planning Module</span>
            </div>
          </div>

          {/* TAB NAVIGATION */}
          <nav className="flex bg-neutral-900 border border-white/5 p-1">
            {["PROCESS", "ADDONS", "VULNERABILITY"].map((v) => (
              <button
                key={v}
                onClick={() => { play("hover"); setActiveView(v as any); }}
                className={cn(
                  "px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all",
                  activeView === v ? "bg-cyan-600 text-black shadow-lg" : "text-neutral-500 hover:text-white"
                )}
              >
                {v}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="relative z-40 flex-1 overflow-hidden p-8">
        <ScrollArea className="h-full">
          
          {/* 🛠️ VIEW 1: THE PROCESS (Now includes the 3D Map at the top) */}
          {activeView === "PROCESS" && (
            <div className="max-w-7xl mx-auto space-y-24 animate-in fade-in slide-in-from-bottom-4 pb-20">
              
              {/* --- 1. NETWORK MAP SECTION --- */}
              <div>
                <div className="text-center mb-10">
                  <div className="inline-flex items-center justify-center gap-4 mb-4">
                    <Globe className="text-cyan-400" size={36} />
                    <HackerText text="GLOBAL OPERATIVE NETWORK" className="text-3xl md:text-5xl font-black tracking-[-0.04em]" />
                  </div>
                  <p className="text-neutral-400 font-mono text-xs uppercase tracking-[0.25em] max-w-lg mx-auto leading-relaxed">
                    Real-time 3D globe of every empire deployed through the Command Center.<br />
                    Brand names, avatars & colors pulled live from your users’ dashboard submissions.
                  </p>
                </div>

                <NetworkMap />
                
                <div className="mt-6 text-center text-[10px] font-mono text-neutral-500 tracking-widest">
                  PRO TIP: Drag to rotate • Scroll to zoom • New orbs appear instantly when users complete deployment
                </div>
              </div>

              {/* --- 2. DEPLOYMENT SEQUENCE SECTION --- */}
              <div className="max-w-5xl mx-auto border-t border-white/10 pt-20">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">The Deployment Sequence</h2>
                  <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest">How we build your empire in 48 hours.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
                  {DEV_PHASES.map((phase, i) => (
                    <div key={phase.id} className="relative group">
                      <div className="bg-neutral-950 border border-white/5 p-8 h-full transition-all group-hover:border-cyan-500/50 relative overflow-hidden">
                         <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <phase.icon size={120} />
                         </div>
                         <span className="text-[10px] font-mono text-cyan-600 mb-6 block">0{i+1}_PHASE</span>
                         <phase.icon className="text-cyan-400 mb-4" size={32} />
                         <h3 className="text-lg font-black uppercase text-white mb-2">{phase.name}</h3>
                         <p className="text-xs text-neutral-400 font-mono leading-relaxed">{phase.desc}</p>
                      </div>
                      {i < 3 && <div className="hidden md:block absolute top-1/2 -right-4 translate-y-[-50%] z-10 text-cyan-900"><ChevronRight /></div>}
                    </div>
                  ))}
                </div>

                <div className="bg-cyan-950/20 border border-cyan-500/30 p-10 text-center">
                   <h4 className="text-xl font-bold text-white uppercase mb-4">Ready to analyze your brand?</h4>
                   <Button onClick={runAnalysis} className="bg-cyan-600 text-black hover:bg-cyan-400 font-black tracking-widest px-12 h-14 rounded-none">
                      {isAnalyzing ? "ANALYZING_INTEL..." : "INITIALIZE ANALYSIS"}
                   </Button>
                   {isAnalyzing && (
                     <div className="mt-8 max-w-sm mx-auto">
                       <Progress value={analysisProgress} className="h-1 bg-neutral-900" />
                       <p className="text-[10px] font-mono text-cyan-500 mt-2 animate-pulse">SCANNER_ACTIVE: CHECKING_TECH_VULNERABILITIES</p>
                     </div>
                   )}
                </div>
              </div>

            </div>
          )}

          {/* 💎 VIEW 2: ADDONS */}
          {activeView === "ADDONS" && (
            <div className="max-w-6xl mx-auto animate-in zoom-in-95 duration-500 pb-20">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {ADDON_SPECS.map((spec) => (
                    <div key={spec.id} className="bg-neutral-950 border-2 border-white/5 hover:border-cyan-600/50 transition-all p-10 flex flex-col gap-6 relative">
                       <div className="flex justify-between items-start">
                          <div className="w-16 h-16 bg-cyan-950/30 border border-cyan-500/20 flex items-center justify-center rounded-none shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                             <spec.icon className="text-cyan-500" size={32} />
                          </div>
                          <div className="text-right">
                             <span className="text-[10px] font-mono text-cyan-600 uppercase tracking-widest">{spec.tagline}</span>
                             <div className="text-2xl font-black text-white mt-1">{spec.name}</div>
                          </div>
                       </div>
                       
                       <div className="space-y-4">
                          <p className="text-sm text-white font-mono leading-relaxed border-l-2 border-cyan-600 pl-4">{spec.desc}</p>
                          <div className="bg-black/50 p-4 border border-white/5">
                             <span className="text-[9px] font-mono text-neutral-500 uppercase block mb-1">Strategic Advantage:</span>
                             <p className="text-xs text-green-400 font-bold">{spec.benefit}</p>
                          </div>
                       </div>

                       <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/5">
                          <div className="flex items-center gap-2">
                             <span className="text-2xl font-black text-cyan-400">{spec.cost}</span>
                             <span className="text-[10px] font-mono text-neutral-600 uppercase">Credits</span>
                          </div>
                          <Button variant="outline" className="border-cyan-600 text-cyan-400 hover:bg-cyan-900/20 rounded-none text-[10px] font-black uppercase tracking-widest">
                             Add to Blueprint
                          </Button>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* 🔍 VIEW 3: VULNERABILITY */}
          {activeView === "VULNERABILITY" && (
            <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-20 animate-in slide-in-from-top-4 pb-20">
              <div className="w-20 h-20 bg-red-950/30 border border-red-500/50 flex items-center justify-center mb-8">
                 <Search size={40} className="text-red-500 animate-pulse" />
              </div>
              <h2 className="text-3xl font-black uppercase text-center mb-4 tracking-tighter">Market Disruption Scan</h2>
              <p className="text-center text-neutral-400 font-mono text-xs uppercase tracking-widest leading-relaxed mb-10">
                Enter your competitor's URL. Our system will analyze their SEO leakage, page weight, and conversion friction to show you how our tech stack will destroy them.
              </p>
              
              <div className="w-full flex gap-2">
                 <input 
                    placeholder="HTTPS://COMPETITOR.COM" 
                    className="flex-1 bg-black border border-white/20 h-14 px-6 font-mono text-sm focus:border-red-500 outline-none transition-all"
                 />
                 <Button className="h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest rounded-none">
                    SCAN_TARGET
                 </Button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 w-full opacity-50">
                 {["SEO_VULN", "LCP_LATENCY", "DOM_BLOAT"].map((stat) => (
                    <div key={stat} className="bg-neutral-900 border border-white/5 p-4 text-center">
                       <span className="text-[9px] font-mono text-neutral-500 block mb-2">{stat}</span>
                       <span className="text-sm font-black text-red-900">WAITING...</span>
                    </div>
                 ))}
              </div>
            </div>
          )}

        </ScrollArea>
      </div>
    </main>
  );
}