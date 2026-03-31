"use client";

import React, { useState } from "react";
import { MonitorPlay, Twitch, Youtube, MessageCircle, Gift, ArrowRight, Play, Users, Calendar, Heart, X, ShoppingCart, Zap } from "lucide-react";

export default function NinjaGamingVTuber() {
  const [isLive, setIsLive] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"clips" | "merch" | "schedule">("clips");

  const merchItems = [
    { id: 1, name: "NINJA GAMING Hoodie", price: 1499, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600" },
    { id: 2, name: "BGMI Conqueror Jersey", price: 899, img: "https://images.unsplash.com/photo-1622495546323-5dac33d5c3e3?q=80&w=600" },
    { id: 3, name: "RGB Mousepad - Ninja Logo", price: 599, img: "https://images.unsplash.com/photo-1616588587682-4a8f9c5e6c5f?q=80&w=600" },
    { id: 4, name: "Glow in Dark Gaming Cap", price: 449, img: "https://images.unsplash.com/photo-1588850561409-4e8e2c4b8c3a?q=80&w=600" },
    { id: 5, name: "Chibi VTuber Keychain", price: 299, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a9c?q=80&w=600" },
    { id: 6, name: "Custom LED Nameplate", price: 2199, img: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=600" },
  ];

  const clips = [
    { title: "1v4 Insane Clutch in Conqueror Lobby 🔥", views: "245K", time: "2 hours ago", thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600" },
    { title: "Wiping Whole Squad with Sniper Only!", views: "189K", time: "Yesterday", thumbnail: "https://images.unsplash.com/photo-1551105370-9c2c4e5c4f5f?q=80&w=600" },
    { title: "Funny Moments with Subscribers 😂", views: "98K", time: "3 days ago", thumbnail: "https://images.unsplash.com/photo-1616587226960-4a03badbe8bf?q=80&w=600" },
  ];

  const schedule = [
    { day: "MON", time: "8:00 PM", title: "BGMI Ranked Push + Customs", status: "live" },
    { day: "TUE", time: "9:00 PM", title: "Valorant Unrated Chill Stream", status: "upcoming" },
    { day: "WED", time: "7:30 PM", title: "Subscriber Games Night", status: "upcoming" },
    { day: "THU", time: "8:00 PM", title: "BGMI New Update Reaction", status: "upcoming" },
    { day: "FRI", time: "10:00 PM", title: "Late Night Horror Game", status: "upcoming" },
  ];

  const addToCart = (item: any) => {
    setCartItems([...cartItems, { ...item, cartId: Date.now() }]);
    setCartOpen(true);
  };

  const removeFromCart = (cartId: number) => {
    setCartItems(cartItems.filter(i => i.cartId !== cartId));
  };

  return (
    <div className="min-h-screen bg-[#0a0719] text-white font-sans selection:bg-fuchsia-500 selection:text-black overflow-x-hidden">
      
      {/* GLITCHY TOP NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex justify-between items-center bg-[#0a0719]/95 backdrop-blur-xl border-b border-fuchsia-500/30">
        <div className="flex items-center gap-4">
          <div className="text-3xl font-black tracking-[-2px] uppercase flex items-center">
            NINJA<span className="text-fuchsia-500">GAMING</span>
          </div>
          <div className="px-3 py-1 text-[10px] font-bold bg-red-600 rounded-full flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-white rounded-full" /> LIVE
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#live" className="hover:text-fuchsia-400 transition-colors">LIVE STREAM</a>
          <a href="#clips" className="hover:text-fuchsia-400 transition-colors">CLIPS</a>
          <a href="#merch" className="hover:text-fuchsia-400 transition-colors">MERCH</a>
          <a href="#community" className="hover:text-fuchsia-400 transition-colors">COMMUNITY</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-fuchsia-600 hover:bg-white hover:text-black px-6 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(217,70,239,0.5)]">
            SUPERCHAT
          </button>
          <button 
            onClick={() => setCartOpen(true)}
            className="relative px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-2xl transition-all"
          >
            <ShoppingCart size={20} />
            {cartItems.length > 0 && (
              <div className="absolute -top-1 -right-1 bg-fuchsia-500 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.length}
              </div>
            )}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="live" className="min-h-screen pt-20 flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(at_center,#4c1d95_0%,transparent_70%)] opacity-40" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-black/60 border border-fuchsia-500 rounded-3xl text-sm font-bold">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
              LIVE RIGHT NOW — CONQUEROR LOBBY PUSH
            </div>

            <h1 className="text-6xl md:text-[92px] font-black tracking-tighter leading-none uppercase">
              BOSS <span className="text-fuchsia-500">LEVEL</span><br />
              LOADING...
            </h1>

            <p className="text-xl text-indigo-200 max-w-lg">
              Daily BGMI customs, PC games, aur mast clutches. Stream pe aao, baat karo, aur squad mein join ho jao bhai!
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="flex-1 sm:flex-none h-16 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-white hover:to-white hover:text-black font-black text-lg rounded-3xl transition-all flex items-center justify-center gap-3 shadow-xl">
                <Play size={28} className="fill-white" /> WATCH LIVE
              </button>
              <button className="flex-1 sm:flex-none h-16 border-2 border-white/60 hover:border-white font-black text-lg rounded-3xl transition-all">
                <Twitch className="inline mr-3" /> TWITCH
              </button>
            </div>

            <div className="flex items-center gap-8 text-sm">
              <div><span className="text-3xl font-black text-fuchsia-400">1.4M</span> <span className="text-white/60">SUBSCRIBERS</span></div>
              <div><span className="text-3xl font-black text-fuchsia-400">92K</span> <span className="text-white/60">WATCHING NOW</span></div>
            </div>
          </div>

          {/* Live Stream Preview */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-fuchsia-500 via-purple-600 to-indigo-500 blur-3xl opacity-30 group-hover:opacity-50 transition-all rounded-[3rem]" />
            
            <div className="relative rounded-3xl overflow-hidden border-4 border-fuchsia-500 shadow-2xl bg-black aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200" 
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" 
                alt="Live Stream" 
              />
              
              <div className="absolute top-4 left-4 bg-black/80 text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-mono">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> LIVE
              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/90 to-transparent p-8">
                <div className="font-black text-2xl mb-2">NINJA vs 1v4 Clutch 🔥</div>
                <div className="text-fuchsia-400 text-sm font-medium">Chill Stream • BGMI India</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TABS SECTION */}
      <div className="border-t border-b border-white/10 bg-black/40 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 flex">
          {["clips", "merch", "schedule"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-6 text-center font-black uppercase tracking-widest text-sm transition-all border-b-4 ${activeTab === tab ? "border-fuchsia-500 text-white" : "border-transparent text-white/40 hover:text-white/70"}`}
            >
              {tab === "clips" && "LATEST CLIPS"}
              {tab === "merch" && "MERCH DROP"}
              {tab === "schedule" && "STREAM SCHEDULE"}
            </button>
          ))}
        </div>
      </div>

      {/* CLIPS SECTION */}
      {activeTab === "clips" && (
        <section id="clips" className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clips.map((clip, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl aspect-video mb-4 border border-white/10">
                  <img src={clip.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex items-end p-6">
                    <Play className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/80 group-hover:scale-125 transition-transform" size={52} />
                  </div>
                </div>
                <div className="font-bold text-lg leading-tight">{clip.title}</div>
                <div className="text-xs text-white/50 mt-1">{clip.views} views • {clip.time}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MERCH SECTION */}
      {activeTab === "merch" && (
        <section id="merch" className="py-20 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-fuchsia-500 font-black text-sm tracking-[4px]">FRESH DROP</div>
            <h2 className="text-5xl font-black">NINJA MERCH 2026</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {merchItems.map(item => (
              <div key={item.id} className="group bg-[#1a1433] border border-white/10 rounded-3xl overflow-hidden hover:border-fuchsia-500 transition-all">
                <div className="aspect-square overflow-hidden">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="font-bold text-xl mb-3">{item.name}</div>
                  <div className="flex justify-between items-center">
                    <div className="text-3xl font-black text-fuchsia-400">₹{item.price}</div>
                    <button 
                      onClick={() => addToCart(item)}
                      className="bg-fuchsia-600 hover:bg-white hover:text-black px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
                    >
                      ADD TO BAG
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SCHEDULE SECTION */}
      {activeTab === "schedule" && (
        <section className="py-20 px-6 max-w-4xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-12">THIS WEEK KA PLAN</h2>
          <div className="space-y-4">
            {schedule.map((slot, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-8 flex items-center justify-between hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-8">
                  <div className="text-5xl font-black text-fuchsia-400 w-20">{slot.day}</div>
                  <div>
                    <div className="font-mono text-sm text-white/60">{slot.time}</div>
                    <div className="text-2xl font-bold">{slot.title}</div>
                  </div>
                </div>
                
                <div className={`px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest ${slot.status === 'live' ? 'bg-red-500' : 'bg-white/10'}`}>
                  {slot.status === 'live' ? '🔴 GOING LIVE' : 'UPCOMING'}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* COMMUNITY SECTION */}
      <section id="community" className="py-24 bg-gradient-to-b from-transparent via-purple-950/30 to-transparent">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div className="bg-[#1f1638] border border-indigo-500/30 rounded-3xl p-12 flex flex-col items-center text-center hover:border-indigo-400 transition-colors">
            <Users size={72} className="text-indigo-400 mb-8" />
            <h3 className="text-4xl font-black mb-4">JOIN THE SQUAD</h3>
            <p className="text-indigo-200 max-w-xs mb-10">
              Daily tournaments, giveaway, aur full masti Discord pe. Apna gaming family join karo bhai!
            </p>
            <button className="bg-indigo-600 hover:bg-white hover:text-black px-12 py-6 rounded-3xl font-black text-lg w-full transition-all">
              JOIN DISCORD → 84K+ MEMBERS
            </button>
          </div>

          <div className="bg-[#2a0f22] border border-fuchsia-500/30 rounded-3xl p-12 flex flex-col items-center text-center hover:border-fuchsia-400 transition-colors">
            <Gift size={72} className="text-fuchsia-400 mb-8" />
            <h3 className="text-4xl font-black mb-4">SUPPORT KARDO YAAR</h3>
            <p className="text-fuchsia-200 max-w-xs mb-10">
              Membership leke exclusive emotes, badges aur early access paao. Stream ko aur bada banane mein madad karo!
            </p>
            <button className="bg-fuchsia-600 hover:bg-white hover:text-black px-12 py-6 rounded-3xl font-black text-lg w-full transition-all flex items-center justify-center gap-3">
              BECOME MEMBER <Heart className="fill-white" />
            </button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="py-32 text-center border-t border-white/10">
        <div className="text-6xl font-black mb-6">READY TO LEVEL UP?</div>
        <p className="text-2xl text-white/70 mb-12">Abhi subscribe karo aur mat miss karo next insane stream!</p>
        
        <button className="text-3xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-20 py-8 rounded-3xl font-black tracking-widest hover:scale-105 active:scale-95 transition-transform">
          SUBSCRIBE ON YOUTUBE
        </button>
      </div>

      {/* CART MODAL */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4">
          <div className="bg-[#140d26] border border-fuchsia-500 max-w-lg w-full rounded-3xl overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-white/10">
              <div className="text-3xl font-black">YOUR BAG 🛍️</div>
              <X size={32} className="cursor-pointer" onClick={() => setCartOpen(false)} />
            </div>

            <div className="p-8 max-h-[60vh] overflow-auto">
              {cartItems.length === 0 ? (
                <div className="py-20 text-center text-2xl font-medium text-white/50">Bag khali hai... kuch toh daal do bhai!</div>
              ) : (
                cartItems.map(item => (
                  <div key={item.cartId} className="flex gap-6 mb-8 last:mb-0">
                    <img src={item.img} className="w-24 h-24 object-cover rounded-2xl" />
                    <div className="flex-1">
                      <div className="font-bold text-xl">{item.name}</div>
                      <div className="text-3xl font-black text-fuchsia-400">₹{item.price}</div>
                      <button onClick={() => removeFromCart(item.cartId)} className="text-red-400 text-sm mt-3 hover:underline">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-8 border-t border-white/10 bg-black/40">
                <div className="flex justify-between text-4xl font-black mb-8">
                  <span>TOTAL</span>
                  <span>₹{cartItems.reduce((a, c) => a + c.price, 0)}</span>
                </div>
                <button className="w-full py-8 bg-white text-black font-black text-2xl rounded-3xl hover:bg-fuchsia-500 hover:text-white transition-all">
                  PROCEED TO CHECKOUT
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}