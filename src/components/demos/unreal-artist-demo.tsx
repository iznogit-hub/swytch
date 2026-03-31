"use client";

import React from "react";
import { Box, Play, Layers, Monitor, Scissors, ArrowRight, CheckCircle2, Star, Users, Clock, Award, Sparkles, Film, Gamepad2, Youtube, Camera, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UnrealArtistDemo() {
  return (
    <div className="min-h-screen bg-[#020202] text-blue-50 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center bg-transparent border-b border-blue-500/10 backdrop-blur-md">
        <div className="text-2xl font-black tracking-widest uppercase font-mono text-blue-500 flex items-center gap-2">
          <Box size={28} className="animate-pulse" /> 
          V-SYNC <span className="text-white">STUDIOS</span>
          <span className="text-[10px] bg-blue-600 text-white px-2 py-px rounded ml-2 font-sans tracking-normal">INDIA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
          <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="#process" className="hover:text-blue-400 transition-colors">Kaise Kaam Karta Hai</a>
          <a href="#clients" className="hover:text-blue-400 transition-colors">Desi Clients</a>
          <a href="#whyus" className="hover:text-blue-400 transition-colors">Why V-Sync</a>
        </div>

        <button 
          className="border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-400 font-bold px-8 py-3 rounded-3xl text-xs uppercase tracking-[1px] flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] group"
        >
          <span>Commission Kaam Karo</span>
          <ArrowRight size={14} className="group-active:translate-x-1 transition" />
        </button>

        {/* Mobile menu hint */}
        <div className="md:hidden text-blue-400 text-xl">☰</div>
      </nav>

      {/* HERO - Expanded 5x more detailed for Indian crowd */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative pt-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-blue-600/10 blur-[180px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.06)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
        
        {/* Floating desi elements */}
        <div className="absolute top-20 right-10 text-blue-400/20 text-8xl rotate-12 font-black font-mono hidden xl:block">🇮🇳</div>
        <div className="absolute bottom-32 left-12 text-blue-400/20 text-7xl -rotate-12 font-black font-mono hidden xl:block">UNREAL</div>

        <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
          
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-900/30 border border-blue-500/30 text-blue-400 rounded-3xl text-xs font-bold uppercase tracking-widest shadow-inner mb-8">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-400"></span>
            </span>
            FREELANCE OPEN • DELHI • MUMBAI • BANGALORE
          </div>
          
          <h1 className="text-5xl md:text-[7.5rem] lg:text-[9rem] font-black tracking-[-4px] uppercase leading-[0.82] text-white drop-shadow-[0_0_60px_rgba(37,99,235,0.4)]">
            VIRTUAL<br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 via-cyan-300 to-blue-700">REALITY</span>
            <span className="text-4xl md:text-6xl align-super ml-4 text-blue-400 font-mono text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-transparent">🇮🇳</span>
          </h1>
          
          <p className="mt-6 text-lg md:text-2xl text-blue-100/80 max-w-3xl font-medium leading-tight tracking-wide">
            High-end VFX, 3D Rendering, aur commercial video editing. 
            <span className="text-blue-400">Unreal Engine 5</span> aur <span className="text-blue-400">Premiere Pro</span> se bani mind-blowing visuals jo Bollywood, YouTube, OTT aur Indian game devs ke liye perfect hain. 
            <span className="block mt-3 text-blue-300">Desi stories ko global level ka look do – sirf 7 din mein!</span>
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 text-xs font-mono uppercase bg-white/5 border border-white/10 rounded-3xl px-8 py-4">
            <div className="flex items-center gap-1.5"><Zap size={14} /> Real-time Ray Tracing</div>
            <div className="flex items-center gap-1.5"><Sparkles size={14} /> Nanite + Lumen</div>
            <div className="flex items-center gap-1.5"><Film size={14} /> 8K Export</div>
            <div className="flex items-center gap-1.5"><Gamepad2 size={14} /> Metahuman Ready</div>
            <div className="flex items-center gap-1.5"><Youtube size={14} /> Reels + Shorts Optimized</div>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row gap-8 items-center w-full max-w-md sm:max-w-none justify-center">
            
            {/* Primary CTA */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-2 pr-8 rounded-3xl hover:bg-white/10 transition-all cursor-pointer group w-full sm:w-auto">
              <button className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white group-active:scale-95 transition-all shadow-[0_0_40px_rgba(37,99,235,0.6)]">
                <Play size={28} className="ml-1 fill-white" />
              </button>
              <div>
                <div className="text-xs font-black font-mono text-blue-400 tracking-[2px]">SHOWREEL 2026</div>
                <div className="text-white font-bold text-lg leading-none">4K Unreal India Demo<br/>Dekho abhi!</div>
              </div>
            </div>

            {/* Secondary CTA */}
            <a href="#portfolio" 
               className="flex items-center justify-center gap-3 border-2 border-blue-400/70 text-blue-400 hover:bg-blue-400 hover:text-white px-10 py-6 rounded-3xl font-bold uppercase text-sm tracking-widest transition-all group">
              <span>Recent Desi Projects</span>
              <ArrowRight size={22} className="group-hover:translate-x-2 transition" />
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-20 text-blue-400/60 text-xs flex flex-wrap justify-center items-center gap-x-8 gap-y-2 font-mono">
            <div className="flex items-center gap-2"><CheckCircle2 size={16} /> 47+ Projects Delivered</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} /> 100% Indian Clients</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} /> 24×7 IST Support</div>
            <div className="flex items-center gap-2"><CheckCircle2 size={16} /> Starting @ ₹45,000 only</div>
          </div>

          {/* Bottom tech strip */}
          <div className="mt-24 pt-8 border-t border-blue-900/30 w-full max-w-5xl flex flex-wrap justify-center gap-x-12 gap-y-4 text-xs font-black font-mono uppercase tracking-[1.5px] text-blue-400/70">
            <div className="flex items-center gap-3"><span className="text-blue-500">MAYA</span> + ZBrush</div>
            <div className="flex items-center gap-3"><span className="text-blue-500">BLENDER</span> + Houdini</div>
            <div className="flex items-center gap-3"><span className="text-blue-500">UNREAL ENGINE 5.4</span></div>
            <div className="flex items-center gap-3"><span className="text-blue-500">PREMIERE + AFTER EFFECTS</span></div>
            <div className="flex items-center gap-3"><span className="text-blue-500">NUKE</span> + Davinci Resolve</div>
            <div className="flex items-center gap-3"><span className="text-blue-500">SUBSTANCE 3D</span></div>
          </div>
        </div>
      </section>

      {/* STATS BAR - New section for Indian crowd */}
      <section className="bg-[#05050A] py-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-black text-blue-400">142</div>
            <div className="text-blue-100/70 text-sm uppercase tracking-widest mt-1">Projects Banaye India Mein</div>
            <div className="text-xs text-blue-400/60">Bollywood se leke Indie Games tak</div>
          </div>
          <div>
            <div className="text-5xl font-black text-blue-400">28</div>
            <div className="text-blue-100/70 text-sm uppercase tracking-widest mt-1">YouTube Millionaires</div>
            <div className="text-xs text-blue-400/60">Reels + Shorts VFX ke liye</div>
          </div>
          <div>
            <div className="text-5xl font-black text-blue-400">9.8</div>
            <div className="text-blue-100/70 text-sm uppercase tracking-widest mt-1">Average Rating</div>
            <div className="flex justify-center gap-1 text-amber-400"><Star /><Star /><Star /><Star /><Star /></div>
          </div>
          <div>
            <div className="text-5xl font-black text-blue-400">14 DAYS</div>
            <div className="text-blue-100/70 text-sm uppercase tracking-widest mt-1">Average Delivery</div>
            <div className="text-xs text-blue-400/60">Fastest in Desi VFX market</div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO GRID - Expanded to 9 items, super detailed */}
      <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">Recent Desi Renders</h2>
            <p className="text-blue-300 text-lg mt-2">Jo projects India ke creators ko de rakhe hain 🔥</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold uppercase border border-blue-500/30 px-6 py-3 rounded-3xl hover:bg-blue-500 hover:text-white">
            Full Portfolio Dekho <ArrowRight size={18} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { t: "Mumbai Cyberpunk 2077 Night", c: "Environment + Unreal 5 Lighting", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe" },
            { t: "Hanuman Ji Epic Battle Scene", c: "Mythology VFX for OTT", img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96" },
            { t: "Startup Product Launch Reel", c: "3D Motion Graphics + Premiere", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64" },
            { t: "Delhi Metro Futuristic Chase", c: "Cinematic VFX for Short Film", img: "https://images.unsplash.com/photo-1518709268805-4e9042af2176" },
            { t: "Indian Wedding 3D Invitation", c: "Metahuman + Unreal Animation", img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92" },
            { t: "Cricket World Cup Stadium VFX", c: "Sports Broadcast Graphics", img: "https://images.unsplash.com/photo-1622473596135-2c2d5a1c5f0c" },
            { t: "Village to City Transformation", c: "Time-lapse CGI for Documentary", img: "https://images.unsplash.com/photo-1585208798174-6cedd78e0198" },
            { t: "Fashion Brand 8K Commercial", c: "Cloth Simulation + Lighting", img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13" },
            { t: "Ghost Stories Horror Trailer", c: "Horror VFX + Sound Design", img: "https://images.unsplash.com/photo-1633613286991-441a5c7c0c9a" }
          ].map((item, i) => (
            <div key={i} className="group relative bg-[#0a0a14] rounded-3xl overflow-hidden border border-blue-900/30 hover:border-blue-400 transition-all duration-500 hover:-translate-y-3 shadow-2xl">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={`${item.img}?q=80&w=800&auto=format&fit=crop&sig=${i+100}`} 
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-all duration-700" 
                  alt={item.t} 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                <div className="absolute top-4 right-4 bg-black/70 text-[10px] font-mono px-3 py-1 rounded-2xl backdrop-blur-md">
                  {i + 1}K VIEWS
                </div>
              </div>
              <div className="p-8">
                <div className="text-blue-400 text-xs font-mono tracking-[1px] mb-1">{item.c}</div>
                <h3 className="text-2xl font-black text-white leading-none mb-3">{item.t}</h3>
                <p className="text-blue-100/60 text-sm">Client: Indian creator • Delivered in 9 days • Unreal Engine 5.4</p>
                
                <div className="mt-6 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 size={14} /> Approved by Director
                  </div>
                  <div className="text-blue-400 font-medium">WATCH BEHIND THE SCENES →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES - Expanded to 6 detailed cards with Hinglish */}
      <section id="services" className="py-24 px-6 bg-[#05050A] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Services Jo Aapke Project Ko Next Level Pe Le Jayenge</h2>
            <p className="text-blue-300 max-w-xl mx-auto mt-4">Har service 100% customised hai Indian creators, brands aur filmmakers ke liye.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-[#0a0a14] p-8 rounded-3xl border border-white/10 hover:border-blue-500 group">
              <Layers className="text-blue-500 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">3D Modeling &amp; Texturing</h3>
              <p className="text-neutral-400 leading-relaxed">High-poly assets, realistic environments, characters aur props. Maya, Blender aur Substance Painter se banaye jaate hain – perfect for games, ads aur metaverse.</p>
              <div className="mt-8 text-xs flex flex-wrap gap-2">
                <span className="bg-blue-900/30 px-4 py-2 rounded-2xl">Nanite Ready</span>
                <span className="bg-blue-900/30 px-4 py-2 rounded-2xl">PBR Textures</span>
                <span className="bg-blue-900/30 px-4 py-2 rounded-2xl">Metahuman Integration</span>
              </div>
            </div>

            {/* Service 2 - Highlighted */}
            <div className="bg-gradient-to-br from-blue-900/50 to-[#0a0a14] p-8 rounded-3xl border border-blue-400/60 shadow-[0_0_40px_rgba(37,99,235,0.2)] md:-translate-y-6">
              <Monitor className="text-cyan-400 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">VFX &amp; Compositing</h3>
              <p className="text-blue-100 leading-relaxed">Green screen se CGI tak – explosions, magic, weather effects, particle systems. Nuke + Unreal se aise visuals jo audience ko shock kar de.</p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400" size={18} /> Bollywood level particle FX</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400" size={18} /> Realistic fire + smoke</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400" size={18} /> 360° VR ready VFX</li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-[#0a0a14] p-8 rounded-3xl border border-white/10 hover:border-blue-500 group">
              <Scissors className="text-blue-500 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">Video Editing + Color Grading</h3>
              <p className="text-neutral-400 leading-relaxed">YouTube videos, documentary, ad films, music videos – Premiere Pro + DaVinci se crisp cuts aur cinematic color jo Indian skin tone ko perfect highlight kare.</p>
            </div>

            {/* Service 4 */}
            <div className="bg-[#0a0a14] p-8 rounded-3xl border border-white/10 hover:border-blue-500 group">
              <Film className="text-blue-500 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">Motion Graphics &amp; Titles</h3>
              <p className="text-neutral-400 leading-relaxed">After Effects se 3D titles, lower thirds, explainer animations aur kinetic typography jo aapke brand ko premium feel de.</p>
            </div>

            {/* Service 5 */}
            <div className="bg-[#0a0a14] p-8 rounded-3xl border border-white/10 hover:border-blue-500 group">
              <Gamepad2 className="text-blue-500 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">Unreal Engine Game Cinematics</h3>
              <p className="text-neutral-400 leading-relaxed">Indian mythology based cinematics, cutscenes aur in-game trailers. Lumen lighting + Chaos physics se next-gen feel.</p>
            </div>

            {/* Service 6 */}
            <div className="bg-[#0a0a14] p-8 rounded-3xl border border-white/10 hover:border-blue-500 group">
              <Camera className="text-blue-500 mb-6" size={42} />
              <h3 className="text-3xl font-black text-white mb-4">Live Action + CGI Hybrid</h3>
              <p className="text-neutral-400 leading-relaxed">Real footage ko Unreal mein integrate karke hybrid shots banaye – budget friendly Hollywood look Indian pocket ke hisaab se.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS - New detailed section */}
      <section id="process" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black uppercase text-center mb-16">4 Simple Steps Mein Kaam Complete</h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">1</div>
            <h4 className="font-black text-2xl mb-3">Brief Share Karo</h4>
            <p className="text-blue-200/70">Aapka idea, reference, moodboard aur budget batao – WhatsApp ya call pe bhi chalega.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">2</div>
            <h4 className="font-black text-2xl mb-3">Concept + Storyboard</h4>
            <p className="text-blue-200/70">48 ghante mein first look + low-res preview. Feedback lo aur changes karwao – unlimited.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">3</div>
            <h4 className="font-black text-2xl mb-3">High Quality Render</h4>
            <p className="text-blue-200/70">Unreal 5 + Nuke se final 4K/8K files. Daily updates on Drive.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 flex items-center justify-center text-3xl mb-6">4</div>
            <h4 className="font-black text-2xl mb-3">Delivery + Revisions</h4>
            <p className="text-blue-200/70">Source files + project file saath mein. 3 free major revisions guaranteed.</p>
          </div>
        </div>
      </section>

      {/* WHY US - Tailored for Indian crowd */}
      <section id="whyus" className="py-24 px-6 bg-gradient-to-b from-[#05050A] to-[#020202]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7">
            <h2 className="text-5xl font-black uppercase leading-none">Kyuki hum sirf VFX nahi, <span className="text-blue-400">Desi Dream</span> ko visual dete hain</h2>
            <div className="mt-12 space-y-8">
              <div className="flex gap-6">
                <Award size={52} className="text-blue-400 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-semibold">Budget Friendly</h4>
                  <p className="text-blue-100/70">Hollywood quality at 1/5th the price – specially for Indian startups, indie filmmakers aur YouTubers.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <Clock size={52} className="text-blue-400 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-semibold">Lightning Fast Turnaround</h4>
                  <p className="text-blue-100/70">IST time zone mein 24×7 team – aap raat ko brief bhejo, subah update ready.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <Users size={52} className="text-blue-400 flex-shrink-0" />
                <div>
                  <h4 className="text-2xl font-semibold">Desi Understanding</h4>
                  <p className="text-blue-100/70">Hum jaante hain Indian skin tones, festivals, mythology aur cultural nuances – visuals authentic lagenge.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-5 bg-[#0a0a14] rounded-3xl p-8 border border-blue-500/20">
            <div className="text-blue-400 font-mono text-sm mb-6">CLIENT LOVE NOTE</div>
            <p className="text-2xl leading-tight font-medium">"V-Sync ne mere short film ko Cannes level ka look diya. Unreal se jo magic banaya woh dekh ke goosebumps aaye. Best investment for any Indian creator!"</p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-300 rounded-2xl"></div>
              <div>
                <div className="font-bold">Rohan Sharma</div>
                <div className="text-xs text-blue-400">Director • Mumbai • 4 projects done</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - More Indian voices */}
      <section id="clients" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="uppercase text-3xl font-black text-center mb-16">Kya Kehte Hain Hamare Desi Clients</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#0a0a14] p-8 rounded-3xl">
            <div className="flex mb-6">★★★★★</div>
            <p className="text-lg">"Mere YouTube channel ke liye 12 reels banaye – views double ho gaye! Color grading aur VFX insane the. Highly recommend karte hain sabko."</p>
            <div className="mt-10 text-sm font-mono">— @TechWithAarav • 2.3M subs • Bangalore</div>
          </div>
          <div className="bg-[#0a0a14] p-8 rounded-3xl">
            <div className="flex mb-6">★★★★☆</div>
            <p className="text-lg">"Hanuman mythology project ke liye VFX aur 3D assets. Team ne mythology ko modern twist diya – producer bahut khush!"</p>
            <div className="mt-10 text-sm font-mono">— Rajesh Kulkarni • Producer • Mythic Films • Pune</div>
          </div>
          <div className="bg-[#0a0a14] p-8 rounded-3xl">
            <div className="flex mb-6">★★★★★</div>
            <p className="text-lg">"Startup ke product commercial mein Unreal lighting ne magic kar diya. Client ne 3x budget approve kar diya after seeing the final cut!"</p>
            <div className="mt-10 text-sm font-mono">— Priya Menon • Founder • Glowify • Hyderabad</div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-blue-600 py-16 text-center text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-black uppercase mb-4">Abhi Apna Next Big Visual Project Start Karo</h2>
          <p className="text-blue-100 text-xl mb-10">DM karo ya call karo – first consultation bilkul free hai!</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-700 font-bold uppercase tracking-widest px-12 py-7 rounded-3xl text-xl flex items-center justify-center gap-4 hover:scale-105 transition">
              WhatsApp Pe Baat Karein 
              <span className="text-3xl">📲</span>
            </button>
            <button className="border-2 border-white text-white font-bold uppercase tracking-widest px-12 py-7 rounded-3xl text-xl hover:bg-white/10 transition">
              Email Bhejo – hello@vsyncstudios.in
            </button>
          </div>
          
          <p className="text-xs mt-12 text-blue-200/70">Based in Delhi • Serving entire India + Global clients</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 px-6 text-xs font-mono text-blue-400/60">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-y-8">
          <div>
            <div className="flex items-center gap-2 text-white text-xl mb-4">
              <Box /> V-SYNC STUDIOS
            </div>
            <p className="leading-relaxed">Making Indian stories look unreal since 2023.</p>
          </div>
          <div>
            <div className="uppercase mb-4">Quick Links</div>
            <div className="space-y-2">Portfolio • Services • Process • Contact</div>
          </div>
          <div>
            <div className="uppercase mb-4">Tech Stack</div>
            <div className="space-y-2">Unreal Engine 5 • Maya • Nuke • Premiere Pro</div>
          </div>
          <div>
            <div className="uppercase mb-4">Follow on</div>
            <div className="flex gap-4 text-xl">📸 Instagram • 𝕏 Twitter • YouTube</div>
          </div>
          <div className="col-span-2 md:col-span-1 text-right">
            <div className="text-white">© 2026 V-Sync Studios Pvt Ltd</div>
            <div className="mt-8">Made with ❤️ for Indian creators</div>
          </div>
        </div>
      </footer>
    </div>
  );
}