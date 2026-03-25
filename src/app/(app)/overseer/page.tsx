"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  collection, doc, updateDoc, query, onSnapshot, orderBy 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { 
  ArrowLeft, Globe, Banknote, CheckCircle2, Users, ExternalLink, 
  Target, Terminal, Megaphone, ShieldCheck, Search, LayoutTemplate, Briefcase
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TransitionLink } from "@/components/ui/transition-link";
import { useSfx } from "@/hooks/use-sfx";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

// Import both Niche Data and Marketing Packages
import { NICHE_DATA, MARKETING_PACKAGES } from "@/lib/niche-data";

export default function AdminDashboardPage() {
  const { userData, loading: authLoading } = useAuth(); 
  const router = useRouter();
  const { play } = useSfx();
  
  const [activeTab, setActiveTab] = useState<"ORDERS" | "WEBSITES" | "TASKS" | "CLIENTS">("ORDERS");
  
  const [clients, setClients] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  
  const [vercelLinks, setVercelLinks] = useState<Record<string, string>>({});
  const [proofLinks, setProofLinks] = useState<Record<string, string>>({});
  
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // SECURE ADMIN CHECK
  const isOverseer = userData?.email === "iznoatwork@gmail.com"; 

  useEffect(() => {
    if (!authLoading) {
      if (!userData) router.push("/auth/login");
      else if (!isOverseer) {
        play("error");
        toast.error("Access Denied. Admins Only.");
        router.push("/dashboard");
      }
    }
  }, [isOverseer, authLoading, router, userData, play]);

  useEffect(() => {
    if (!isOverseer) return;

    const unsubClients = onSnapshot(query(collection(db, "users")), (snap) => {
        setClients(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubPayments = onSnapshot(query(collection(db, "payment_attempts"), orderBy("timestamp", "desc")), (snap) => {
        setPayments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    setLoading(false);
    return () => { unsubClients(); unsubPayments(); };
  }, [isOverseer]);

  // --- DERIVED STATES ---
  const pendingOrders = clients.filter(c => c.deployment?.paymentStatus === "pending_verification");
  const pendingWebsites = clients.filter(c => c.deployment?.paymentStatus === "verified" && c.deployment?.status !== "live" && c.deployment?.selectedTemplate);
  
  const pendingTasks = clients.flatMap(c => 
    (c.deployment?.tasks || [])
      .filter((t: any) => t.status === "pending")
      .map((t: any, index: number) => ({ 
        client: c, 
        task: t, 
        uniqueKey: `${c.id}_${t.id}_${index}` 
      }))
  );

  // --- ACTIONS ---
  const handleVerifyOrder = async (client: any) => {
      const isMarketing = !!client.deployment?.selectedMarketingPackage;
      const planName = isMarketing 
        ? MARKETING_PACKAGES[client.deployment.selectedMarketingPackage]?.label 
        : NICHE_DATA[client.deployment.selectedTemplate]?.label;

      if (!confirm(`Verify payment and start processing for: ${client.deployment?.brandData?.name || client.username} (${planName})?`)) return;
      
      play("success");
      setProcessing(client.id);
      
      try {
          const newTasks: any[] = [];
          
          if (isMarketing) {
             // Marketing Tasks
             newTasks.push({
                id: `mktg_${Date.now()}`, 
                title: `Onboard Client: ${planName}`,
                description: `Initiate marketing sequence, connect Instagram, and schedule kickoff call.`,
                status: "pending",
                proofUrl: "",
                pkgName: "MARKETING_CORE"
             });
          } else if (client.deployment?.selectedTemplate) {
             // Website Tasks
             const niche = NICHE_DATA[client.deployment.selectedTemplate];
             newTasks.push({
                 id: `base_${Date.now()}`, 
                 title: `Deploy Architecture: ${niche.label}`,
                 description: `Configure Next.js engine, connect domain, and apply color profile.`,
                 status: "pending",
                 proofUrl: "",
                 pkgName: "BASE_ENGINE"
             });

             (client.deployment.selectedAddons || []).forEach((addonId: string) => {
                 const addon = niche.addons?.find((a: any) => a.id === addonId);
                 if (addon) {
                     newTasks.push({
                         id: `addon_${addon.id}_${Date.now()}`, 
                         title: `Integrate Module: ${addon.name}`,
                         description: "Setup and configure this specific feature payload.",
                         status: "pending",
                         proofUrl: "",
                         pkgName: "ADDON_MODULE"
                     });
                 }
             });
          }

          const existingTasks = client.deployment?.tasks || [];

          await updateDoc(doc(db, "users", client.id), { 
              "deployment.paymentStatus": "verified",
              "websiteStatus": "building", // General status
              "deployment.tasks": [...existingTasks, ...newTasks]
          });
          
          toast.success(`Payment Verified! Tasks generated.`);
      } catch (e) { 
          toast.error("Verification Failed"); 
      } finally { 
          setProcessing(null); 
      }
  };

  const handleMarkWebsiteLive = async (clientId: string) => {
      const link = vercelLinks[clientId];
      if (!link || !link.includes("vercel.app")) {
        return toast.error("Please enter a valid Vercel URL");
      }

      play("success");
      setProcessing(clientId);
      try {
          await updateDoc(doc(db, "users", clientId), { 
            websiteStatus: "live",
            "deployment.status": "live",
            "deployment.vercelUrl": link
          });
          toast.success("Website marked as LIVE! Client notified.");
      } catch (e) { 
          toast.error("Update failed."); 
      } finally { 
          setProcessing(null); 
      }
  };

  const handleMarkTaskComplete = async (clientId: string, taskId: string) => {
      const link = proofLinks[taskId] || "";
      play("success");
      setProcessing(taskId);
      
      try {
          const client = clients.find(c => c.id === clientId);
          const updatedTasks = client.deployment.tasks.map((t: any) =>
              t.id === taskId ? { ...t, status: "completed", proofUrl: link } : t
          );
          
          await updateDoc(doc(db, "users", clientId), { "deployment.tasks": updatedTasks });
          toast.success("Task completed. Proof sent to client.");
      } catch (e) { 
          toast.error("Update failed."); 
      } finally { 
          setProcessing(null); 
      }
  };

  if (authLoading || (!isOverseer && !loading)) return null;

  return (
    <main className="relative min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      <header className="relative z-50 flex-none border-b border-slate-200 bg-white">
        <div className="px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <TransitionLink href="/dashboard" className="group flex items-center gap-4">
            <div className="w-12 h-12 border border-slate-200 bg-slate-50 flex items-center justify-center group-hover:border-indigo-400 group-hover:bg-indigo-50 transition-all rounded-xl">
              <ArrowLeft size={24} className="text-slate-500 group-hover:text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Admin Portal</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1 flex items-center gap-1">
                <ShieldCheck size={12} className="text-emerald-500" /> Secure Command Center
              </p>
            </div>
          </TransitionLink>

          <div className="flex items-center gap-4 flex-wrap">
              <div className="bg-orange-50 border border-orange-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                  <Banknote size={16} className="text-orange-600" />
                  <span className="text-[11px] text-orange-800 uppercase font-bold">{pendingOrders.length} New Orders</span>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                  <Globe size={16} className="text-indigo-600" />
                  <span className="text-[11px] text-indigo-800 uppercase font-bold">{pendingWebsites.length} Sites Building</span>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm">
                  <Target size={16} className="text-emerald-600" />
                  <span className="text-[11px] text-emerald-800 uppercase font-bold">{pendingTasks.length} Tasks</span>
              </div>
          </div>
        </div>

        <div className="flex max-w-7xl mx-auto w-full px-6">
          {["ORDERS", "WEBSITES", "TASKS", "CLIENTS"].map((tab) => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab as any)} 
              className={cn("flex-1 py-4 text-[11px] font-bold uppercase tracking-widest transition-all border-b-2", 
              activeTab === tab ? "bg-indigo-50 text-indigo-700 border-indigo-600 rounded-t-xl" : "text-slate-500 border-transparent hover:text-slate-800 hover:bg-slate-50")}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="relative z-40 flex-1 p-6 overflow-hidden bg-slate-50">
        <ScrollArea className="h-full pr-4 max-w-6xl mx-auto w-full">
            
            {/* === TAB 1: NEW ORDERS === */}
            {activeTab === "ORDERS" && (
                <div className="space-y-6">
                    <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Banknote className="text-orange-500" /> Pending Payment Verifications
                    </h2>
                    {pendingOrders.length === 0 ? <div className="text-slate-500 bg-white border border-slate-200 p-8 rounded-2xl text-center font-medium">All caught up! No pending orders.</div> : null}
                    
                    <div className="grid grid-cols-1 gap-6">
                      {pendingOrders.map(c => {
                          const isMarketing = !!c.deployment?.selectedMarketingPackage;
                          const label = isMarketing 
                            ? MARKETING_PACKAGES[c.deployment.selectedMarketingPackage]?.label 
                            : NICHE_DATA[c.deployment?.selectedTemplate]?.label || "UNKNOWN";

                          return (
                            <div key={c.id} className="bg-white border border-slate-200 p-6 rounded-[1.5rem] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                      <h3 className="text-2xl font-black text-slate-900">{c.deployment?.brandData?.name || c.username}</h3>
                                      <div className="text-[10px] font-bold bg-orange-100 text-orange-700 px-3 py-1 rounded-full uppercase tracking-wider">Review Required</div>
                                    </div>
                                    <p className="text-xs font-medium text-slate-500 mb-4">{c.email} {c.instagramHandle ? ` | IG: ${c.instagramHandle}` : ''}</p>
                                    
                                    <div className="flex flex-wrap gap-2 mt-2">
                                      <span className="text-[11px] font-bold text-indigo-700 border border-indigo-200 bg-indigo-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                                        {isMarketing ? <Megaphone size={14}/> : <LayoutTemplate size={14}/>} {label}
                                      </span>
                                      {!isMarketing && c.deployment?.selectedAddons?.length > 0 && (
                                        <span className="text-[11px] font-bold text-emerald-700 border border-emerald-200 bg-emerald-50 px-3 py-1.5 rounded-lg">
                                          +{c.deployment.selectedAddons.length} Addons
                                        </span>
                                      )}
                                    </div>
                                </div>
                                <Button onClick={() => handleVerifyOrder(c)} disabled={processing === c.id} className="h-14 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-md shrink-0">
                                    Verify Payment <CheckCircle2 size={18} className="ml-2"/>
                                </Button>
                            </div>
                          );
                      })}
                    </div>
                </div>
            )}

            {/* === TAB 2: WEBSITES TO BUILD === */}
            {activeTab === "WEBSITES" && (
                <div className="space-y-6">
                    <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Globe className="text-indigo-500" /> Pending Website Deployments
                    </h2>
                    {pendingWebsites.length === 0 ? <div className="text-slate-500 bg-white border border-slate-200 p-8 rounded-2xl text-center font-medium">No websites pending deployment.</div> : null}
                    
                    <div className="grid grid-cols-1 gap-6">
                    {pendingWebsites.map(client => (
                        <div key={client.id} className="bg-white border border-slate-200 p-6 rounded-[1.5rem] shadow-sm space-y-6 hover:shadow-md transition-all">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                      <div className="w-4 h-4 rounded-full border border-slate-200 shadow-inner" style={{backgroundColor: client.deployment?.brandData?.colors || '#cbd5e1'}}/>
                                      <h3 className="text-xl font-black text-slate-900 uppercase">{client.deployment?.brandData?.name || "UNNAMED BRAND"}</h3>
                                    </div>
                                    <p className="text-xs font-bold text-indigo-600 mt-3 uppercase tracking-wider">Template: {client.deployment?.selectedTemplate ? NICHE_DATA[client.deployment.selectedTemplate]?.label : "N/A"}</p>
                                    <p className="text-xs font-medium text-slate-500 mt-1">Requested Domain: {client.deployment?.brandData?.domain || "Not provided"}</p>
                                </div>
                                <div className="text-right shrink-0 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Order Started</div>
                                  <div className="text-sm font-black text-slate-700">{new Date(client.deployment?.startTime).toLocaleDateString()}</div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                                <Input 
                                    placeholder="Paste Vercel Live URL here..." 
                                    className="flex-1 bg-slate-50 border-slate-200 text-sm font-medium h-14 rounded-xl focus:border-indigo-400 focus:bg-white"
                                    value={vercelLinks[client.id] || ""}
                                    onChange={(e) => setVercelLinks({...vercelLinks, [client.id]: e.target.value})}
                                />
                                <Button onClick={() => handleMarkWebsiteLive(client.id)} disabled={processing === client.id} className="h-14 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-md whitespace-nowrap">
                                    Mark as Live <Globe size={18} className="ml-2"/>
                                </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 3: TASKS === */}
            {activeTab === "TASKS" && (
                <div className="space-y-6">
                    <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Target className="text-emerald-500" /> Pending Action Items
                    </h2>
                    {pendingTasks.length === 0 ? <div className="text-slate-500 bg-white border border-slate-200 p-8 rounded-2xl text-center font-medium">All tasks completed! Great job.</div> : null}
                    
                    <div className="grid grid-cols-1 gap-6">
                    {pendingTasks.map(({ client, task, uniqueKey }) => (
                        <div key={uniqueKey} className="bg-white border border-slate-200 p-6 rounded-[1.5rem] shadow-sm space-y-6 hover:shadow-md transition-all flex flex-col group">
                            <div className="flex justify-between items-start gap-4">
                                <div>
                                    <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2 bg-indigo-50 w-fit px-3 py-1 rounded-lg border border-indigo-100">
                                      <Terminal size={14}/> {client.deployment?.brandData?.name || client.username} • {task.pkgName}
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900">{task.title}</h3>
                                    <p className="text-sm font-medium text-slate-600 mt-2">{task.description}</p>
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-100">
                                <Input 
                                  placeholder="Proof Link (e.g. Google Drive / Live URL)" 
                                  className="flex-1 bg-slate-50 border-slate-200 text-sm font-medium h-14 rounded-xl focus:border-indigo-400 focus:bg-white"
                                  value={proofLinks[task.id] || ""}
                                  onChange={(e) => setProofLinks({...proofLinks, [task.id]: e.target.value})}
                                />
                                <Button onClick={() => handleMarkTaskComplete(client.id, task.id)} disabled={processing === task.id} className="h-14 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-xs rounded-xl shadow-md shrink-0">
                                    Mark Completed <CheckCircle2 size={18} className="ml-2"/>
                                </Button>
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            )}

            {/* === TAB 4: ALL CLIENTS === */}
            {activeTab === "CLIENTS" && (
                <div className="space-y-6">
                  <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                    <Users className="text-indigo-500" /> Client Database
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {clients.map(c => {
                          const isMarketing = !!c.deployment?.selectedMarketingPackage;
                          return (
                          <div key={c.id} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-300 transition-colors flex flex-col">
                              <div className="flex items-start gap-4 mb-5 border-b border-slate-100 pb-4">
                                <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center shrink-0">
                                  <Briefcase className="text-slate-400" size={20} />
                                </div>
                                <div className="overflow-hidden w-full">
                                  <h3 className="text-lg font-black text-slate-900 truncate">{c.deployment?.brandData?.name || c.username}</h3>
                                  <p className="text-xs font-medium text-slate-500 truncate">{c.email}</p>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-3 mb-5 mt-auto">
                                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-widest">Active Plan</span>
                                      <span className="font-extrabold text-indigo-600 text-xs truncate block">
                                        {isMarketing ? 'Marketing' : c.deployment?.selectedTemplate ? 'Website' : 'None'}
                                      </span>
                                  </div>
                                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-widest">Status</span>
                                      <span className={cn("font-extrabold text-xs uppercase", c.websiteStatus === "live" ? "text-emerald-600" : "text-orange-500")}>
                                        {c.websiteStatus === "live" ? "LIVE" : "PENDING"}
                                      </span>
                                  </div>
                              </div>

                              {c.deployment?.vercelUrl && (
                                  <a href={c.deployment.vercelUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors rounded-xl border border-indigo-100 font-bold text-xs uppercase tracking-wider">
                                    Open Live Site <ExternalLink size={16} />
                                  </a>
                              )}
                          </div>
                      )})}
                  </div>
                </div>
            )}

        </ScrollArea>
      </div>
    </main>
  );
}