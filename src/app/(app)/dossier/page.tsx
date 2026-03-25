"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  Building2, ArrowLeft, LogOut, Instagram, 
  CheckCircle2, ShieldCheck, UserCog, AlertTriangle, 
  Smartphone, Mail, Lock
} from "lucide-react";
import { toast } from "sonner";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TransitionLink } from "@/components/ui/transition-link";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";

export default function AccountSettingsPage() {
  const { userData, user } = useAuth();
  const { play } = useSfx();
  const router = useRouter();
  
  // States
  const [showNameEdit, setShowNameEdit] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [igHandle, setIgHandle] = useState((userData as any)?.instagramHandle || "");
  const [isBinding, setIsBinding] = useState(false);

  const username = userData?.username || "Guest User";
  const brandName = userData?.deployment?.brandData?.name || "Not Setup Yet";
  const activePlan = userData?.deployment?.selectedMarketing 
    ? "Marketing Plan Active" 
    : userData?.deployment?.selectedTemplate 
      ? "Website Only" 
      : "No Active Plan";

  const handleLogout = async () => {
      play("off");
      await signOut(auth);
      router.push("/");
  };

  const handleBindInstagram = async () => {
      if (!igHandle.startsWith("@")) {
        return toast.error("Galat Format", { description: "Handle '@' se start hona chahiye (e.g. @yourbrand)."});
      }
      if (!user) return;
      
      setIsBinding(true);
      play("click");
      try {
          await updateDoc(doc(db, "users", user.uid), { instagramHandle: igHandle });
          toast.success("Instagram Connected!", { description: "Hamari marketing team ab aapke account ko review kar sakti hai."});
          play("success");
      } catch (e) { 
          toast.error("Connection Failed. Please try again."); 
      } finally { 
          setIsBinding(false); 
      }
  };

  const handleNameUpdate = async () => {
     if (!newUsername.trim() || !user) return;
     play("click");
     try {
        await updateDoc(doc(db, "users", user.uid), { username: newUsername.trim() });
        toast.success("Name Updated Successfully");
        setShowNameEdit(false);
     } catch (e) { 
        toast.error("Update Failed"); 
     }
  };

  if (!userData) return null;

  return (
    <main className="relative min-h-screen bg-[#FAFAF9] text-slate-900 font-sans overflow-x-hidden flex flex-col selection:bg-indigo-100 selection:text-indigo-900 pb-16">
      
      {/* 🌐 GLOBAL BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 blur-[100px] rounded-full mix-blend-multiply" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-50/50 blur-[100px] rounded-full mix-blend-multiply" />
      </div>

      {/* TOP HEADER */}
      <header className="relative z-50 flex-none border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="px-6 md:px-10 py-5 flex items-center justify-between max-w-6xl mx-auto">
          <TransitionLink href="/dashboard" className="flex items-center gap-4 group">
            <div className="w-10 h-10 border border-slate-200 bg-slate-50 flex items-center justify-center group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all rounded-xl shadow-sm">
              <ArrowLeft size={18} className="text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">Account Settings</h1>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">Manage your business profile</div>
            </div>
          </TransitionLink>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl shadow-sm">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Secure Session</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="relative z-40 flex-1 flex flex-col lg:flex-row gap-8 p-6 md:p-10 max-w-6xl mx-auto w-full">

        {/* LEFT: BUSINESS PROFILE CARD */}
        <aside className="w-full lg:w-[350px] shrink-0 space-y-6">
          <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-xl shadow-slate-200/50 relative">
            
            <div className="h-24 bg-gradient-to-r from-indigo-600 to-indigo-800 relative overflow-hidden flex items-start justify-between p-6">
               <div className="relative z-10 flex flex-col">
                  <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1 flex items-center gap-1.5"><Building2 size={12}/> Account Owner</span>
               </div>
            </div>

            <div className="p-8 flex flex-col items-center text-center relative -mt-12 z-20">
              
              <div className="relative w-24 h-24 mb-4">
                <div className="w-full h-full rounded-2xl border-4 border-white bg-slate-100 flex items-center justify-center shadow-md">
                  <UserCog size={40} className="text-slate-400" />
                </div>
              </div>

              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">{username}</h2>
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-6 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">
                {brandName}
              </p>

              <Button 
                onClick={() => { setNewUsername(username); setShowNameEdit(true); play("click"); }}
                variant="outline"
                className="w-full h-12 border-slate-200 hover:bg-slate-50 text-slate-700 font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm"
              >
                Edit Details
              </Button>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-100 border-t border-slate-100 bg-slate-50">
              <div className="p-4 text-center">
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</span>
                <span className="text-xs font-black text-emerald-600 flex items-center justify-center gap-1">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"/> ACTIVE
                </span>
              </div>
              <div className="p-4 text-center">
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current Plan</span>
                <span className="text-xs font-black text-slate-700">{activePlan}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT: INTEGRATIONS & SETTINGS */}
        <section className="flex-1 flex flex-col gap-6">
          
          {/* Instagram Integration Card */}
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-lg shadow-slate-200/30">
            <h3 className="text-xl font-black text-slate-900 mb-2">Social Media Integrations</h3>
            <p className="text-sm font-medium text-slate-500 mb-8">Hamari marketing team ke liye apna brand account connect karein taaki hum aapki growth track kar sakein.</p>

            <div className={cn("border p-6 rounded-2xl transition-all", (userData as any)?.instagramHandle ? "border-emerald-200 bg-emerald-50/30" : "border-slate-200 bg-slate-50")}>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", (userData as any)?.instagramHandle ? "bg-emerald-100 text-emerald-600" : "bg-white border border-slate-200 text-pink-600")}>
                    <Instagram size={28} />
                </div>
                <div className="flex-1 w-full">
                  <label className="block text-sm font-bold text-slate-900 mb-1">
                    Instagram Account
                  </label>
                  <p className="text-xs font-medium text-slate-500 mb-4">Required for Social Media Management packages.</p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input 
                        value={igHandle}
                        onChange={(e) => setIgHandle(e.target.value)}
                        placeholder="@yourbusiness"
                        disabled={!!(userData as any)?.instagramHandle}
                        className="h-12 flex-1 text-sm bg-white border-slate-200 focus:border-indigo-400 rounded-xl disabled:bg-slate-100 disabled:text-slate-500"
                    />
                    {!(userData as any)?.instagramHandle && (
                        <Button 
                          onClick={handleBindInstagram} 
                          disabled={isBinding || !igHandle}
                          className="h-12 px-6 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white uppercase tracking-wider rounded-xl shadow-md transition-all shrink-0"
                        >
                          {isBinding ? "Connecting..." : "Connect"}
                        </Button>
                    )}
                  </div>
                  {(userData as any)?.instagramHandle && (
                    <p className="mt-3 text-emerald-600 font-bold text-xs flex items-center gap-1.5 uppercase tracking-wide">
                      <CheckCircle2 size={14} /> Connected: {(userData as any).instagramHandle}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm mt-auto">
             <h3 className="text-lg font-black text-slate-900 mb-2 flex items-center gap-2">
               <Lock size={18} className="text-slate-400" /> Account Security
             </h3>
             <p className="text-sm font-medium text-slate-500 mb-6">Manage your session on this device.</p>
             
             <Button 
                onClick={handleLogout} 
                variant="outline"
                className="h-12 px-6 text-xs font-bold uppercase tracking-wider text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all"
              >
                <LogOut size={16} className="mr-2" /> Log Out Securely
              </Button>
          </div>

        </section>
      </div>

      {/* NAME EDIT MODAL (Clean Light Theme) */}
      {showNameEdit && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
            
            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
              <UserCog className="text-indigo-600" size={24} />
              <span className="font-bold text-sm text-slate-800 uppercase tracking-wide">Edit Profile</span>
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Update Name</h2>
            <p className="text-sm font-medium text-slate-500 mb-6">Apne account ke liye ek naya naam enter karein.</p>
            
            <Input 
              value={newUsername} 
              onChange={(e) => setNewUsername(e.target.value)} 
              className="h-14 text-base bg-slate-50 border-slate-200 focus:border-indigo-500 font-bold rounded-xl text-slate-900 mb-8"
              placeholder="Enter your name"
              autoFocus
            />
            
            <div className="flex gap-3">
              <Button onClick={() => setShowNameEdit(false)} variant="outline" className="flex-1 h-14 text-xs font-bold tracking-wider text-slate-600 hover:bg-slate-50 uppercase rounded-xl border-slate-200 transition-all">
                Cancel
              </Button>
              <Button onClick={handleNameUpdate} className="flex-[2] h-14 text-xs font-bold tracking-wider bg-indigo-600 hover:bg-indigo-700 text-white uppercase rounded-xl shadow-md transition-all">
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}