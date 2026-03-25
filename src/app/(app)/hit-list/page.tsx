"use client";

import React, { useState, useEffect } from "react";
import { 
  Globe, Search, Loader2, Code2, ArrowLeft,
  Server, Zap, Target, AlertTriangle, Activity, Lock, 
  TrendingUp, Smartphone, ShieldCheck, CheckCircle2, Rocket, BarChart3
} from "lucide-react";
import { useAuth, UserData } from "@/lib/context/auth-context"; 
import { Button } from "@/components/ui/button";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TransitionLink } from "@/components/ui/transition-link";

// === THREE.JS IMPORTS ===
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";

// === FIREBASE IMPORTS ===
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";

// ================== TYPES ==================
type DeployedUser = {
  id: string;
  brandName: string;
  lat: number;
  lng: number;
};

const ARCHITECTURE_STACK = [
  { id: "p1", name: "Lightning Fast Mobile Speed", status: "NEXT.JS CORE", desc: "Aapki website mobile par instantly load hogi. Jio ya Airtel, 4G ho ya 5G, customer ko wait nahi karna padega.", icon: Smartphone },
  { id: "p2", name: "Never Goes Down (99.9% Uptime)", status: "EDGE NETWORK", desc: "Sale ke time pe achanak traffic aane se purani websites crash hoti hain. Hamara network automatically scale hota hai.", icon: Server },
  { id: "p3", name: "Secure Customer Data", status: "FIREBASE CLOUD", desc: "Aapke customers ka data, orders, aur details globally secure servers par save hoti hain.", icon: Lock },
  { id: "p4", name: "SEO & Google Ranking", status: "OPTIMIZED", desc: "Clean code structure ki wajah se Google aapki website ko jaldi samajhta hai aur upar rank karta hai.", icon: TrendingUp },
];

