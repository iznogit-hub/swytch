"use client";

import React, { useState } from "react";
import { ShoppingCart, Star, X, Heart, Search, User, Phone, Zap, Award } from "lucide-react";

export default function Y2KThriftAngel() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const products = [
    { id: 1, name: "Butterfly Baby Tee", price: 699, category: "tops", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600" },
    { id: 2, name: "Baggy Cargo Jeans", price: 1299, category: "bottoms", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f864f?q=80&w=600" },
    { id: 3, name: "Velour Juicy Tracksuit", price: 1899, category: "sets", img: "https://images.unsplash.com/photo-1591343395087-1a4e8c7f5c6f?q=80&w=600" },
    { id: 4, name: "Chunky Platform Sneakers", price: 1599, category: "shoes", img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600" },
    { id: 5, name: "Von Dutch Trucker Hat", price: 499, category: "accessories", img: "https://images.unsplash.com/photo-1588850561409-4e8e2c4b8c3a?q=80&w=600" },
    { id: 6, name: "Low-Rise Rhinestone Jeans", price: 1499, category: "bottoms", img: "https://images.unsplash.com/photo-1552374196-1ab2a1c6c8c8?q=80&w=600" },
    { id: 7, name: "Metallic Halter Top", price: 799, category: "tops", img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600" },
    { id: 8, name: "Tamagotchi Hoodie", price: 1199, category: "tops", img: "https://images.unsplash.com/photo-1620799140402-edc574ec2479?q=80&w=600" },
    { id: 9, name: "Mini Denim Skirt", price: 899, category: "bottoms", img: "https://images.unsplash.com/photo-1585487000160-6eb1fcb9c5b7?q=80&w=600" },
    { id: 10, name: "Hello Kitty Chain Bag", price: 699, category: "accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600" },
  ];

  const filteredProducts = products
    .filter(p => selectedCategory === "all" || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const addToCart = (product: any) => {
    setCartItems([...cartItems, { ...product, cartId: Date.now() }]);
    setCartOpen(true);
  };

  const removeFromCart = (cartId: number) => {
    setCartItems(cartItems.filter(item => item.cartId !== cartId));
  };

  return (
    <div className="min-h-screen bg-[#ffccff] text-black font-sans selection:bg-[#ccff00] selection:text-black overflow-x-hidden">
      {/* Y2K Windows XP Taskbar */}
      <div className="fixed bottom-0 left-0 right-0 h-12 bg-zinc-300 border-t-4 border-white flex items-center px-3 z-50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
        <div className="px-6 py-1 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white font-bold text-sm flex items-center gap-2 shadow-[inset_2px_2px_0px_rgba(255,255,255,0.6)] border-2 border-t-white border-l-white border-r-black border-b-black">
          <Star className="fill-yellow-300" size={18} /> START
        </div>

        <div className="flex-1 flex items-center justify-center gap-6 text-xs font-bold">
          <div className="cursor-pointer hover:underline">Thrift Angel</div>
          <div className="cursor-pointer hover:underline">My Closet</div>
          <div className="cursor-pointer hover:underline">Y2K TV</div>
          <div className="cursor-pointer hover:underline">Angel Community</div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-white px-3 py-0.5 border-2 border-black shadow-inner">4:20 PM</div>
          <div className="bg-emerald-400 w-4 h-4 rounded-full border-2 border-black animate-pulse" />
          <span className="font-bold">69 online angels</span>
        </div>
      </div>

      {/* Desktop Icons (Top Left) */}
      <div className="fixed top-6 left-6 z-40 flex flex-col gap-6">
        {[
          { icon: "🛍️", label: "SHOP" },
          { icon: "💿", label: "CATALOG" },
          { icon: "💖", label: "WISHLIST" },
          { icon: "📟", label: "PAGER" }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center w-20 cursor-pointer hover:scale-110 transition-transform">
            <div className="text-5xl mb-1 drop-shadow">{item.icon}</div>
            <div className="bg-white/80 text-[10px] font-bold px-2 py-0.5 border border-black text-center tracking-wider">{item.label}</div>
          </div>
        ))}
      </div>

      <main className="pt-8 pb-24">
        {/* HERO WINDOW */}
        <section className="flex flex-col items-center justify-center p-6 relative min-h-[100dvh]">
          <div className="max-w-5xl w-full bg-zinc-200 border-4 border-r-black border-b-black border-t-white border-l-white p-1 shadow-2xl">
            {/* Window Titlebar */}
            <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] p-2 flex justify-between items-center text-white">
              <div className="flex items-center gap-3 font-bold text-sm tracking-widest">
                <Star className="fill-yellow-400" size={18} /> THRIFT_ANGEL.EXE - Y2K HEAVEN
              </div>
              <div className="flex gap-2">
                <div className="w-6 h-6 bg-zinc-300 border-2 border-t-white border-l-white border-r-black border-b-black flex items-center justify-center text-black text-xs cursor-pointer">_</div>
                <div onClick={() => window.location.reload()} className="w-6 h-6 bg-zinc-300 border-2 border-t-white border-l-white border-r-black border-b-black flex items-center justify-center text-black text-xs cursor-pointer">□</div>
                <div className="w-6 h-6 bg-red-500 border-2 border-t-white border-l-white border-r-black border-b-black flex items-center justify-center cursor-pointer">
                  <X size={16} />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-16 text-center border-4 border-r-white border-b-white border-t-black border-l-black relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#ff00ff_1px,transparent_1px)] [background-size:40px_40px] opacity-10 pointer-events-none" />

              <div className="inline-block bg-[#ccff00] border-4 border-black px-8 py-2 text-xl font-black uppercase tracking-[6px] mb-8 rotate-[-3deg] shadow-[6px_6px_0px_#000]">
                LIMITED DROP ✨
              </div>

              <h1 className="text-[90px] md:text-[140px] font-black uppercase leading-none tracking-[-6px] text-pink-600 mb-4" style={{ textShadow: '8px 8px 0 #000, -4px -4px 0 #000' }}>
                Y2K<br />THRIFT<br />ANGEL
              </h1>

              <p className="max-w-lg mx-auto text-xl font-bold mb-10 text-neutral-700">
                Real 1998-2006 pieces. No fast fashion. Only main character energy.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-[#00ff00] hover:bg-[#ccff00] border-4 border-black font-black text-2xl px-16 py-6 active:translate-y-1 transition-all flex items-center gap-4"
                >
                  <Zap size={32} /> ENTER THE MALL
                </button>
              </div>

              <div className="mt-12 text-xs font-mono opacity-70">est. 2001 • re-opened 2025</div>
            </div>
          </div>
        </section>

        {/* NAV / CATEGORIES BAR */}
        <div className="sticky top-0 z-30 bg-white border-y-4 border-black py-4 shadow-xl">
          <div className="max-w-7xl mx-auto px-6 flex items-center gap-4 overflow-x-auto">
            <div className="flex items-center border-2 border-black bg-yellow-300 px-4 py-2 font-black uppercase text-sm tracking-widest whitespace-nowrap">
              CATEGORIES
            </div>
            
            {["all", "tops", "bottoms", "sets", "shoes", "accessories"].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3 font-bold border-2 border-black whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-pink-500 text-white' : 'bg-white hover:bg-[#ccff00]'}`}
              >
                {cat.toUpperCase()}
              </button>
            ))}

            <div className="ml-auto flex items-center border-2 border-black bg-white px-4 py-2">
              <Search size={18} />
              <input
                type="text"
                placeholder="SEARCH THE ARCHIVES..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none ml-3 w-64 font-mono placeholder:text-neutral-400"
              />
            </div>
          </div>
        </div>

        {/* SHOP SECTION */}
        <section id="shop" className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="uppercase tracking-[4px] text-sm font-black text-pink-600">FRESH FROM THE ATTIC</div>
              <h2 className="text-6xl font-black">NEW ARRIVALS</h2>
            </div>
            <button 
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-3 bg-black text-white px-8 py-4 text-lg font-bold border-4 border-white hover:bg-pink-500 active:scale-95 transition-all"
            >
              <ShoppingCart /> CART ({cartItems.length})
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                className="group border-4 border-black bg-white overflow-hidden hover:-translate-y-3 transition-all duration-300 hover:shadow-[12px_12px_0px_#ccff00]"
              >
                <div className="relative aspect-square overflow-hidden bg-zinc-100 border-b-4 border-black">
                  <img 
                    src={product.img} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale-[0.6] group-hover:grayscale-0" 
                    alt={product.name}
                  />
                  <div className="absolute top-3 right-3 bg-white border-2 border-black px-3 py-1 text-xs font-black">
                    NEW
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="font-black text-lg leading-tight mb-1">{product.name}</div>
                  <div className="flex justify-between items-center">
                    <div className="text-3xl font-bold text-pink-600">₹{product.price}</div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-black text-white px-6 py-3 text-sm font-bold active:bg-pink-600 transition-colors flex items-center gap-2 hover:bg-[#ccff00] hover:text-black border-2 border-black"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS / GUESTBOOK */}
        <section className="bg-black text-white py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="border-4 border-[#ccff00] p-8 bg-zinc-900">
              <div className="uppercase text-[#ccff00] text-sm font-black mb-6 flex items-center gap-3">
                <Award /> ANGEL GUESTBOOK
              </div>
              
              <div className="space-y-10 text-lg">
                {[
                  ["bratprincess420", "bought the velour set... literally cried in the parking lot of the mall. this is my childhood back"],
                  ["tamagotchi_queen", "the butterfly top fits like a dream. everyone keeps asking where i got it. thrift angel supremacy"],
                  ["lowrise4life", "my 3rd order. the baggy cargos are insane quality. 10/10 would recommend to my situationship"]
                ].map(([user, quote], i) => (
                  <div key={i} className="border-l-4 border-[#ccff00] pl-6">
                    <div className="italic">“{quote}”</div>
                    <div className="text-[#ccff00] text-sm mt-3">- @{user} • 2 days ago</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <div className="py-24 text-center bg-gradient-to-b from-transparent via-pink-200 to-[#ffccff]">
          <div className="text-6xl font-black mb-8">DON&apos;T SLEEP ON THESE PIECES</div>
          <p className="max-w-md mx-auto text-xl mb-12">Once they&apos;re gone, they&apos;re gone. This ain&apos;t Shein, babe.</p>
          
          <button className="text-4xl font-black bg-black text-white px-20 py-8 border-4 border-white hover:bg-[#ccff00] hover:text-black transition-all active:scale-95">
            SHOP THE ENTIRE ARCHIVE →
          </button>
        </div>
      </main>

      {/* CART MODAL */}
      {cartOpen && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4">
          <div className="bg-white border-4 border-black max-w-lg w-full max-h-[90dvh] overflow-hidden">
            <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-4 text-white flex justify-between items-center">
              <div className="font-bold text-xl">YOUR SHOPPING BAG 🛍️</div>
              <X size={28} className="cursor-pointer" onClick={() => setCartOpen(false)} />
            </div>

            <div className="p-6 overflow-auto max-h-[60dvh]">
              {cartItems.length === 0 ? (
                <div className="text-center py-20 text-xl font-bold">your bag is empty... go add some drip!!</div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map(item => (
                    <div key={item.cartId} className="flex gap-4 border-b pb-6">
                      <div className="w-24 h-24 border-2 border-black overflow-hidden flex-shrink-0">
                        <img src={item.img} className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold">{item.name}</div>
                        <div className="text-2xl font-bold text-pink-600">₹{item.price}</div>
                        <button 
                          onClick={() => removeFromCart(item.cartId)}
                          className="text-red-600 text-sm mt-2 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t-4 border-black bg-zinc-100">
              <div className="flex justify-between text-3xl font-black mb-6">
                <span>TOTAL</span>
                <span>₹{cartItems.reduce((sum, i) => sum + i.price, 0)}</span>
              </div>
              <button className="w-full py-6 bg-green-500 text-black font-black text-2xl border-4 border-black hover:bg-[#ccff00]">
                PROCEED TO CHECKOUT
              </button>
              <div className="text-center text-xs mt-4 text-neutral-500">cash on delivery • free shipping over ₹3000</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}