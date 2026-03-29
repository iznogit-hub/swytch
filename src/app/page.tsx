"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Home, Search, Library, Plus, Heart, 
  Code2, ExternalLink, ShoppingCart, Clock, 
  ChevronRight, ChevronLeft, Eye, Blocks, X, 
  ShieldCheck, CheckCircle2, Cpu, Layers, 
  Globe, Megaphone, LayoutGrid
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- IMPORT YOUR ACTUAL DATA HERE ---
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

// --- MOCK DEVELOPER DATA (The "Artists") ---
const DEVELOPERS = [
  { id: "loyalties", name: "Loyalties Core", role: "Elite Infrastructure", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400", isVerified: true },
  { id: "void", name: "Void Labs", role: "AI & Automation", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400", isVerified: true },
  { id: "neon", name: "NeonStack", role: "E-Commerce", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400", isVerified: true },
  { id: "creator_os", name: "CreatorOS", role: "Media & Social", image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=400", isVerified: true },
  { id: "syntax", name: "Syntax Mafia", role: "Subculture UI", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400", isVerified: false },
];

export default function WebAppStore() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Track selection for the Right Sidebar (Inspector)
  const [selectedItem, setSelectedItem] = useState<{id: string, type: 'template' | 'marketing'}>({ id: "tech", type: "template" });
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [activeAddons, setActiveAddons] = useState<Set<string>>(new Set());

  // Data Resolution
  const activeData = selectedItem.type === 'template' ? NICHE_DATA[selectedItem.id] : MARKETING_PACKAGES[selectedItem.id];

  // Dynamic Categories from Data
  const categories = useMemo(() => {
    const cats = new Set<string>();
    Object.values(NICHE_DATA).forEach((n: any) => cats.add(n.category.split(' / ')[0]));
    return ["All", "Marketing Protocols", ...Array.from(cats)];
  }, []);

  // Filter Templates based on Sidebar Selection
  const filteredTemplates = useMemo(() => {
    return Object.entries(NICHE_DATA).filter(([id, data]: [string, any]) => {
      const matchesSearch = data.label.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;
      if (activeCategory === "All") return true;
      if (activeCategory === "Marketing Protocols") return false; // Hide templates if marketing is selected
      return data.category.includes(activeCategory);
    });
  }, [activeCategory, searchQuery]);

  // Pricing Logic
  const totalAddonPrice = selectedItem.type === 'template' && activeData.addons 
    ? activeData.addons.reduce((sum: number, addon: any) => activeAddons.has(addon.id) ? sum + addon.price : sum, 0)
    : 0;
  
  const basePrice = selectedItem.type === 'template' ? 499 : activeData.price;

  const toggleAddon = (addonId: string) => {
    setActiveAddons(prev => {
      const next = new Set(prev);
      if (next.has(addonId)) next.delete(addonId);
      else next.add(addonId);
      return next;
    });
  };

  const openInspector = (id: string, type: 'template' | 'marketing', e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedItem({ id, type });
    setActiveAddons(new Set()); 
    setIsInspectorOpen(true);
  };

  return (
    <main className="flex h-screen bg-black text-zinc-400 font-sans overflow-hidden selection:bg-zinc-700 selection:text-white">
      
      {/* ─── LEFT SIDEBAR (THE LIBRARY) ─── */}
      <aside className="w-[280px] flex-col gap-2 p-2 shrink-0 hidden md:flex z-10 bg-black">
        {/* Top Nav Box */}
        <div className="bg-[#121212] rounded-lg p-5 flex flex-col gap-5 border border-zinc-800/50">
          <div className="flex items-center gap-4 text-zinc-400 font-bold cursor-pointer hover:text-white transition-colors">
            <LayoutGrid size={24} className="text-zinc-300" /> <span>Loyalties Core</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400 font-bold cursor-pointer hover:text-white transition-colors">
            <Home size={24} className={activeCategory === "All" ? "text-white" : ""} /> 
            <span className={activeCategory === "All" ? "text-white" : ""}>Home</span>
          </div>
          <div className="flex items-center gap-4 text-zinc-400 font-bold cursor-pointer hover:text-white transition-colors">
            <Search size={24} /> <span>Search</span>
          </div>
        </div>

        {/* Library Box */}
        <div className="bg-[#121212] rounded-lg p-2 flex-1 overflow-y-auto flex flex-col custom-scrollbar border border-zinc-800/50">
          <div className="flex items-center justify-between p-3 mb-2 text-zinc-400">
            <div className="flex items-center gap-2 font-bold cursor-pointer hover:text-white transition-colors">
              <Library size={24} className="text-zinc-300" /> <span>Your Library</span>
            </div>
            <Plus size={20} className="hover:text-white cursor-pointer transition-all hover:bg-zinc-800 rounded-full p-0.5" />
          </div>

          <div className="space-y-1 px-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200",
                  activeCategory === cat ? "bg-zinc-800/80 text-white" : "hover:bg-zinc-800/40 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* ─── MAIN CONTENT AREA ─── */}
      <section className={cn(
        "flex-1 flex flex-col min-w-0 bg-gradient-to-b from-zinc-800/20 to-[#121212] rounded-lg my-2 mr-2 overflow-y-auto relative scroll-smooth custom-scrollbar transition-all duration-500 border border-zinc-800/50",
        isInspectorOpen ? "mr-[340px]" : "" 
      )}>
        
        {/* ─── SPOTIFY TOP NAVBAR ─── */}
        <header className="sticky top-0 z-30 px-6 py-4 flex justify-between items-center bg-[#121212]/90 backdrop-blur-md border-b border-white/5">
          {/* Left Nav Controls */}
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center hover:bg-black transition text-zinc-400 hover:text-white border border-zinc-800">
              <ChevronLeft size={22} />
            </button>
            <button className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center transition text-zinc-600 cursor-not-allowed border border-zinc-800 opacity-50">
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Center Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="w-full relative flex items-center group">
              <Search className="absolute left-3 text-zinc-400 group-focus-within:text-white transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search architectures..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-800 hover:bg-zinc-700/80 focus:bg-zinc-800 text-white text-sm placeholder:text-zinc-400 font-medium rounded-full py-2.5 pl-10 pr-4 outline-none border border-transparent focus:border-zinc-500 transition-all"
              />
            </div>
          </div>

          {/* Right Nav Links */}
          <div className="flex items-center gap-6 text-sm font-bold text-zinc-400">
            <a href="#" className="hover:text-white hover:scale-105 transition-all hidden lg:block">Premium Addons</a>
            <a href="#" className="hover:text-white hover:scale-105 transition-all hidden lg:block">Support</a>
            <a href="#" className="hover:text-white hover:scale-105 transition-all hidden lg:block">Dev Docs</a>
            <div className="h-6 w-px bg-zinc-700 hidden lg:block" />
            <Link href="/auth/login" className="hover:text-white hover:scale-105 transition-all">Log in</Link>
            <Link href="/auth/login" className="bg-zinc-200 text-black px-6 py-2 rounded-full hover:scale-105 transition-transform hover:bg-white shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              Client Portal
            </Link>
          </div>
        </header>

        <div className="p-6 space-y-12 pb-40">
          
          {/* ─── SECTION: WEB APP TEMPLATES (Trending Songs) ─── */}
          {(activeCategory === "All" || activeCategory !== "Marketing Protocols") && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold text-white tracking-tight hover:underline cursor-pointer">
                  {activeCategory === "All" ? "Trending Web Apps" : `${activeCategory} Architectures`}
                </h2>
                <span className="text-xs font-bold text-zinc-400 hover:text-white cursor-pointer uppercase tracking-widest">Show All</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredTemplates.map(([id, niche]: [string, any]) => (
                  <div 
                    key={id}
                    onClick={() => setSelectedItem({ id, type: 'template' })}
                    className={cn(
                      "bg-[#181818] p-4 rounded-xl transition-all duration-300 cursor-pointer group relative border",
                      selectedItem.id === id ? "border-zinc-500 bg-[#222]" : "border-transparent hover:bg-[#282828] hover:border-zinc-800"
                    )}
                  >
                    <div className="relative aspect-square mb-4 shadow-lg rounded-md overflow-hidden bg-zinc-900 border border-white/5">
                      <img 
                        src={niche.imageSrc} 
                        className="w-full h-full object-cover transition duration-500 opacity-80 group-hover:opacity-100 group-hover:scale-105" 
                        alt={niche.label} 
                      />
                      {/* Dark overlay on hover */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* ─── THE NEW GLASSMORPHIC DOCK (3 ICONS) ─── */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/10 p-1.5 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 z-10 shadow-2xl">
                        <Link href={`/niche/${id}/demo`} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors" title="Live Preview">
                          <Eye size={18} />
                        </Link>
                        <button onClick={(e) => openInspector(id, 'template', e)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors border-x border-white/10" title="Inspect Addons">
                          <Blocks size={18} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); setSelectedItem({ id, type: 'template' }); }} className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-200 text-black hover:bg-white transition-colors" title="Buy Template">
                          <ShoppingCart size={18} />
                        </button>
                      </div>

                    </div>
                    
                    <h3 className="text-white font-bold truncate mb-1 text-base group-hover:underline">{niche.label}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-2">{niche.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ─── SECTION: VERIFIED DEVELOPERS (Popular Artists) ─── */}
          {(activeCategory === "All") && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold text-white tracking-tight hover:underline cursor-pointer">Popular Developers</h2>
                <span className="text-xs font-bold text-zinc-400 hover:text-white cursor-pointer uppercase tracking-widest">Show All</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {DEVELOPERS.map((dev) => (
                  <div key={dev.id} className="bg-[#181818] hover:bg-[#282828] p-4 rounded-xl transition-all duration-300 cursor-pointer group relative flex flex-col items-center text-center border border-transparent hover:border-zinc-800">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4 rounded-full overflow-hidden shadow-xl bg-zinc-900 border border-white/5">
                       <img src={dev.image} alt={dev.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
                       <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                       
                       <button className="absolute bottom-2 right-2 w-10 h-10 bg-zinc-200 text-black rounded-full flex items-center justify-center shadow-xl transition-all duration-300 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hover:scale-105 hover:bg-white">
                          <ExternalLink size={18} />
                       </button>
                    </div>
                    <h3 className="text-white font-bold truncate w-full flex items-center justify-center gap-1.5">
                      {dev.name} {dev.isVerified && <CheckCircle2 size={14} className="text-zinc-400" />}
                    </h3>
                    <p className="text-sm text-zinc-400 capitalize">Partner • {dev.role}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ─── SECTION: MARKETING PROTOCOLS (Popular Albums) ─── */}
          {(activeCategory === "All" || activeCategory === "Marketing Protocols") && (
            <section>
              <div className="flex items-end justify-between mb-6">
                <h2 className="text-2xl font-bold text-white tracking-tight hover:underline cursor-pointer">Marketing Protocols</h2>
                <span className="text-xs font-bold text-zinc-400 hover:text-white cursor-pointer uppercase tracking-widest">Includes Free Web App</span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {Object.entries(MARKETING_PACKAGES).map(([id, pkg]: [string, any]) => (
                  <div 
                    key={id}
                    onClick={() => setSelectedItem({ id, type: 'marketing' })}
                    className={cn(
                      "bg-[#181818] p-4 rounded-xl transition-all duration-300 cursor-pointer group relative border",
                      selectedItem.id === id ? "border-zinc-500 bg-[#222]" : "border-transparent hover:bg-[#282828] hover:border-zinc-800"
                    )}
                  >
                    <div className="relative aspect-square mb-4 shadow-lg rounded-md overflow-hidden bg-zinc-900 border border-white/5">
                      <img src={pkg.imageSrc} className="w-full h-full object-cover transition duration-500 opacity-80 group-hover:opacity-100 group-hover:scale-105" alt={pkg.label} />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* ─── 2-ICON DOCK FOR MARKETING ─── */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/10 p-1.5 rounded-full opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 z-10 shadow-2xl">
                        <button onClick={(e) => openInspector(id, 'marketing', e)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20 text-zinc-300 hover:text-white transition-colors" title="Inspect Protocol">
                          <Blocks size={18} />
                        </button>
                        <div className="w-px h-6 bg-white/10 mx-1" />
                        <button onClick={(e) => { e.stopPropagation(); setSelectedItem({ id, type: 'marketing' }); }} className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-200 text-black hover:bg-white transition-colors" title="Buy Protocol">
                          <ShoppingCart size={18} />
                        </button>
                      </div>

                    </div>
                    
                    <h3 className="text-white font-bold truncate mb-1 text-base group-hover:underline">{pkg.label}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-1">{pkg.category}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </section>

      {/* ─── THE APP INSPECTOR (Right Sliding Panel) ─── */}
      <aside className={cn(
        "fixed top-2 right-2 bottom-[96px] w-[340px] bg-[#121212] rounded-lg z-30 transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-2xl flex flex-col border border-zinc-800/50",
        isInspectorOpen ? "translate-x-0" : "translate-x-[120%]"
      )}>
        <div className="p-4 flex justify-between items-center shrink-0 border-b border-white/5">
          <div className="font-bold text-white text-sm hover:underline cursor-pointer">
            {selectedItem.type === 'template' ? activeData.category.split('/')[0] : 'Marketing Package'}
          </div>
          <div className="flex items-center gap-3 text-zinc-400">
             <button onClick={() => setIsInspectorOpen(false)} className="hover:text-white transition-colors bg-zinc-800 p-1.5 rounded-full"><X size={16} /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pt-6 custom-scrollbar space-y-6">
          <div className="w-full aspect-square rounded-lg overflow-hidden relative shadow-xl border border-white/5">
            <img src={activeData.imageSrc} className="w-full h-full object-cover" alt={activeData.label} />
            <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md border border-white/10 px-2 py-1 rounded text-[10px] font-bold text-white">
              ₹{selectedItem.type === 'template' ? '499' : activeData.price.toLocaleString()}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-bold text-white leading-tight hover:underline cursor-pointer">{activeData.label}</h3>
            </div>
            <p className="text-sm text-zinc-400 font-medium">By {selectedItem.type === 'template' ? 'Loyalties Core' : 'Growth Team'}</p>
            <p className="text-sm text-zinc-300 mt-4 leading-relaxed">{activeData.description}</p>
          </div>

          <div className="bg-[#181818] border border-white/5 p-4 rounded-xl space-y-3">
            <h4 className="text-sm font-bold text-white mb-2">Includes</h4>
            <ul className="space-y-2">
              {activeData.features.map((feat: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="text-zinc-500 mt-0.5">•</span> {feat}
                </li>
              ))}
            </ul>
          </div>

          {selectedItem.type === 'template' && activeData.addons && (
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white mb-2 flex items-center justify-between">
                Premium Addons <span className="text-[10px] text-zinc-500 font-mono uppercase">Optional</span>
              </h4>
              <div className="space-y-2">
                {activeData.addons.map((addon: any) => {
                  const isSelected = activeAddons.has(addon.id);
                  return (
                    <div 
                      key={addon.id} 
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        "p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between group",
                        isSelected ? "bg-zinc-800 border-zinc-500" : "bg-[#181818] border-transparent hover:border-zinc-700"
                      )}
                    >
                      <div>
                        <div className={cn("text-sm font-bold transition-colors", isSelected ? "text-white" : "text-zinc-300")}>{addon.name}</div>
                        <div className="text-xs text-zinc-500 mt-0.5">+₹{addon.price.toLocaleString()}</div>
                      </div>
                      <div className={cn("w-5 h-5 rounded-full border flex items-center justify-center transition-all", isSelected ? "bg-zinc-200 border-zinc-200 text-black" : "border-zinc-600")}>
                        {isSelected && <CheckCircle2 size={12} strokeWidth={4} />}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-[#121212] border-t border-zinc-800/80 shrink-0">
           <Link href="/auth/login" className="w-full flex items-center justify-center bg-zinc-200 text-black hover:bg-white font-bold text-sm py-3.5 rounded-full hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.1)]">
             Checkout — ₹{(basePrice + totalAddonPrice).toLocaleString()}
           </Link>
        </div>
      </aside>

      {/* ─── GLOBAL "NOW PLAYING" BAR (THE CHECKOUT TERMINAL) ─── */}
      <footer className="fixed bottom-0 left-0 right-0 h-[90px] bg-black border-t border-zinc-800 px-4 flex items-center justify-between z-50">
        
        {/* Left: Selected Item Info */}
        <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
          <div className="w-14 h-14 bg-zinc-900 rounded-md overflow-hidden relative group cursor-pointer border border-white/5" onClick={(e) => openInspector(selectedItem.id, selectedItem.type, e)}>
            <img src={activeData.imageSrc} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            <div className="absolute top-1 right-1 bg-black/80 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={12} className="text-white" />
            </div>
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-white leading-tight truncate hover:underline cursor-pointer" onClick={(e) => openInspector(selectedItem.id, selectedItem.type, e)}>
              {activeData.label}
            </p>
            <p className="text-xs text-zinc-400 truncate hover:underline cursor-pointer">
              {selectedItem.type === 'template' ? 'Loyalties Core' : 'Growth Team'}
            </p>
          </div>
          <Heart size={16} className="text-zinc-400 hover:text-white cursor-pointer ml-2 shrink-0 transition-colors" />
        </div>

        {/* Center: The Tracker (Spotify Playback styled) */}
        <div className="hidden md:flex flex-col items-center gap-2 w-[40%] max-w-md">
           <div className="flex items-center gap-6 text-zinc-400">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-900 px-3 py-1 rounded-full text-zinc-300 border border-white/5">
                {selectedItem.type === 'template' ? 'Limited Offer Active' : 'S.O.P Protocol'}
              </span>
           </div>
           
           {selectedItem.type === 'template' ? (
             <div className="w-full flex items-center gap-2 text-xs text-zinc-400 font-mono">
                <span>₹499</span>
                <div className="flex-1 h-1 bg-zinc-800 rounded-full relative group cursor-pointer border border-white/5">
                   <div className="absolute top-0 left-0 h-full w-[80%] bg-zinc-300 rounded-full group-hover:bg-white transition-colors shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                </div>
                <span className="line-through">₹{activeData.basePrice.toLocaleString()}</span>
             </div>
           ) : (
             <div className="w-full flex items-center gap-2 text-xs text-zinc-400 font-mono">
                <span>Monthly</span>
                <div className="flex-1 h-1 bg-zinc-800 rounded-full relative border border-white/5">
                   <div className="absolute top-0 left-0 h-full w-full bg-zinc-300 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                </div>
                <span>Retainer</span>
             </div>
           )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-4 w-[30%] min-w-[200px] text-zinc-400">
          {selectedItem.type === 'template' && (
            <Link href={`/niche/${selectedItem.id}/demo`} className="hover:text-white transition-colors p-2" title="Live Demo">
               <Eye size={18} />
            </Link>
          )}
          <div className="hover:text-white transition-colors cursor-pointer p-2" title="Documentation">
            <Code2 size={18} />
          </div>
          <div className="w-px h-6 bg-zinc-700 mx-1" />
          <Link href="/auth/login" className="bg-zinc-200 text-black hover:bg-white text-xs font-bold px-6 py-2.5 rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Proceed
          </Link>
        </div>
      </footer>
    </main>
  );
}