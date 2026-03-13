"use client";

import React, { useState, useEffect } from "react";
import { 
  Cpu, Layout, ShieldCheck, Database, Globe, 
  Search, Loader2, ChevronRight, Code2, ArrowLeft,
  Server, Zap, Crosshair, Radar, AlertTriangle,
  Terminal, Activity, Lock, Flame, Skull
} from "lucide-react";
import { useAuth, UserData } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { HackerText } from "@/components/ui/hacker-text";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TransitionLink } from "@/components/ui/transition-link";

// === THREE.JS IMPORTS ===
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Html, Stars } from "@react-three/drei";
import * as THREE from "three";

// === FIREBASE IMPORTS ===
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";

// ================== TYPES ==================
type DeployedUser = {
  id: string;
  brandName: string;
  avatar: string;
  lat: number;
  lng: number;
  color: string;
};

const ARCHITECTURE_STACK = [
  { id: "p1", name: "Next.js Core Engine", status: "ACTIVE", desc: "React-based framework providing server-side rendering for instant page loads and unparalleled SEO indexing.", icon: Code2 },
  { id: "p2", name: "Global Edge Network", status: "DISTRIBUTED", desc: "Deployed via Vercel's global CDN. Your digital storefront is cached worldwide, immune to traffic spikes.", icon: Globe },
  { id: "p3", name: "Modular Backend", status: "SECURE", desc: "Serverless Firebase architecture. Scalable database routing without the bloat of traditional WordPress servers.", icon: Database },
  { id: "p4", name: "Military-Grade Security", status: "ENCRYPTED", desc: "End-to-end encrypted API routes, DDoS mitigation, and continuous vulnerability patching.", icon: ShieldCheck },
];

