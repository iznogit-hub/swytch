"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Plus, Heart, MapPin, Clock, Star, Zap, Gift, Truck, Leaf, Users } from "lucide-react";

export default function ExpandedBobaDemo() {
  const [activeCategory, setActiveCategory] = useState<"matcha" | "boba" | "cloud" | "seasonal">("matcha");
  const [liveOrders, setLiveOrders] = useState(87);
  const [selectedDrink, setSelectedDrink] = useState<any>(null);

  // Live order counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveOrders(prev => prev + Math.floor(Math.random() * 4) + 1);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const menuItems = {
    matcha: [
      { name: "Ceremonial Matcha", desc: "Stone-ground Japanese matcha + oat milk", price: 280, icon: "🍵", color: "bg-[#e2efda]" },
      { name: "Strawberry Matcha", desc: "Fresh strawberries + ceremonial matcha", price: 320, icon: "🍓", color: "bg-[#ffe4e1]" },
      { name: "Dirty Matcha", desc: "Espresso shot + matcha latte", price: 310, icon: "☕", color: "bg-[#f5e8d3]" }
    ],
    boba: [
      { name: "Brown Sugar Boba", desc: "Slow-cooked pearls in tiger syrup", price: 290, icon: "🧋", color: "bg-[#ffedd5]" },
      { name: "Taro Boba", desc: "Purple yam + fresh boba pearls", price: 270, icon: "🍠", color: "bg-[#f3e8ff]" },
      { name: "Mango Coconut Boba", desc: "Real Alphonso mango + coconut milk", price: 330, icon: "🥭", color: "bg-[#fff2cc]" }
    ],
    cloud: [
      { name: "Cloud Kitchen Special", desc: "Fresh daily from our Delhi kitchen", price: 250, icon: "🏠", color: "bg-[#d4e4bc]" },
      { name: "Matcha Croffle", desc: "Crispy croffle + matcha drizzle", price: 220, icon: "🥐", color: "bg-[#f0f4ea]" },
      { name: "Boba Cheese Foam", desc: "Signature cheese foam topping", price: 180, icon: "🧀", color: "bg-[#fff7ed]" }
    ],
    seasonal: [
      { name: "Holi Rose Lassi Boba", desc: "Gulkand + rose petals + boba", price: 310, icon: "🌹", color: "bg-[#fce7f3]" },
      { name: "Mango Lassi Matcha", desc: "Summer special Alphonso fusion", price: 340, icon: "🥭", color: "bg-[#fefce8]" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-[#3d4432] font-sans selection:bg-[#6b8e23] selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#d4e4bc] shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#6b8e23] text-white flex items-center justify-center font-black text-3xl rounded-3xl">🧋</div>
            <div className="text-3xl font-black tracking-[-1px] italic">MOCHI SIP</div>
            <span className="text-xs bg-[#e2efda] text-[#6b8e23] px-4 h-7 rounded-3xl flex items-center font-black">CLOUD KITCHEN</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#" className="hover:text-[#6b8e23]">Menu</a>
            <a href="#" className="hover:text-[#6b8e23]">Our Kitchen</a>
            <a href="#" className="hover:text-[#6b8e23]">Direct Delivery</a>
            <a href="#" className="hover:text-[#6b8e23]">Boba Club</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center text-xs bg-[#e2efda] px-4 h-9 rounded-3xl font-medium">
              <div className="w-2 h-2 bg-[#6b8e23] rounded-full animate-pulse mr-2" />
              {liveOrders} orders brewing right now
            </div>
            <button className="bg-[#3d4432] text-white font-black px-8 h-10 text-sm rounded-3xl flex items-center gap-2 hover:scale-105 transition-all">
              <Truck size={16} /> TRACK ORDER
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Organic Blobs + Soft Gradient */}
        <div className="absolute top-[-20%] left-[-15%] w-[60%] h-[60%] bg-[#e2efda] blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-25%] right-[-20%] w-[55%] h-[55%] bg-[#f0f4ea] blur-[110px] rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-[#ffe4e1] blur-3xl rounded-full" />

        <div className="max-w-5xl w-full text-center relative z-10 space-y-10">
          <div className="inline-flex items-center gap-3 px-8 py-3 rounded-3xl bg-white border-2 border-[#d4e4bc] shadow-inner text-[#6b8e23] text-xs font-black uppercase tracking-[1px]">
            🧋 FRESHLY BREWED • NO ZOMATO COMMISSION
          </div>

          <h1 className="text-7xl md:text-[9rem] font-black tracking-[-4px] leading-[0.75] uppercase italic text-[#3d4432]">
            MOCHI<br />
            <span className="text-[#6b8e23]">_SIP</span>
          </h1>

          <p className="text-2xl max-w-2xl mx-auto text-[#3d4432]/70 font-medium">
            Zomato aur Swiggy ke 30% commission se bachein.<br />
            Direct order karo • Cloud kitchen se fresh • 25 min delivery
          </p>

          {/* Live CTA */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <button 
              onClick={() => window.scrollTo({ top: 800, behavior: "smooth" })}
              className="h-16 px-14 bg-[#3d4432] hover:bg-[#2d3326] text-white font-black text-lg uppercase tracking-widest rounded-[28px] shadow-2xl flex items-center gap-4 transition-all active:scale-95"
            >
              ORDER ONLINE NOW 
              <ArrowRight size={24} />
            </button>

            <button className="h-16 px-14 border-2 border-[#3d4432] text-[#3d4432] hover:bg-[#3d4432] hover:text-white font-black text-lg uppercase tracking-widest rounded-[28px] transition-all">
              SEE FULL MENU
            </button>
          </div>

          {/* Trust bar */}
          <div className="flex items-center justify-center gap-8 text-xs font-medium pt-12">
            <div className="flex items-center gap-2"><Leaf className="text-[#6b8e23]" /> 100% Real Ingredients</div>
            <div className="flex items-center gap-2"><Clock className="text-[#6b8e23]" /> 25 min Delhi Delivery</div>
            <div className="flex items-center gap-2"><Gift className="text-[#6b8e23]" /> First order = Free pearls</div>
          </div>

          {/* Floating drinks */}
          <div className="absolute top-12 right-12 text-6xl animate-bounce">🧋</div>
          <div className="absolute bottom-32 left-16 text-6xl animate-bounce delay-300">🍵</div>
          <div className="absolute top-1/2 left-1/4 text-5xl animate-bounce delay-700">🥭</div>
        </div>
      </section>

      {/* ECOSYSTEM TABS */}
      <div className="max-w-screen-2xl mx-auto px-8 py-8 border-b border-[#d4e4bc]">
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { key: "matcha", label: "Matcha Series", emoji: "🍵" },
            { key: "boba", label: "Signature Boba", emoji: "🧋" },
            { key: "cloud", label: "Cloud Kitchen Specials", emoji: "🏠" },
            { key: "seasonal", label: "Seasonal Drops", emoji: "🌸" }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key as any)}
              className={cn(
                "px-8 py-4 text-sm font-black uppercase tracking-widest rounded-3xl flex items-center gap-3 transition-all",
                activeCategory === tab.key
                  ? "bg-[#6b8e23] text-white shadow-xl"
                  : "bg-white border border-[#d4e4bc] hover:border-[#6b8e23]"
              )}
            >
              <span>{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* EXPANDED MENU SECTION */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left info */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <span className="text-[#6b8e23] text-sm font-black uppercase tracking-widest">Fresh from our cloud kitchen</span>
              <h2 className="text-5xl font-black uppercase tracking-tighter italic text-[#3d4432]">
                {activeCategory === "matcha" && "Matcha Series"}
                {activeCategory === "boba" && "Boba Collection"}
                {activeCategory === "cloud" && "Kitchen Specials"}
                {activeCategory === "seasonal" && "Limited Drops"}
              </h2>
            </div>
            <p className="text-neutral-500 text-xl leading-tight max-w-xs">
              No middlemen. No commissions. Just pure, fresh drinks delivered straight from our kitchen to your door.
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="bg-white px-5 py-3 rounded-3xl text-sm flex items-center gap-3 shadow-sm">
                <Heart className="text-[#6b8e23]" size={18} />
                <span className="font-medium">Boba Club Members get 15% off</span>
              </div>
              <div className="text-xs font-medium">4.98 ★ (1,284 reviews)</div>
            </div>
          </div>

          {/* Menu Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {menuItems[activeCategory].map((item: any, i: number) => (
                <div
                  key={i}
                  onClick={() => setSelectedDrink(item)}
                  className="bg-white p-8 rounded-[40px] shadow-lg border-b-[14px] border-[#f8f1e3] hover:border-[#d4e4bc] hover:-translate-y-3 transition-all duration-500 group cursor-pointer"
                >
                  <div className={cn("w-full aspect-square rounded-[32px] mb-8 flex items-center justify-center text-8xl transition-transform group-hover:scale-110", item.color)}>
                    {item.icon}
                  </div>
                  <h3 className="font-black text-3xl mb-1">{item.name}</h3>
                  <p className="text-neutral-500 text-sm leading-snug mb-8">{item.desc}</p>
                  <div className="flex justify-between items-end">
                    <span className="font-black text-4xl text-[#3d4432]">₹{item.price}</span>
                    <div className="w-14 h-14 bg-[#3d4432] rounded-3xl flex items-center justify-center text-white text-3xl shadow-inner group-active:scale-90 transition-transform">+</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / ECOSYSTEM */}
      <section className="bg-[#f8f1e3] py-20">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-center text-4xl font-black uppercase italic tracking-tighter mb-16">Why Mochi Sip is different</h2>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white rounded-3xl p-10 text-center">
              <div className="mx-auto w-20 h-20 bg-[#e2efda] rounded-3xl flex items-center justify-center text-5xl mb-8">🚀</div>
              <h3 className="font-black text-2xl mb-3">No Commission Trap</h3>
              <p className="text-neutral-500">Zomato/Swiggy ke 30% commission se bachein. Aapke paise seedhe humare kitchen tak.</p>
            </div>
            <div className="bg-white rounded-3xl p-10 text-center">
              <div className="mx-auto w-20 h-20 bg-[#f0f4ea] rounded-3xl flex items-center justify-center text-5xl mb-8">🏠</div>
              <h3 className="font-black text-2xl mb-3">Our Own Cloud Kitchen</h3>
              <p className="text-neutral-500">Delhi NCR mein apna kitchen. Fresh har 30 minute mein. No pre-made syrups.</p>
            </div>
            <div className="bg-white rounded-3xl p-10 text-center">
              <div className="mx-auto w-20 h-20 bg-[#ffe4e1] rounded-3xl flex items-center justify-center text-5xl mb-8">❤️</div>
              <h3 className="font-black text-2xl mb-3">Boba Club Loyalty</h3>
              <p className="text-neutral-500">Har order pe points. 10th drink free. Exclusive seasonal drops.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-screen-2xl mx-auto px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Priya Sharma", text: "Pehli baar boba ghar pe aaya aur itna fresh tha! Zomato se 40% sasta aur 10x better taste.", place: "Gurgaon" },
            { name: "Arjun Mehra", text: "Matcha croffle + boba combo = my new addiction. Direct delivery rocks!", place: "South Delhi" },
            { name: "Neha Kapoor", text: "Boba Club member since day 1. Free pearls every month + amazing quality.", place: "Noida" }
          ].map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm">
              <div className="flex gap-1 text-[#6b8e23] mb-6">
                ★★★★☆
              </div>
              <p className="italic text-lg">“{t.text}”</p>
              <div className="mt-12 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#e2efda] rounded-2xl flex items-center justify-center text-xl">👋</div>
                <div>
                  <div className="font-black">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.place}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="bg-[#3d4432] text-white py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-black uppercase tracking-tighter italic">Ready for your first sip?</h2>
          <p className="mt-6 text-[#d4e4bc] text-xl">First order = Free boba pearls + 20% off</p>
          
          <button className="mt-12 text-2xl bg-[#6b8e23] hover:bg-[#a3c46b] text-white font-black px-16 h-20 rounded-3xl flex items-center justify-center gap-4 mx-auto transition-all">
            ORDER NOW — ₹0 DELIVERY TODAY
            <Zap size={28} />
          </button>
        </div>
      </div>

      <footer className="bg-[#f8f1e3] py-12 text-center text-xs text-[#3d4432]/60 font-medium">
        © MOCHI SIP 2026 • Our own cloud kitchen • No Zomato • No Swiggy • Just pure joy in every sip
      </footer>

      {/* DRINK MODAL (quick preview) */}
      {selectedDrink && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]" onClick={() => setSelectedDrink(null)}>
          <div onClick={e => e.stopPropagation()} className="bg-white max-w-md w-full mx-4 rounded-3xl p-8 text-center">
            <div className={cn("mx-auto w-40 h-40 rounded-3xl flex items-center justify-center text-8xl mb-8", selectedDrink.color)}>
              {selectedDrink.icon}
            </div>
            <h2 className="text-4xl font-black">{selectedDrink.name}</h2>
            <p className="text-neutral-500 mt-3">{selectedDrink.desc}</p>
            <div className="mt-10 flex justify-between items-center">
              <span className="text-5xl font-black">₹{selectedDrink.price}</span>
              <button className="bg-[#3d4432] text-white px-12 py-6 rounded-3xl font-black text-xl flex items-center gap-3">
                ADD TO CART <Plus />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}