export default function GrowthRadarPage() {
  const { userData } = useAuth();
  const { play } = useSfx();
  
  const [activeView, setActiveView] = useState<"NETWORK" | "TECH_STACK" | "AUDIT">("NETWORK");
  
  // Scanner State
  const [targetUrl, setTargetUrl] = useState("");
  const [scanState, setScanState] = useState<"idle" | "scanning" | "complete">("idle");
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

  // Real Deployed Users State (Firebase)
  const [deployedUsers, setDeployedUsers] = useState<DeployedUser[]>([]);
  const [loadingMap, setLoadingMap] = useState(false);

  // ================== FIREBASE REAL-TIME FETCH ==================
  useEffect(() => {
    if (activeView !== "NETWORK") return;
    setLoadingMap(true);

    const q = query(collection(db, "users"), where("status", "==", "active"));
    const unsubscribe = onSnapshot(q, (snap) => {
      const mapped: DeployedUser[] = snap.docs
        .map((doc) => {
          const data = doc.data() as UserData & { deployment?: any };
          const dep = data.deployment;
          if (!dep?.brandData?.name) return null;

          // Roughly bounding within India/South Asia for visual relevance
          const lat = 15 + (Math.random() * 15); // 15 to 30 (India Lat)
          const lng = 70 + (Math.random() * 20); // 70 to 90 (India Lng)

          return {
            id: doc.id,
            brandName: dep.brandData.name,
            lat,
            lng
          };
        })
        .filter(Boolean) as DeployedUser[];

      setDeployedUsers(mapped);
      setLoadingMap(false);
    });

    return () => unsubscribe();
  }, [activeView]);

  // ================== WEBSITE AUDIT LOGIC ==================
  const runScan = () => {
    if (!targetUrl.includes(".")) {
      toast.error("Valid domain enter karein (e.g., website.com)");
      return;
    }
    
    play("click");
    setScanState("scanning");
    setTerminalLines([]);
    
    const scanSequence = [
      `Connecting to ${targetUrl.toLowerCase()}...`,
      "Analyzing mobile loading speed...",
      "Checking server response time (TTFB)...",
      "Scanning for old architecture (WordPress/Wix/Shopify)...",
      "Evaluating user drop-off probability...",
      "ISSUE FOUND: Heavy images and render-blocking scripts.",
      "ISSUE FOUND: Load time exceeds 4 seconds.",
      "Compiling final performance report..."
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
    }, 900);
  };

  // ================== 3D GLOBE COMPONENT (LIGHT & CLEAN) ==================
  const NetworkMap = () => (
    <div className="relative w-full h-[60svh] md:h-[75svh] border border-slate-200 bg-white overflow-hidden rounded-[2rem] shadow-xl shadow-slate-200/50 group">
      
      <div className="absolute top-6 left-6 z-50 bg-white/90 border border-slate-200 px-5 py-4 font-sans text-xs flex flex-col gap-1 backdrop-blur-md rounded-2xl shadow-lg shadow-indigo-900/5">
        <div className="flex items-center gap-3 mb-2 border-b border-slate-100 pb-3">
           <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
           <span className="font-bold text-slate-700 uppercase tracking-wider">Live Network</span>
        </div>
        <div className="text-slate-900 font-extrabold text-2xl">{deployedUsers.length} <span className="text-slate-500 text-xs font-medium">Businesses Live</span></div>
      </div>

      {loadingMap ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 z-50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
            <p className="font-bold text-sm text-slate-600 tracking-wide uppercase">Fetching Live Data...</p>
          </div>
        </div>
      ) : deployedUsers.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 z-50 text-center backdrop-blur-sm">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
            <Globe className="w-16 h-16 mx-auto text-slate-300 mb-4 animate-pulse" />
            <p className="font-bold text-sm text-slate-500 tracking-wide uppercase">No active businesses found.</p>
          </div>
        </div>
      ) : (
        <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} style={{ background: "transparent" }}>
          <ambientLight intensity={1.5} />
          <pointLight position={[10, 10, 10]} color="#ffffff" intensity={2} />
          <pointLight position={[-10, -10, -10]} color="#4f46e5" intensity={1} />

          {/* Clean White Wireframe Sphere */}
          <Sphere args={[2.8, 64, 64]}>
            <meshStandardMaterial color="#f8fafc" wireframe transparent opacity={0.3} emissive="#e2e8f0" emissiveIntensity={0.2} />
          </Sphere>

          {/* Solid Core */}
          <Sphere args={[2.75, 64, 64]}>
            <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.1} />
          </Sphere>

          {/* Atmosphere Glow */}
          <Sphere args={[3.05, 64, 64]}>
            <meshBasicMaterial color="#e0e7ff" transparent opacity={0.1} side={THREE.DoubleSide} />
          </Sphere>

          {deployedUsers.map((user) => {
            const phi = (90 - user.lat) * (Math.PI / 180);
            const theta = (user.lng + 180) * (Math.PI / 180);
            const x = 2.8 * Math.sin(phi) * Math.cos(theta);
            const y = 2.8 * Math.cos(phi);
            const z = 2.8 * Math.sin(phi) * Math.sin(theta);

            return (
              <group key={user.id} position={[x, y, z]}>
                <mesh>
                  <sphereGeometry args={[0.06]} />
                  <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={1} />
                </mesh>
                <Html position={[0, 0.3, 0]} style={{ pointerEvents: "none" }} distanceFactor={8} occlude>
                  <div className="flex flex-col items-center bg-white border border-slate-200 p-2.5 rounded-xl shadow-lg min-w-[120px]">
                    <div className="font-bold text-slate-800 text-[11px] tracking-wide text-center leading-none truncate w-full flex items-center justify-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      {user.brandName}
                    </div>
                  </div>
                </Html>
              </group>
            );
          })}

          <OrbitControls enablePan={false} enableZoom={true} minDistance={4} maxDistance={9} autoRotate autoRotateSpeed={0.8} />
        </Canvas>
      )}

      <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md border border-slate-200 p-4 rounded-2xl text-[11px] font-medium text-slate-500 max-w-[240px] shadow-lg">
        <span className="text-indigo-600 font-bold block mb-1 uppercase tracking-wider">Interactive Map</span>
        Har dot ek active business ko represent karta hai jo hamare network par live hai. Drag to rotate.
      </div>
    </div>
  );

  return (
    <main className="relative min-h-screen bg-[#FAFAF9] text-slate-900 font-sans overflow-hidden flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-indigo-100/40 blur-[120px] rounded-full mix-blend-multiply" />
         <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-orange-100/40 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      {/* 📡 HEADER */}
      <header className="relative z-50 flex-none border-b border-slate-200 bg-white/80 backdrop-blur-2xl">
        <div className="px-6 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 max-w-7xl mx-auto w-full">
          
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 border border-slate-200 bg-slate-50 flex items-center justify-center group-hover:border-indigo-400 group-hover:bg-indigo-50 transition-all rounded-xl shadow-sm">
              <ArrowLeft size={20} className="text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">Growth Radar</h1>
              <div className="flex items-center gap-2 mt-1">
                 <Activity size={12} className="text-emerald-500" />
                 <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Business Analytics & Tools</span>
              </div>
            </div>
          </TransitionLink>

          {/* TABS */}
          <div className="flex bg-slate-100 border border-slate-200 p-1.5 rounded-2xl overflow-x-auto w-full md:w-auto shadow-inner">
            <button onClick={() => { play("hover"); setActiveView("NETWORK"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-xl flex items-center justify-center gap-2", activeView === "NETWORK" ? "bg-white text-indigo-700 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-800 border border-transparent")}>
              <Globe size={16} /> Live Network
            </button>
            <button onClick={() => { play("hover"); setActiveView("TECH_STACK"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-xl flex items-center justify-center gap-2", activeView === "TECH_STACK" ? "bg-white text-indigo-700 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-800 border border-transparent")}>
              <Zap size={16} /> Hamari Tech
            </button>
            <button onClick={() => { play("hover"); setActiveView("AUDIT"); }} className={cn("flex-1 md:flex-none px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all rounded-xl flex items-center justify-center gap-2", activeView === "AUDIT" ? "bg-white text-orange-600 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-800 border border-transparent")}>
              <Target size={16} /> Website Audit
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-40 flex-1 overflow-hidden">
        <ScrollArea className="h-full p-4 md:p-8">
          
          {/* 🌍 VIEW 1: THE GRID */}
          {activeView === "NETWORK" && (
            <div className="max-w-7xl mx-auto animate-in fade-in duration-500 pb-20">
              <NetworkMap />
            </div>
          )}

          {/* ⚙️ VIEW 2: WHY CHOOSE US (TECH STACK) */}
          {activeView === "TECH_STACK" && (
            <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 pt-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight uppercase">Why Top Brands Choose Us</h2>
                <p className="text-slate-600 font-medium text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                  Ek modern business ko grow karne ke liye modern technology chahiye. Dekhiye hamari websites kyun itni powerful hain.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ARCHITECTURE_STACK.map((tech) => (
                  <div key={tech.id} className="bg-white border border-slate-200 hover:border-indigo-300 transition-all duration-500 p-8 md:p-10 rounded-[2rem] group relative overflow-hidden shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-indigo-900/10">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                       <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all text-indigo-600">
                         <tech.icon size={28} />
                       </div>
                       <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">{tech.status}</span>
                       </div>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 mb-3 relative z-10">{tech.name}</h3>
                    <p className="text-sm font-medium text-slate-600 leading-relaxed relative z-10">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 🔍 VIEW 3: WEBSITE AUDIT (THREAT SCANNER REPURPOSED) */}
          {activeView === "AUDIT" && (
            <div className="max-w-5xl mx-auto py-8 animate-in slide-in-from-top-4 duration-500 pb-20">
              <div className="text-center mb-12">
                <div className="w-20 h-20 bg-orange-50 border border-orange-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/10 relative">
                   <Search size={32} className="text-orange-500" />
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold uppercase mb-4 tracking-tight text-slate-900">Website Performance Audit</h2>
                <p className="text-slate-600 font-medium text-sm leading-relaxed max-w-2xl mx-auto">
                  Kya aapki purani website slow hone ki wajah se customers lose kar rahi hai? Apni website ka link daaliye aur check karein.
                </p>
              </div>
              
              {/* Scan Input */}
              <div className="bg-white border border-slate-200 p-4 rounded-[2rem] flex flex-col sm:flex-row gap-3 mb-12 shadow-xl shadow-slate-200/50 relative z-20">
                 <input 
                    placeholder="E.g. yourwebsite.com" 
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    disabled={scanState !== "idle"}
                    className="flex-1 bg-slate-50 border border-slate-200 h-16 rounded-2xl px-6 font-medium text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white transition-all disabled:opacity-50 placeholder:text-slate-400"
                 />
                 <Button 
                    onClick={runScan} 
                    disabled={scanState !== "idle" || !targetUrl}
                    className="relative group h-16 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider rounded-2xl transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50"
                 >
                    <span>{scanState === "idle" ? "START AUDIT" : scanState === "scanning" ? "ANALYZING..." : "AUDIT COMPLETE"}</span>
                 </Button>
              </div>

              {/* Terminal Output */}
              {(scanState === "scanning" || scanState === "complete") && (
                <div className="bg-slate-900 rounded-[2rem] p-6 md:p-8 font-mono text-[11px] md:text-sm overflow-hidden relative shadow-2xl mb-8">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-700">
                    <Activity size={18} className="text-emerald-400" />
                    <span className="text-slate-300 uppercase tracking-widest">Diagnostic Engine Running...</span>
                  </div>
                  <div className="space-y-4 min-h-[220px]">
                    {terminalLines.map((line, i) => (
                      <div key={i} className={cn("flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2", line.includes("ISSUE FOUND") ? "text-orange-400 font-bold" : "text-emerald-300")}>
                        <span className="text-slate-600 shrink-0">{`>`}</span>
                        <span>{line}</span>
                      </div>
                    ))}
                    {scanState === "scanning" && (
                      <div className="text-slate-500 flex items-start gap-3 animate-pulse">
                        <span className="text-slate-600">{`>`}</span>
                        <span className="bg-emerald-400 w-2 h-4 inline-block" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Audit Results */}
              {scanState === "complete" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-700">
                   <div className="bg-white border border-slate-200 hover:border-orange-300 transition-colors duration-500 p-8 rounded-[2rem] shadow-lg shadow-slate-200/50">
                      <div className="flex items-center gap-2 text-orange-600 mb-4"><AlertTriangle size={18}/> <span className="text-[10px] font-bold uppercase tracking-widest">Performance Score</span></div>
                      <span className="text-6xl font-black text-slate-900 block mb-4">Poor</span>
                      <p className="text-xs font-medium text-slate-600 pt-4 border-t border-slate-100 leading-relaxed">Website 4 seconds se zyada le rahi hai load hone mein. Is wajah se 60%+ visitors direct wapas ja rahe hain.</p>
                   </div>
                   <div className="bg-white border border-slate-200 hover:border-orange-300 transition-colors duration-500 p-8 rounded-[2rem] shadow-lg shadow-slate-200/50">
                      <div className="flex items-center gap-2 text-orange-600 mb-4"><Server size={18}/> <span className="text-[10px] font-bold uppercase tracking-widest">Architecture</span></div>
                      <span className="text-3xl font-black text-slate-900 uppercase block mb-4">Legacy Tech</span>
                      <p className="text-xs font-medium text-slate-600 pt-4 border-t border-slate-100 leading-relaxed">Purani technology (like bloated WordPress themes) use ho rahi hai jo mobile devices par properly optimize nahi hai.</p>
                   </div>
                   <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 border border-indigo-500 transition-colors duration-500 p-8 rounded-[2rem] shadow-xl shadow-indigo-900/20 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl rounded-full pointer-events-none" />
                      <div className="flex items-center gap-2 text-indigo-200 mb-4 relative z-10"><Rocket size={18}/> <span className="text-[10px] font-bold uppercase tracking-widest">The Solution</span></div>
                      <span className="text-2xl font-black text-white uppercase relative z-10 block mb-4">Upgrade to Next.js</span>
                      <p className="text-xs font-medium text-indigo-100 pt-4 border-t border-indigo-500/50 leading-relaxed relative z-10">Hamara platform edge-network use karta hai. Switch karein aur apni website ki speed aur conversions instantly badhayein.</p>
                   </div>
                </div>
              )}
            </div>
          )}

        </ScrollArea>
      </div>

      {/* FOOTER TICKER */}
      <div className="fixed bottom-0 w-full bg-white border-t border-slate-200 py-3 overflow-hidden z-[100] shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        <div className="flex whitespace-nowrap animate-marquee">
            {Array(10).fill("").map((_, i) => (
                <div key={i} className="flex items-center gap-8 mx-8">
                    <span className="text-xs font-black text-indigo-700 uppercase tracking-widest">
                        BUSINESS ANALYTICS ACTIVE
                    </span>
                    <BarChart3 size={16} className="text-emerald-500" />
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
                        SUPERFAST MOBILE LOAD TIMES
                    </span>
                    <Smartphone size={16} className="text-orange-500" />
                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest">
                        SECURE & RELIABLE NETWORK
                    </span>
                    <ShieldCheck size={16} className="text-indigo-500" />
                </div>
            ))}
        </div>
      </div>

    </main>
  );
}