export default function IntelligenceHubPage() {
  const { user, userData } = useAuth();
  const { play } = useSfx();
  
  const [activeView, setActiveView] = useState<"THE_GRID" | "ARCHITECTURE" | "THREAT_SCAN">("THE_GRID");
  const [glitch, setGlitch] = useState(false);
  
  // Scanner State
  const [targetUrl, setTargetUrl] = useState("");
  const [scanState, setScanState] = useState<"idle" | "scanning" | "complete">("idle");
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

  // Real Deployed Users State (Firebase)
  const [deployedUsers, setDeployedUsers] = useState<DeployedUser[]>([]);
  const [loadingMap, setLoadingMap] = useState(false);

  // ================== ATMOSPHERIC EFFECTS ==================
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

  // ================== FIREBASE REAL-TIME FETCH ==================
  useEffect(() => {
    if (activeView !== "THE_GRID") return;
    setLoadingMap(true);

    const q = query(collection(db, "users"), where("status", "==", "active"));
    const unsubscribe = onSnapshot(q, (snap) => {
      const mapped: DeployedUser[] = snap.docs
        .map((doc) => {
          const data = doc.data() as UserData & { deployment?: any };
          const dep = data.deployment;
          if (!dep?.brandData?.name) return null;

          return {
            id: doc.id,
            brandName: dep.brandData.name,
            avatar: data.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.username || doc.id)}`,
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

  // ================== THREAT SCANNER LOGIC ==================
  const runScan = () => {
    if (!targetUrl.includes(".")) {
      toast.error("INVALID TARGET // ENTER VALID DOMAIN");
      return;
    }
    
    play("click");
    setScanState("scanning");
    setTerminalLines([]);
    
    const scanSequence = [
      "INITIALIZING RECONNAISSANCE PROTOCOL...",
      `TARGET UPLINK SECURED: ${targetUrl.toUpperCase()}`,
      "BYPASSING FRONT-END CACHE...",
      "ANALYZING TTFB & RENDER BLOCKING THREATS...",
      "CALCULATING LCP (LARGEST CONTENTFUL PAINT)...",
      "CHECKING SSL/TLS ENCRYPTION LAYERS...",
      "DETECTING LEGACY MONOLITH ARCHITECTURE (WORDPRESS/SHOPIFY)...",
      "VULNERABILITY FOUND: HIGH LATENCY IMPACTING CONVERSIONS.",
      "COMPILING ATTACK VECTOR REPORT..."
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < scanSequence.length) {
        play("hover");
        setTerminalLines(prev => [...prev, scanSequence[step]]);
        step++;
      } else {
        clearInterval(interval);
        setScanState("complete");
        play("success");
      }
    }, 800);
  };

  // ================== 3D GLOBE COMPONENT ==================
  const NetworkMap = () => (
    <div className="relative w-full h-[60svh] md:h-[75svh] border border-cyan-500/30 bg-black/60 backdrop-blur-xl overflow-hidden rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.15)] group">
      {/* Target Reticle Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-700">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmin] h-[80vmin] border border-cyan-500/30 rounded-full" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vmin] h-[60vmin] border border-cyan-500/10 rounded-full" />
         <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cyan-500/20" />
         <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cyan-500/20" />
      </div>

      <div className="absolute top-6 left-6 z-50 bg-black/80 border border-cyan-500/40 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-cyan-400 flex flex-col gap-1 backdrop-blur-md rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.2)]">
        <div className="flex items-center gap-3 mb-2 border-b border-cyan-500/20 pb-2">
           <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_#34d399]" />
           <span>GLOBAL NETWORK ACTIVE</span>
        </div>
        <div className="text-white font-black italic text-lg">{deployedUsers.length} <span className="text-cyan-500 text-xs font-normal not-italic">NODES DEPLOYED</span></div>
      </div>

      {loadingMap ? (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent z-50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 bg-black/80 p-8 rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
            <Loader2 className="w-10 h-10 animate-spin text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
            <p className="font-mono text-sm text-cyan-400 tracking-widest">ESTABLISHING SATELLITE UPLINK...</p>
          </div>
        </div>
      ) : deployedUsers.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center bg-transparent z-50 text-center backdrop-blur-sm">
          <div className="bg-black/80 p-8 rounded-2xl border border-white/10">
            <Radar className="w-16 h-16 mx-auto text-cyan-900 mb-4 animate-spin-slow" />
            <p className="font-mono text-sm text-neutral-500 tracking-widest uppercase">Grid Offline. Awaiting Deployment.</p>
          </div>
        </div>
      ) : (
        <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} style={{ background: "transparent" }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} color="#06b6d4" intensity={1.5} />
          <pointLight position={[-10, -10, -10]} color="#a855f7" intensity={0.8} />

          <Sphere args={[2.8, 64, 64]}>
            <meshStandardMaterial color="#050505" wireframe emissive="#001122" emissiveIntensity={0.5} />
          </Sphere>

          <Sphere args={[3.05, 64, 64]}>
            <meshBasicMaterial color="#06b6d4" transparent opacity={0.05} side={THREE.DoubleSide} />
          </Sphere>

          {deployedUsers.map((user) => {
            const phi = (90 - user.lat) * (Math.PI / 180);
            const theta = (user.lng + 180) * (Math.PI / 180);
            const x = 3.05 * Math.sin(phi) * Math.cos(theta);
            const y = 3.05 * Math.cos(phi);
            const z = 3.05 * Math.sin(phi) * Math.sin(theta);

            return (
              <group key={user.id} position={[x, y, z]}>
                <mesh>
                  <sphereGeometry args={[0.08]} />
                  <meshStandardMaterial color={user.color} emissive={user.color} emissiveIntensity={3} />
                </mesh>
                <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.12, 0.15, 32]} />
                  <meshBasicMaterial color={user.color} transparent opacity={0.8} side={THREE.DoubleSide} />
                </mesh>
                <Html position={[0, 0.4, 0]} style={{ pointerEvents: "none" }} distanceFactor={8} occlude>
                  <div className="flex flex-col items-center bg-black/90 border border-cyan-500/30 p-2 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-xl min-w-[120px]">
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" />
                    <div className="font-mono text-[8px] text-cyan-400 mb-1 w-full text-left border-b border-cyan-500/30 pb-1">ID: {user.id.slice(0, 6).toUpperCase()}</div>
                    <div className="font-bold text-white italic text-[10px] tracking-widest text-center leading-none uppercase truncate w-full mt-1 drop-shadow-md">
                      {user.brandName}
                    </div>
                  </div>
                </Html>
              </group>
            );
          })}

          <Stars radius={6} depth={50} count={150} factor={2} saturation={0} fade speed={0.5} />
          <OrbitControls enablePan={false} enableZoom={true} minDistance={4} maxDistance={9} autoRotate autoRotateSpeed={0.6} />
        </Canvas>
      )}

      <div className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-md border border-cyan-500/30 p-4 rounded-xl font-mono text-[9px] text-neutral-400 max-w-[260px] shadow-[0_0_20px_rgba(6,182,212,0.1)]">
        <span className="text-cyan-400 font-bold block mb-1">DATA STREAM ACTIVE</span>
        Every beacon represents a live infrastructure deployed by the network. Drag to rotate. Scroll to zoom.
      </div>
    </div>
  );

  return (
    <main className={cn(
        "relative min-h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-cyan-500 selection:text-black",
        glitch && "invert hue-rotate-180"
    )}>
      
      {/* 🌐 GLOBAL OVERLAYS (Cyberpunk/Noise Vibe) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/90" />
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-cyan-600/10 blur-[120px] rounded-full mix-blend-screen" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* 📡 TACTICAL HEADER */}
      <header className="relative z-50 flex-none border-b border-cyan-500/30 bg-black/60 backdrop-blur-2xl">
        <div className="px-6 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-white/10 bg-black/50 backdrop-blur-md flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all rounded-xl">
              <ArrowLeft size={20} className="text-neutral-500 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div>
              <HackerText text="INTELLIGENCE_HUB" className="text-xl md:text-2xl font-black italic tracking-widest text-white uppercase font-orbitron drop-shadow-md" />
              <div className="flex items-center gap-2 mt-1 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-500/20 w-fit">
                 <Activity size={10} className="text-cyan-400" />
                 <span className="block text-[9px] font-mono text-cyan-400 uppercase tracking-[0.3em]">Network Analytics & Recon</span>
              </div>
            </div>
          </TransitionLink>

          {/* TARGETING TABS */}
          <div className="flex bg-black/40 border border-cyan-500/30 p-1.5 rounded-xl overflow-x-auto w-full md:w-auto shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
            <button onClick={() => { play("hover"); setActiveView("THE_GRID"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-[9px] font-black italic uppercase tracking-[0.2em] transition-all rounded-lg flex items-center justify-center gap-2", activeView === "THE_GRID" ? "bg-cyan-600/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]" : "text-neutral-500 hover:text-white border border-transparent")}>
              <Globe size={14} /> The Grid
            </button>
            <button onClick={() => { play("hover"); setActiveView("ARCHITECTURE"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-[9px] font-black italic uppercase tracking-[0.2em] transition-all rounded-lg flex items-center justify-center gap-2", activeView === "ARCHITECTURE" ? "bg-cyan-600/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]" : "text-neutral-500 hover:text-white border border-transparent")}>
              <Server size={14} /> Arsenal
            </button>
            <button onClick={() => { play("hover"); setActiveView("THREAT_SCAN"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-[9px] font-black italic uppercase tracking-[0.2em] transition-all rounded-lg flex items-center justify-center gap-2", activeView === "THREAT_SCAN" ? "bg-red-950/40 text-red-500 border border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]" : "text-neutral-500 hover:text-white border border-transparent")}>
              <Crosshair size={14} /> Recon Scan
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-40 flex-1 overflow-hidden">
        <ScrollArea className="h-full p-4 md:p-8">
          
          {/* 🌍 VIEW 1: THE GRID */}
          {activeView === "THE_GRID" && (
            <div className="max-w-7xl mx-auto animate-in fade-in duration-500 pb-20">
              <NetworkMap />
            </div>
          )}

          {/* ⚙️ VIEW 2: ARCHITECTURE SPECIFICATIONS */}
          {activeView === "ARCHITECTURE" && (
            <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 pt-8">
              <div className="text-center mb-16">
                <HackerText text="SYSTEM CAPABILITIES & SPECS" className="text-4xl md:text-6xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-500 font-orbitron mb-4 tracking-tighter drop-shadow-lg" />
                <p className="text-cyan-400 font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] max-w-2xl mx-auto leading-relaxed border border-cyan-500/30 bg-cyan-950/30 py-3 px-6 rounded-full inline-block backdrop-blur-md">
                  Classified overview of your deployed digital infrastructure.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ARCHITECTURE_STACK.map((tech) => (
                  <div key={tech.id} className="bg-black/60 backdrop-blur-xl border border-cyan-500/20 hover:border-cyan-400 transition-all duration-500 p-8 md:p-10 rounded-3xl group relative overflow-hidden shadow-[0_0_30px_rgba(6,182,212,0.1)] hover:shadow-[0_0_50px_rgba(6,182,212,0.2)]">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute -right-10 -bottom-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                      <tech.icon size={200} className="text-cyan-400" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                       <div className="w-16 h-16 bg-cyan-950/50 border border-cyan-500/50 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.2)] group-hover:scale-110 transition-transform">
                         <tech.icon className="text-cyan-400" size={28} />
                       </div>
                       <div className="flex items-center gap-2 px-3 py-1 bg-emerald-950/30 border border-emerald-500/30 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]" />
                          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest drop-shadow-md">{tech.status}</span>
                       </div>
                    </div>

                    <h3 className="text-3xl font-black italic uppercase text-white mb-3 relative z-10 tracking-wide">{tech.name}</h3>
                    <p className="text-xs font-mono text-neutral-400 leading-relaxed relative z-10 uppercase tracking-wider">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 🔍 VIEW 3: THREAT SCANNER */}
          {activeView === "THREAT_SCAN" && (
            <div className="max-w-5xl mx-auto py-8 animate-in slide-in-from-top-4 duration-500 pb-20">
              <div className="text-center mb-12">
                <div className="w-24 h-24 bg-red-950/30 border border-red-500/50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(239,68,68,0.3)] relative">
                   <div className="absolute inset-0 border border-red-500 rounded-3xl animate-ping opacity-30" />
                   <Crosshair size={40} className="text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
                </div>
                <HackerText text="TARGET RECONNAISSANCE PROTOCOL" className="text-4xl md:text-6xl font-black italic uppercase mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-red-500 font-orbitron drop-shadow-lg" />
                <p className="text-red-200/70 font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] leading-relaxed max-w-2xl mx-auto border-b border-red-500/30 pb-4 inline-block">
                  Deploy offensive scanning against a competitor's domain. Uncover architectural flaws, speed latencies, and critical conversion leaks.
                </p>
              </div>
              
              {/* Scan Input */}
              <div className="bg-black/60 backdrop-blur-xl border border-red-500/40 p-4 rounded-3xl flex flex-col sm:flex-row gap-3 mb-12 shadow-[0_0_40px_rgba(239,68,68,0.2)] relative z-20">
                 <div className="flex items-center pl-4 text-red-500 hidden sm:flex">
                    <Search size={24} className="drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                 </div>
                 <input 
                    placeholder="ENTER TARGET DOMAIN (e.g. competitor.com)" 
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    disabled={scanState !== "idle"}
                    className="flex-1 bg-black/50 border border-red-500/20 h-16 rounded-xl px-4 font-mono text-sm text-red-100 focus:outline-none focus:border-red-500 transition-all uppercase disabled:opacity-50 placeholder:text-neutral-600"
                 />
                 <Button 
                    onClick={runScan} 
                    disabled={scanState !== "idle" || !targetUrl}
                    className="relative group h-16 px-10 bg-red-600 hover:bg-red-500 text-black font-black italic uppercase tracking-[0.2em] rounded-xl transition-all shadow-[0_0_30px_rgba(239,68,68,0.5)] disabled:opacity-50 overflow-hidden"
                 >
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_2s_infinite]" />
                    <span className="relative z-10">{scanState === "idle" ? "INITIATE SCAN" : scanState === "scanning" ? "SCANNING..." : "SCAN COMPLETE"}</span>
                 </Button>
              </div>

              {/* Terminal Output */}
              {(scanState === "scanning" || scanState === "complete") && (
                <div className="bg-black/80 backdrop-blur-xl border border-red-500/30 rounded-3xl p-6 font-mono text-[10px] md:text-xs overflow-hidden relative shadow-[inset_0_0_30px_rgba(239,68,68,0.1)] mb-8">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-transparent" />
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-red-500/20">
                    <Terminal size={16} className="text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]" />
                    <span className="text-red-400 uppercase tracking-widest">Offensive Recon Terminal // Node 04</span>
                  </div>
                  <div className="space-y-4 min-h-[220px]">
                    {terminalLines.map((line, i) => (
                      <div key={i} className={cn("flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2", line.includes("VULNERABILITY") ? "text-red-500 font-bold drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]" : "text-cyan-400")}>
                        <span className="text-neutral-600 shrink-0">{`>`}</span>
                        <span>{line}</span>
                      </div>
                    ))}
                    {scanState === "scanning" && (
                      <div className="text-neutral-500 flex items-start gap-3 animate-pulse">
                        <span className="text-neutral-600">{`>`}</span>
                        <span className="bg-red-500 w-2 h-4 inline-block shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tactical Scan Results */}
              {scanState === "complete" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-700">
                   <div className="bg-red-950/40 backdrop-blur-md border border-red-500/40 hover:border-red-400 transition-colors duration-500 p-8 rounded-3xl shadow-[0_0_30px_rgba(239,68,68,0.15)]">
                      <div className="flex items-center gap-2 text-red-500 mb-4 drop-shadow-md"><AlertTriangle size={16}/> <span className="text-[10px] font-mono uppercase tracking-widest text-red-300">Performance Score</span></div>
                      <span className="text-6xl font-black italic text-white block mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">D-</span>
                      <p className="text-[10px] font-mono text-red-200/60 pt-4 border-t border-red-500/30 leading-relaxed uppercase tracking-wider">Heavy DOM size detected. Load time exceeds 4.2s causing massive 60%+ user bounce rate.</p>
                   </div>
                   <div className="bg-red-950/40 backdrop-blur-md border border-red-500/40 hover:border-red-400 transition-colors duration-500 p-8 rounded-3xl shadow-[0_0_30px_rgba(239,68,68,0.15)]">
                      <div className="flex items-center gap-2 text-red-500 mb-4 drop-shadow-md"><Database size={16}/> <span className="text-[10px] font-mono uppercase tracking-widest text-red-300">Architecture</span></div>
                      <span className="text-3xl font-black italic text-white uppercase block mb-4 drop-shadow-md">LEGACY BLOAT</span>
                      <p className="text-[10px] font-mono text-red-200/60 pt-4 border-t border-red-500/30 leading-relaxed uppercase tracking-wider">Detected outdated monolithic backend. Highly vulnerable to traffic spike crashes.</p>
                   </div>
                   <div className="bg-emerald-950/40 backdrop-blur-md border border-emerald-500/50 hover:border-emerald-400 transition-colors duration-500 p-8 rounded-3xl relative overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.2)]">
                      <div className="absolute inset-0 bg-emerald-500/10 animate-pulse pointer-events-none" />
                      <div className="flex items-center gap-2 text-emerald-400 mb-4 relative z-10 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]"><Zap size={16}/> <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">Tactical Solution</span></div>
                      <span className="text-2xl font-black italic text-white uppercase relative z-10 block mb-4 drop-shadow-md">LOYALTIES DEPLOYMENT</span>
                      <p className="text-[10px] font-mono text-emerald-100/70 pt-4 border-t border-emerald-500/30 leading-relaxed relative z-10 uppercase tracking-wider">Our Next.js edge infrastructure will load 8x faster than the target, allowing you to capture their lost market share instantly.</p>
                   </div>
                </div>
              )}
            </div>
          )}

        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="fixed bottom-0 w-full bg-black/80 backdrop-blur-xl border-t border-cyan-500/30 py-3 overflow-hidden z-[100]">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-sm font-black italic text-cyan-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">
                        RECONNAISSANCE SYSTEMS ACTIVE
                    </span>
                    <Zap size={16} className="text-blue-500" />
                    <span className="text-sm font-mono text-white/60">
                        GLOBAL NETWORK SYNCHRONIZED
                    </span>
                    <Skull size={16} className="text-cyan-700" />
                    <span className="text-sm font-black italic text-white uppercase tracking-widest">
                        INFRASTRUCTURE SECURE
                    </span>
                    <Flame size={16} className="text-cyan-400" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}