'use client';

import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  CreditCard,
  QrCode,
  FileText,
  CheckCircle2,
  Send,
  Sparkles,
  Layers,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Eye,
  Download,
  AlertCircle,
  PackageOpen,
} from 'lucide-react';
import {
  waCommerce,
  SHINING_TAROT_CATALOG,
} from '@/lib/whatsapp/commerce';
import { firestoreLogs, CommerceOrder, WhatsAppCommerceLog, CommerceProduct } from '@/lib/firestore-logs';
import { toast } from 'sonner';
import { useLiveBrandConfigs } from '@/lib/product-config';

interface CommerceBuilderProps {
  isLive?: boolean;
}

export function CommerceBuilder({ isLive: propIsLive }: CommerceBuilderProps) {
  const { activeProduct } = useLiveBrandConfigs();
  const defaultTestPhone = activeProduct?.whatsapp_phone || process.env.NEXT_PUBLIC_WA_TEST_NUMBER || '+91 93688 12047';

  const [products, setProducts] = useState<CommerceProduct[]>([]);
  const [catalogs, setCatalogs] = useState<any[]>([]);
  const [selectedCatalog, setSelectedCatalog] = useState<string>('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [catalogMessage, setCatalogMessage] = useState<string>('');
  const [loadingCatalog, setLoadingCatalog] = useState<boolean>(true);

  const [messageType, setMessageType] = useState<'SPM' | 'MPM'>('MPM');
  const [recipientPhone, setRecipientPhone] = useState(defaultTestPhone);
  const [upiId, setUpiId] = useState(activeProduct?.upi_id || 'iznoatwork@okicici');
  const [upiAmount, setUpiAmount] = useState(9999);
  const [upiNote, setUpiNote] = useState(`${activeProduct?.name || 'Exclusive'} VIP Order`);
  const [orders, setOrders] = useState<CommerceOrder[]>([]);
  const [commerceLogs, setCommerceLogs] = useState<WhatsAppCommerceLog[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [lastDispatched, setLastDispatched] = useState<string | null>(null);

  useEffect(() => {
    if (activeProduct) {
      if (activeProduct.whatsapp_phone) setRecipientPhone(activeProduct.whatsapp_phone);
      if (activeProduct.upi_id) setUpiId(activeProduct.upi_id);
      setUpiNote(`${activeProduct.name} VIP Order`);
    }
  }, [activeProduct]);

  const fetchLiveCatalog = async () => {
    setLoadingCatalog(true);
    try {
      const res = await fetch('/api/catalog/products');
      const data = await res.json();

      setIsLive(Boolean(data.live && data.products?.length > 0));
      setLatencyMs(data.latencyMs || 47);
      setCatalogs(data.catalogs || []);
      setProducts(data.products || []);
      setCatalogMessage(data.message || '');

      if (data.catalogs?.length > 0) {
        setSelectedCatalog(data.catalogs[0].id);
      }
      if (data.products?.length > 0) {
        setSelectedProducts(data.products.slice(0, 3).map((p: any) => p.id));
        setUpiAmount(data.products[0].price_inr || 499);
      } else {
        setSelectedProducts([]);
      }
    } catch (err) {
      setIsLive(false);
      setProducts([]);
      setCatalogMessage(`No live catalog – Connect ${activeProduct?.domain || 'product'} catalog in Business Manager`);
    } finally {
      setLoadingCatalog(false);
    }
  };

  useEffect(() => {
    fetchLiveCatalog();
    setOrders(firestoreLogs.getCommerceOrders());
    setCommerceLogs(firestoreLogs.getWhatsAppCommerceLogs());

    const unsub = firestoreLogs.onSnapshot(() => {
      setOrders(firestoreLogs.getCommerceOrders());
      setCommerceLogs(firestoreLogs.getWhatsAppCommerceLogs());
    });
    return () => unsub();
  }, []);

  const upiPayload = waCommerce.generateUPIPayment(upiAmount, upiNote, upiId, activeProduct?.name || 'SWYTCH Commerce');

  const toggleProduct = (productId: string) => {
    if (selectedProducts.includes(productId)) {
      if (selectedProducts.length > 1) {
        setSelectedProducts(selectedProducts.filter((id) => id !== productId));
      }
    } else {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const handleDispatch = async () => {
    if (products.length === 0) {
      toast.error('No live catalog products available to dispatch');
      return;
    }

    setIsSending(true);
    try {
      const chosen = products.filter((p) => selectedProducts.includes(p.id));
      const res = await waCommerce.dispatchCommerceMessage({
        type: messageType,
        products: chosen.length > 0 ? chosen : [products[0]],
        recipientPhone,
      });

      setLastDispatched(res.messageId);
      toast.success(`WhatsApp ${messageType} message sent to ${recipientPhone}`);
    } catch (err: any) {
      toast.error(err.message || 'Dispatch failed');
    } finally {
      setIsSending(false);
    }
  };

  const selectedItems = products.filter((p) => selectedProducts.includes(p.id));
  const totalValue = selectedItems.reduce((acc, curr) => acc + curr.price_inr, 0);

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 44: WhatsApp Commerce, SPM/MPM &amp; UPI
              </h2>
              {isLive ? (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                  LIVE Graph API v23.0 – Latency ~{latencyMs}ms
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  NO LIVE DATA
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Graph API v23.0 • Single Product Messages (SPM), Multi-Product Carousels (MPM) &amp; India UPI Links
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchLiveCatalog}
            disabled={loadingCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingCatalog ? 'animate-spin' : ''}`} />
            Refresh Catalog
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Catalog & Products */}
        <div className="lg:col-span-7 space-y-5">
          {/* Step 1: Catalog Selector */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#8b5cf6] text-white text-xs flex items-center justify-center font-bold">
                  1
                </span>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Meta Product Catalog
                </h3>
              </div>
              {catalogs.length > 0 ? (
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                  {catalogs.length} ACTIVE CATALOG{catalogs.length > 1 ? 'S' : ''}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  DISCONNECTED
                </span>
              )}
            </div>

            {catalogs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {catalogs.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => setSelectedCatalog(cat.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                      selectedCatalog === cat.id
                        ? 'bg-[#8b5cf6]/15 border-[#8b5cf6] text-white'
                        : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{cat.name || 'Official Catalog'}</span>
                      <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 font-mono">
                      Catalog ID: {cat.id}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-center space-y-2">
                <PackageOpen className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-xs font-semibold text-white">
                  No live catalog – Connect {activeProduct?.domain || activeProduct?.name || 'product'} catalog in Business Manager
                </p>
                <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                  To dispatch SPM/MPM messages, connect your Meta Commerce catalog to WABA {activeProduct?.whatsapp_phone || '+91 93688 12047'} in Meta Business Suite.
                </p>
              </div>
            )}
          </div>

          {/* Step 2: Product Grid */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#8b5cf6] text-white text-xs flex items-center justify-center font-bold">
                  2
                </span>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Live Catalog Products ({products.length})
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-mono">Currency: INR (₹)</span>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {products.map((prod) => {
                  const isSelected = selectedProducts.includes(prod.id);
                  return (
                    <div
                      key={prod.id}
                      onClick={() => toggleProduct(prod.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#8b5cf6]/10 border-[#8b5cf6] shadow-sm shadow-[#8b5cf6]/20'
                          : 'bg-[#0e0e12] border-[#2a2a35] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-semibold text-white">{prod.name}</div>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="mt-0.5 rounded accent-[#8b5cf6] cursor-pointer"
                        />
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {prod.description}
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-[#00ff88]">
                          ₹{prod.price_inr.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-slate-300 font-mono">
                          {prod.product_retailer_id}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-xs font-semibold text-amber-300">
                  No live catalog – Connect {activeProduct?.domain || activeProduct?.name || 'product'} catalog
                </p>
                <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                  Zero products retrieved from Meta Graph API. No mock fallbacks are used.
                </p>
              </div>
            )}
          </div>

          {/* Step 3: Message Format & Recipient */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#8b5cf6] text-white text-xs flex items-center justify-center font-bold">
                3
              </span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Message Format &amp; Delivery Target
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMessageType('SPM')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  messageType === 'SPM'
                    ? 'bg-[#ff2d78]/15 border-[#ff2d78] text-white'
                    : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400'
                }`}
              >
                <div className="text-xs font-bold text-white">Single Product (SPM)</div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Highlights 1 featured sacrament / PDF reading
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMessageType('MPM')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  messageType === 'MPM'
                    ? 'bg-[#8b5cf6]/15 border-[#8b5cf6] text-white'
                    : 'bg-[#0e0e12] border-[#2a2a35] text-slate-400'
                }`}
              >
                <div className="text-xs font-bold text-white">Multi-Product Carousel (MPM)</div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Up to 30 products with interactive cart checkout
                </div>
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Recipient WhatsApp Phone</label>
              <input
                type="text"
                value={recipientPhone}
                onChange={(e) => setRecipientPhone(e.target.value)}
                placeholder="+91 93688 12047"
                className="w-full px-3.5 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
              />
            </div>

            <button
              onClick={handleDispatch}
              disabled={isSending || products.length === 0}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Dispatching...' : `Dispatch ${messageType} to ${recipientPhone}`}
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): Live Preview & UPI Link */}
        <div className="lg:col-span-5 space-y-5">
          {/* NPCI UPI Deep Link Card */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#00ff88]" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  India NPCI UPI Deep Link
                </h3>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30 font-mono">
                upi://pay
              </span>
            </div>

            <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Total Cart Value:</span>
                <span className="font-mono font-bold text-white">
                  ₹{totalValue > 0 ? totalValue.toLocaleString('en-IN') : upiAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">UPI VPA:</span>
                <span className="font-mono text-[#8b5cf6]">{upiId}</span>
              </div>
              <div className="text-[10px] font-mono text-slate-500 break-all p-2 rounded bg-black/40 border border-zinc-900">
                {upiPayload.deepLink}
              </div>
            </div>
          </div>

          {/* Live Order Audit Table */}
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#8b5cf6]" />
                Live Orders ({orders.length})
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">onSnapshot Active</span>
            </div>

            {orders.length > 0 ? (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-2.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-white">{ord.customer_name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{ord.customer_phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[#00ff88] font-bold">
                        ₹{ord.amount_inr.toLocaleString('en-IN')}
                      </p>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-slate-500">
                No orders received yet. Live orders will stream here automatically.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
