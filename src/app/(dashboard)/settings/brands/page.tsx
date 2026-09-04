'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Store,
  GraduationCap,
  Briefcase,
  Layers,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Globe,
  Instagram,
  Facebook,
  MessageCircle,
  CreditCard,
  X,
  Search,
  Bot,
  Zap,
  Users,
  Send,
  Radio,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  ProductBrandConfig,
  useLiveBrandConfigs,
  saveProductConfig,
  deleteProductConfig,
  setPrimaryActiveProduct,
  toggleProductActive,
  getProductPromptContext,
} from '@/lib/product-config';
import { metaAI } from '@/lib/meta-ai';

export default function BrandsManagerPage() {
  const { products, activeProduct, loading, setActiveProduct, saveProduct, deleteProduct, toggleActive } =
    useLiveBrandConfigs();

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<ProductBrandConfig>>({
    id: '',
    name: '',
    category: 'tarot',
    url: '',
    domain: '',
    ig_username: '@st33ngy_n33ga',
    fb_page_name: '',
    fb_page_id: '',
    fb_page_url: '',
    fb_group_name: '',
    fb_group_id: '',
    fb_group_url: '',
    whatsapp_phone: '+91 93688 12047',
    whatsapp_group_link: '',
    whatsapp_qr_prefilled: '',
    catalog_id: '',
    upi_id: '',
    write_about: '',
    is_active: true,
    is_primary_active: false,
  });

  const [isFetchingCatalog, setIsFetchingCatalog] = useState(false);
  const [liveCatalogs, setLiveCatalogs] = useState<{ id: string; name: string }[]>([]);

  // AI Sandbox Testing State
  const [aiTestIntent, setAiTestIntent] = useState('New seasonal offer release');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiTestResults, setAiTestResults] = useState<{
    caption: string;
    smartDm: string;
    hashtags: string[];
  } | null>(null);

  const displayedProducts = products.filter((prod) => {
    const matchesCategory = activeCategoryFilter === 'all' || prod.category === activeCategoryFilter;
    const matchesSearch =
      !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prod.write_about && prod.write_about.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      id: '',
      name: '',
      category: activeCategoryFilter === 'all' ? 'tarot' : activeCategoryFilter,
      url: '',
      domain: '',
      ig_username: '@st33ngy_n33ga',
      fb_page_name: '',
      fb_page_id: '',
      fb_page_url: '',
      fb_group_name: '',
      fb_group_id: '',
      fb_group_url: '',
      whatsapp_phone: '+91 93688 12047',
      whatsapp_group_link: '',
      whatsapp_qr_prefilled: '',
      catalog_id: '',
      upi_id: '',
      write_about: '',
      is_active: true,
      is_primary_active: false,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prod: ProductBrandConfig) => {
    setEditingId(prod.id);
    setFormData({ ...prod });
    setIsModalOpen(true);
  };

  const handleFetchLiveCatalogs = async () => {
    setIsFetchingCatalog(true);
    try {
      const res = await fetch('/api/catalog/products');
      const data = await res.json();
      if (data.catalogs && data.catalogs.length > 0) {
        setLiveCatalogs(data.catalogs);
        setFormData((prev) => ({ ...prev, catalog_id: data.catalogs[0].id }));
        toast.success(`Retrieved ${data.catalogs.length} live catalog(s) from Meta Graph API`);
      } else {
        toast.info('No live catalogs detected on Meta WABA account');
      }
    } catch {
      toast.error('Failed to query Meta catalog endpoint');
    } finally {
      setIsFetchingCatalog(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      toast.error('Product name is required');
      return;
    }

    const slug =
      editingId ||
      formData.id?.trim() ||
      formData.name.toLowerCase().replace(/[^a-z0-9]/g, '-');

    try {
      await saveProduct({
        ...formData,
        id: slug,
        name: formData.name.trim(),
        category: formData.category || 'tarot',
        is_active: formData.is_active ?? true,
        is_primary_active: Boolean(formData.is_primary_active),
      });

      toast.success(`Product "${formData.name}" saved to Firestore brand_configs`);
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to save product config');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"? This requires Admin permissions.`)) {
      try {
        await deleteProduct(id);
        toast.success(`Product "${name}" removed`);
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete product');
      }
    }
  };

  const handleTestAIGeneration = async () => {
    setIsGeneratingAI(true);
    try {
      const [captionsResult, dmResult] = await Promise.all([
        metaAI.generateCaptions(aiTestIntent, undefined, undefined, undefined, activeProduct),
        metaAI.generateSmartDM(
          `Hey, I want to know more about ${activeProduct.name} and pricing!`,
          { username: 'seeker_amber' },
          undefined,
          activeProduct
        ),
      ]);

      setAiTestResults({
        caption: captionsResult.captions[0],
        smartDm: dmResult,
        hashtags: captionsResult.hashtags,
      });

      toast.success(`AI generated content strictly for active product: ${activeProduct.name}`);
    } catch (err: any) {
      toast.error(err.message || 'AI Generation failed');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0e] text-white p-6 md:p-8 space-y-8">
      {/* Top Banner with Active Product Spotlight */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-3xl bg-[#111116] border border-[#22222d] shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-gradient-to-br from-[#8b5cf6]/10 to-[#ff2d78]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4 z-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#8b5cf6] to-[#ff2d78] p-0.5 shadow-lg shadow-[#8b5cf6]/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#111116] rounded-[14px] flex items-center justify-center text-[#8b5cf6]">
              <Layers className="w-7 h-7" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight">
                Product &amp; Multi-Brand Engine
              </h1>
              <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                LIVE FIRESTORE onSnapshot
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Self-serve manager for your Facebook Pages/Groups, WhatsApp, Instagram &amp; in-app LLaMA AI context.
            </p>
          </div>
        </div>

        {/* Current Active Product Pill */}
        <div className="flex items-center gap-3 z-10">
          <div className="p-2.5 rounded-2xl bg-[#161622] border border-[#2a2a3e] flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#00ff88] animate-pulse" />
            <div className="text-xs">
              <span className="text-[10px] text-slate-400 block font-mono">ACTIVE PRODUCT (AI Context):</span>
              <span className="font-bold text-white text-sm">{activeProduct?.name || 'Shining Tarot'}</span>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 active:scale-[0.98] text-white text-xs font-bold transition shadow-lg shadow-[#8b5cf6]/25"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* AI Context Card: What LLaMA 3 70B Learns & Tests */}
      <div className="rounded-3xl bg-[#121218] border border-[#2a2a3a] p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#22222d]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-[#8b5cf6] flex items-center justify-center border border-purple-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>In-App LLaMA 3 AI Context: {activeProduct?.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">
                  Autonomous Persona Trained
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                All viral hooks, captions, DMs, and suggestions in SWYTCH OS are strictly grounded in this active product.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={aiTestIntent}
              onChange={(e) => setAiTestIntent(e.target.value)}
              placeholder="Test prompt or marketing intent..."
              className="px-3 py-1.5 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-xs text-white placeholder:text-slate-500 focus:border-[#8b5cf6] focus:outline-none min-w-[200px]"
            />
            <button
              onClick={handleTestAIGeneration}
              disabled={isGeneratingAI}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs font-bold transition disabled:opacity-50"
            >
              <Zap className={`w-3.5 h-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
              <span>{isGeneratingAI ? 'Generating...' : 'Test AI Generation'}</span>
            </button>
          </div>
        </div>

        {/* AI System Context Snippet Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-[#0a0a0e] border border-[#22222d] space-y-1 font-mono text-[11px]">
            <span className="text-slate-400 uppercase tracking-wider text-[10px] block">
              Injected LLaMA System Persona:
            </span>
            <p className="text-purple-300 line-clamp-3">
              &quot;You are the dedicated AI marketing engine for {activeProduct?.name} ({activeProduct?.category}). Domain: {activeProduct?.domain}. Only output content relevant to {activeProduct?.name}. Official WhatsApp: {activeProduct?.whatsapp_phone}. UPI: {activeProduct?.upi_id}.&quot;
            </p>
            <p className="text-[10px] text-slate-500 line-clamp-1 pt-1">
              Knowledge Base: {activeProduct?.write_about || 'Default product knowledge active.'}
            </p>
          </div>

          {/* Test AI Result */}
          <div className="p-3.5 rounded-xl bg-[#0a0a0e] border border-[#22222d] space-y-1.5">
            <span className="text-[#00ff88] uppercase tracking-wider text-[10px] font-mono font-bold block flex items-center justify-between">
              <span>Live AI Output Sample:</span>
              <span className="text-slate-500">{activeProduct?.name}</span>
            </span>
            {aiTestResults ? (
              <div className="space-y-1 text-xs">
                <p className="text-slate-200 line-clamp-2 text-[11px] leading-relaxed">
                  {aiTestResults.caption}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {aiTestResults.hashtags.slice(0, 4).map((h) => (
                    <span key={h} className="text-[10px] font-mono text-purple-400">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                Click &quot;Test AI Generation&quot; above to preview how LLaMA crafts captions and DMs strictly for {activeProduct?.name}.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Category Tabs: Tarot | E-Commerce | Courses | Services | All */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#22222d] pb-4">
        <div className="flex flex-wrap items-center gap-2 bg-[#121218] p-1.5 rounded-2xl border border-[#22222d]">
          <button
            onClick={() => setActiveCategoryFilter('tarot')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeCategoryFilter === 'tarot'
                ? 'bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span>Tarot &amp; Guidance</span>
            <span className="ml-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 border border-white/10">
              {products.filter((p) => p.category === 'tarot').length}
            </span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('ecommerce')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeCategoryFilter === 'ecommerce'
                ? 'bg-gradient-to-r from-[#ff2d78] to-[#e11d48] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Store className="w-4 h-4 text-pink-300" />
            <span>E-Commerce &amp; Retail</span>
            <span className="ml-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 border border-white/10">
              {products.filter((p) => p.category === 'ecommerce').length}
            </span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('course')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeCategoryFilter === 'course'
                ? 'bg-gradient-to-r from-[#00ff88] to-[#059669] text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Courses &amp; Digital</span>
            <span className="ml-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 border border-black/20">
              {products.filter((p) => p.category === 'course').length}
            </span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('service')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeCategoryFilter === 'service'
                ? 'bg-gradient-to-r from-[#facc15] to-[#d97706] text-black shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Services &amp; Agency</span>
            <span className="ml-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/40 border border-black/20">
              {products.filter((p) => p.category === 'service').length}
            </span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('all')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
              activeCategoryFilter === 'all'
                ? 'bg-[#252532] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>All ({products.length})</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products by name, domain, knowledge..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#121218] border border-[#22222d] text-xs text-white placeholder:text-slate-500 focus:border-[#8b5cf6] focus:outline-none"
          />
        </div>
      </div>

      {/* Products Table Card */}
      <div className="rounded-3xl bg-[#111116] border border-[#22222d] shadow-xl overflow-hidden">
        <div className="p-5 border-b border-[#22222d] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#8b5cf6]" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Registered Products &amp; Brands ({displayedProducts.length})
            </h2>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Collection: <code className="text-purple-300">brand_configs</code>
          </span>
        </div>

        {displayedProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#16161f] text-slate-400 uppercase text-[10px] font-mono border-b border-[#22222d]">
                <tr>
                  <th className="p-4">Active Switch</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Domain / Website</th>
                  <th className="p-4">Facebook Page &amp; Group</th>
                  <th className="p-4">WhatsApp &amp; Instagram</th>
                  <th className="p-4">Catalog &amp; UPI</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22222d] text-slate-200">
                {displayedProducts.map((prod) => {
                  const isPrimary = prod.is_primary_active;
                  return (
                    <tr
                      key={prod.id}
                      className={`transition-colors ${
                        isPrimary ? 'bg-[#8b5cf6]/10 border-l-2 border-[#8b5cf6]' : 'hover:bg-[#161620]'
                      }`}
                    >
                      {/* 1-Click Active Switch */}
                      <td className="p-4">
                        <button
                          onClick={() => {
                            setActiveProduct(prod.id);
                            toast.success(`Active product switched to: ${prod.name}`);
                          }}
                          className={`px-3 py-1 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1.5 transition border ${
                            isPrimary
                              ? 'bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/40 shadow-sm shadow-[#00ff88]/20'
                              : 'bg-zinc-800/80 text-zinc-400 border-zinc-700 hover:text-white hover:border-zinc-500'
                          }`}
                        >
                          <Radio className={`w-3 h-3 ${isPrimary ? 'fill-[#00ff88] text-[#00ff88]' : ''}`} />
                          <span>{isPrimary ? 'AI ACTIVE' : 'Make Active'}</span>
                        </button>
                      </td>

                      {/* Name & Write About */}
                      <td className="p-4">
                        <div>
                          <span className="font-bold text-white text-sm block">{prod.name}</span>
                          <span className="text-[10px] font-mono text-purple-400">id: {prod.id}</span>
                          {prod.write_about && (
                            <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 max-w-[220px]">
                              {prod.write_about}
                            </p>
                          )}
                        </div>
                      </td>

                      {/* Category Badge */}
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30 inline-flex items-center gap-1 uppercase font-mono">
                          {prod.category}
                        </span>
                      </td>

                      {/* URL & Domain */}
                      <td className="p-4">
                        <a
                          href={prod.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-300 hover:text-[#00ff88] flex items-center gap-1.5 font-mono text-[11px] transition"
                        >
                          <Globe className="w-3.5 h-3.5 text-slate-500" />
                          <span className="truncate max-w-[150px]">{prod.domain || prod.url}</span>
                          <ExternalLink className="w-3 h-3 text-slate-500" />
                        </a>
                      </td>

                      {/* Facebook Page & Group */}
                      <td className="p-4 space-y-1">
                        {prod.fb_page_url ? (
                          <a
                            href={prod.fb_page_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-[11px] font-mono text-blue-400 hover:underline"
                          >
                            <Facebook className="w-3 h-3" />
                            <span className="truncate max-w-[140px]">{prod.fb_page_name || prod.fb_page_id}</span>
                          </a>
                        ) : (
                          <span className="text-[10px] text-slate-500 font-mono">Page: {prod.fb_page_id || 'None'}</span>
                        )}

                        {prod.fb_group_url ? (
                          <a
                            href={prod.fb_group_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-[10px] font-mono text-indigo-300 hover:underline"
                          >
                            <Users className="w-3 h-3" />
                            <span className="truncate max-w-[140px]">{prod.fb_group_name || 'Group Link'}</span>
                          </a>
                        ) : (
                          <span className="text-[10px] text-slate-600 block">No group set</span>
                        )}
                      </td>

                      {/* WhatsApp & Instagram */}
                      <td className="p-4 space-y-1">
                        <div className="flex items-center gap-1 text-[11px] font-mono text-pink-400">
                          <Instagram className="w-3 h-3" />
                          <span>{prod.ig_username}</span>
                        </div>
                        {prod.whatsapp_group_link ? (
                          <a
                            href={prod.whatsapp_group_link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 hover:underline"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>WA Group</span>
                          </a>
                        ) : (
                          <span className="text-[10px] text-slate-500 font-mono">{prod.whatsapp_phone}</span>
                        )}
                      </td>

                      {/* Catalog & UPI */}
                      <td className="p-4 space-y-1">
                        <div className="flex items-center gap-1 font-mono text-[11px] text-[#facc15]">
                          <CreditCard className="w-3 h-3" />
                          <span>{prod.upi_id || 'No UPI'}</span>
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 truncate max-w-[130px]">
                          Cat: {prod.catalog_id || 'Not linked'}
                        </div>
                      </td>

                      {/* Active toggle */}
                      <td className="p-4 text-center">
                        <button
                          onClick={() => toggleActive(prod.id, !prod.is_active)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold transition border ${
                            prod.is_active
                              ? 'bg-[#00ff88]/15 text-[#00ff88] border-[#00ff88]/30 hover:bg-[#00ff88]/25'
                              : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:bg-zinc-700'
                          }`}
                        >
                          {prod.is_active ? 'ENABLED' : 'PAUSED'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(prod)}
                            className="p-1.5 rounded-lg bg-[#1f1f2a] hover:bg-[#2c2c3d] text-slate-300 hover:text-white transition"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(prod.id, prod.name)}
                            className="p-1.5 rounded-lg bg-[#2a1a1f] hover:bg-[#3d2028] text-rose-400 hover:text-rose-300 transition"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-sm font-bold text-white">NO LIVE DATA – Add brand in /settings/brands</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No products found matching &quot;{activeCategoryFilter}&quot;. Click &quot;Add New Product&quot; to register your product.
            </p>
            <button
              onClick={openAddModal}
              className="mt-2 px-4 py-2 rounded-xl bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-xs font-bold transition"
            >
              Add First Product
            </button>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-[#121218] border border-[#2a2a38] shadow-2xl p-6 md:p-8 space-y-6 my-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#22222d]">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#8b5cf6]" />
                  {editingId ? 'Edit Product / Brand' : 'Add New Product / Brand'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Configure Facebook Pages/Groups, WhatsApp, Instagram, and LLaMA AI knowledge.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-[#1c1c24] hover:bg-[#282834] text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              {/* Section 1: Core Identity */}
              <div className="space-y-3 p-4 rounded-2xl bg-[#0e0e14] border border-[#22222d]">
                <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-[#8b5cf6]">
                  1. Product Identity &amp; Category
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Product / Brand Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Shining Tarot, Silk & Stone"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-[#8b5cf6] focus:outline-none"
                    >
                      <option value="tarot">Tarot &amp; Guidance</option>
                      <option value="ecommerce">E-Commerce &amp; Retail</option>
                      <option value="course">Courses &amp; Digital</option>
                      <option value="service">Services &amp; Agency</option>
                      <option value="saas">SaaS &amp; Software</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Website URL</label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      placeholder="https://shiningtarot.com"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Domain Name</label>
                    <input
                      type="text"
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      placeholder="shiningtarot.com"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Facebook Pages & Groups */}
              <div className="space-y-3 p-4 rounded-2xl bg-[#0e0e14] border border-[#22222d]">
                <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-blue-400 flex items-center gap-1.5">
                  <Facebook className="w-3.5 h-3.5" />
                  <span>2. Facebook Page &amp; Group Assets</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Page Name</label>
                    <input
                      type="text"
                      value={formData.fb_page_name}
                      onChange={(e) => setFormData({ ...formData, fb_page_name: e.target.value })}
                      placeholder="Shining Tarot Official"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Page ID (Live API)</label>
                    <input
                      type="text"
                      value={formData.fb_page_id}
                      onChange={(e) => setFormData({ ...formData, fb_page_id: e.target.value })}
                      placeholder="shiningtarot or 109283746"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Page URL</label>
                    <input
                      type="url"
                      value={formData.fb_page_url}
                      onChange={(e) => setFormData({ ...formData, fb_page_url: e.target.value })}
                      placeholder="https://facebook.com/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Group Name</label>
                    <input
                      type="text"
                      value={formData.fb_group_name}
                      onChange={(e) => setFormData({ ...formData, fb_group_name: e.target.value })}
                      placeholder="VIP Seeker Circle"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Group ID</label>
                    <input
                      type="text"
                      value={formData.fb_group_id}
                      onChange={(e) => setFormData({ ...formData, fb_group_id: e.target.value })}
                      placeholder="109283746"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Group Invite Link</label>
                    <input
                      type="url"
                      value={formData.fb_group_url}
                      onChange={(e) => setFormData({ ...formData, fb_group_url: e.target.value })}
                      placeholder="https://facebook.com/groups/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: WhatsApp & Instagram */}
              <div className="space-y-3 p-4 rounded-2xl bg-[#0e0e14] border border-[#22222d]">
                <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>3. WhatsApp &amp; Instagram Channels</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Instagram Handle</label>
                    <input
                      type="text"
                      value={formData.ig_username}
                      onChange={(e) => setFormData({ ...formData, ig_username: e.target.value })}
                      placeholder="@st33ngy_n33ga"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-pink-400 font-mono focus:border-pink-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">WhatsApp Phone</label>
                    <input
                      type="text"
                      value={formData.whatsapp_phone}
                      onChange={(e) => setFormData({ ...formData, whatsapp_phone: e.target.value })}
                      placeholder="+91 93688 12047"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">WhatsApp Group Link</label>
                    <input
                      type="url"
                      value={formData.whatsapp_group_link}
                      onChange={(e) => setFormData({ ...formData, whatsapp_group_link: e.target.value })}
                      placeholder="https://chat.whatsapp.com/invite/..."
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Prefilled WhatsApp Message / Keyword</label>
                  <input
                    type="text"
                    value={formData.whatsapp_qr_prefilled}
                    onChange={(e) => setFormData({ ...formData, whatsapp_qr_prefilled: e.target.value })}
                    placeholder="e.g. Jai Shri Ram Panchang PDF"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Section 4: Catalog ID & UPI */}
              <div className="space-y-3 p-4 rounded-2xl bg-[#0e0e14] border border-[#22222d]">
                <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-[#facc15] flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>4. Payments &amp; Meta Catalog</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">UPI ID / VPA</label>
                    <input
                      type="text"
                      value={formData.upi_id}
                      onChange={(e) => setFormData({ ...formData, upi_id: e.target.value })}
                      placeholder="shiningtarot@upi"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-[#00ff88] font-mono focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-slate-300">Meta Catalog ID</label>
                      <button
                        type="button"
                        onClick={handleFetchLiveCatalogs}
                        disabled={isFetchingCatalog}
                        className="text-[10px] text-[#8b5cf6] hover:underline flex items-center gap-1 font-mono"
                      >
                        <RefreshCw className={`w-3 h-3 ${isFetchingCatalog ? 'animate-spin' : ''}`} />
                        Fetch Live
                      </button>
                    </div>
                    <input
                      type="text"
                      value={formData.catalog_id}
                      onChange={(e) => setFormData({ ...formData, catalog_id: e.target.value })}
                      placeholder="cat_shining_tarot_live"
                      className="w-full px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 5: Knowledge Base for AI Training */}
              <div className="space-y-2 p-4 rounded-2xl bg-[#0e0e14] border border-[#2a2a38]">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-white uppercase text-[11px] tracking-wider text-purple-300 flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5" />
                    <span>5. Product Knowledge Base (Teaches in-app LLaMA 3)</span>
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">Injected into System Prompt</span>
                </div>
                <textarea
                  rows={4}
                  value={formData.write_about}
                  onChange={(e) => setFormData({ ...formData, write_about: e.target.value })}
                  placeholder="Explain your product offerings, target audience, prices, tone of voice, and FAQs. The in-app AI uses this to write authentic captions, answer customer DMs, and recommend products."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0a0e] border border-[#2a2a35] text-white focus:border-[#8b5cf6] focus:outline-none text-xs leading-relaxed"
                />
              </div>

              {/* Make Primary Active Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#14141e] border border-[#2a2a38]">
                <div>
                  <span className="font-bold text-white text-xs block">Set as Primary Active Product</span>
                  <span className="text-[10px] text-slate-400">
                    Makes this product the default across all SWYTCH OS tools &amp; in-app AI brain.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_primary_active}
                    onChange={(e) => setFormData({ ...formData, is_primary_active: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00ff88]"></div>
                </label>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#22222d]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#1c1c24] hover:bg-[#282834] text-slate-300 text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 active:scale-[0.98] text-white text-xs font-bold transition shadow-lg shadow-[#8b5cf6]/25"
                >
                  {editingId ? 'Save Changes' : 'Create Product Config'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
