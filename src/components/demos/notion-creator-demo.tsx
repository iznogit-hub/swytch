"use client";

import React from "react";
import { FileText, ArrowRight, LayoutTemplate, Sparkles, Download, CheckCircle2, TrendingUp } from "lucide-react";

export default function NotionCreatorDemo() {
  return (
    <div className="min-h-screen bg-[#Fdfdfc] text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black tracking-tighter text-xl">
            <LayoutTemplate className="text-blue-600" /> CREATOR<span className="text-slate-400">HUB</span>
          </div>
          <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Templates</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Courses</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Freebies</a>
          </div>
          <button className="bg-slate-900 text-white font-bold px-6 h-10 text-xs rounded-lg hover:bg-blue-600 transition-colors shadow-lg">
            Store Setup Karein
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-24 pb-16 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold rounded-full shadow-sm">
            <Sparkles size={16} /> Apna Knowledge Monetize Karein
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.1]">
            Digital Products Bechna <br />
            <span className="text-blue-600 relative inline-block">
              Hua Aasaan.
              <div className="absolute bottom-1 left-0 w-full h-3 bg-blue-200 -z-10 rounded-sm" />
            </span>
          </h1>

          <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Notion templates, e-books, aur video courses becho direct apni audience ko. Zero tech skills required. UPI integrated out of the box.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="h-14 px-8 bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm rounded-xl transition-all shadow-xl flex items-center justify-center gap-3">
              Create Your Store <ArrowRight size={18} />
            </button>
            <button className="h-14 px-8 bg-white border-2 border-slate-200 text-slate-700 font-bold text-sm rounded-xl hover:border-slate-300 transition-all flex items-center justify-center gap-3">
              Explore Templates
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-6 pt-6 text-sm font-bold text-slate-500">
            <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18}/> 0% Platform Fee</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="text-emerald-500" size={18}/> Instant Payouts</div>
          </div>
        </div>
      </section>

      {/* BENTO GRID SHOP SHOWCASE */}
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black mb-10 tracking-tight flex items-center gap-3">
            <TrendingUp className="text-blue-600" /> Trending Drops
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Featured Product */}
            <div className="md:col-span-2 bg-white border border-slate-200 p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="bg-amber-100 text-amber-700 text-[10px] font-bold px-3 py-1 rounded-full w-fit uppercase tracking-widest mb-6">Best Seller</div>
                <h3 className="text-3xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">Freelance OS Notion Template</h3>
                <p className="text-slate-500 font-medium max-w-md mb-8">Indian freelancers ke liye complete system. Client tracking, invoices, aur project management sab ek jagah.</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <span className="text-3xl font-black text-slate-900">₹999</span>
                <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-colors">
                  <Download size={18} /> Buy Now
                </button>
              </div>
            </div>

            {/* Smaller Product 1 */}
            <div className="bg-white border border-slate-200 p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6"><FileText size={24} /></div>
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Cold Email Scripts</h3>
                <p className="text-sm text-slate-500 font-medium mb-6">High-converting email templates for B2B leads.</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-slate-900">₹299</span>
                <button className="bg-slate-100 text-slate-900 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Smaller Product 2 & 3 */}
            <div className="bg-white border border-slate-200 p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6"><LayoutTemplate size={24} /></div>
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">Content Calendar</h3>
                <p className="text-sm text-slate-500 font-medium mb-6">30-day Instagram growth planner.</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-slate-900">₹499</span>
                <button className="bg-slate-100 text-slate-900 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-900 p-8 rounded-[2rem] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-8">
               <div>
                 <h3 className="text-2xl font-black text-white mb-2">Want to sell your own guides?</h3>
                 <p className="text-slate-400 font-medium">5 minute me apni digital dukaan live karein. UPI pre-integrated.</p>
               </div>
               <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold whitespace-nowrap hover:scale-105 transition-transform">
                 Start Selling Today
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}