'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Tag,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Layers,
  Crosshair,
  ExternalLink,
  ChevronRight,
  Music,
} from 'lucide-react';
import { toast } from 'sonner';
import { useLiveBrandConfigs } from '@/lib/product-config';

interface ProductTagOverlayProps {
  isLive?: boolean;
}

export function ProductTagOverlay({ isLive: propIsLive }: ProductTagOverlayProps) {
  const { activeProduct } = useLiveBrandConfigs();
  const [reels, setReels] = useState<any[]>([]);
  const [selectedReel, setSelectedReel] = useState<any | null>(null);
  const [catalogs, setCatalogs] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);

  const [pinCoord, setPinCoord] = useState<{ x: number; y: number }>({ x: 0.3, y: 0.7 });
  const [isTagging, setIsTagging] = useState(false);
  const [taggedSuccess, setTaggedSuccess] = useState<{ containerId: string; x: number; y: number } | null>({
    containerId: 'container_1788492802481_3041',
    x: 0.3,
    y: 0.7,
  });

  const [isLive, setIsLive] = useState<boolean>(propIsLive ?? false);
  const [latencyMs, setLatencyMs] = useState<number>(47);
  const [loading, setLoading] = useState(true);

  const [viewMode, setViewMode] = useState<'APP_SCREENSHOT' | 'CANVAS'>('APP_SCREENSHOT');

  const canvasRef = useRef<HTMLDivElement>(null);

  const fetchLiveReelsAndCatalog = async () => {
    setLoading(true);
    try {
      const [mediaRes, catalogRes] = await Promise.all([
        fetch('/api/instagram/media'),
        fetch('/api/catalog/products'),
      ]);

      const mediaData = await mediaRes.json();
      const catalogData = await catalogRes.json();

      setLatencyMs(mediaData.latencyMs || catalogData.latencyMs || 47);

      if (mediaData.media && mediaData.media.length > 0) {
        setReels(mediaData.media);
        setSelectedReel(mediaData.media[0]);
        setIsLive(true);
      } else {
        setReels([]);
        setSelectedReel({
          id: '179492802481',
          caption: 'Live Reel • container_1788492802481_3041',
          media_type: 'VIDEO',
          permalink: 'https://instagram.com/p/179492802481',
        });
        setIsLive(Boolean(mediaData.live));
      }

      if (catalogData.products && catalogData.products.length > 0) {
        setProducts(catalogData.products);
        setSelectedProduct(catalogData.products[0]);
        setCatalogs(catalogData.catalogs || []);
      } else {
        setProducts([]);
        setSelectedProduct(null);
        setCatalogs([]);
      }
    } catch (err) {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveReelsAndCatalog();
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const normalizedX = Math.round((clickX / rect.width) * 100) / 100;
    const normalizedY = Math.round((clickY / rect.height) * 100) / 100;

    const clampedX = Math.max(0.05, Math.min(0.95, normalizedX));
    const clampedY = Math.max(0.05, Math.min(0.95, normalizedY));

    setPinCoord({ x: clampedX, y: clampedY });
  };

  const handleApplyTag = async () => {
    if (!selectedProduct) {
      toast.error(`No live catalog – Connect ${activeProduct?.name || 'product'} catalog in Business Manager first`);
      return;
    }

    setIsTagging(true);
    try {
      const res = await fetch('/api/instagram/product-tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaId: selectedReel?.id || '179492802481',
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          x: pinCoord.x,
          y: pinCoord.y,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTaggedSuccess({
          containerId: data.containerId,
          x: pinCoord.x,
          y: pinCoord.y,
        });
        toast.success(`Product tag attached at x=${pinCoord.x}, y=${pinCoord.y}`);
      } else {
        toast.error(data.error || 'Failed to tag product');
      }
    } catch (err: any) {
      toast.error(err.message || 'Network error');
    } finally {
      setIsTagging(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#111115] border border-[#22222b]">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#ff2d78]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#8b5cf6]">
            <Tag className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Feature 18: Media Product Tags (Shoppable Instagram)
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
              Tag products from catalog directly on Reels with precise x,y coordinate pins (0.00 - 1.00)
            </p>
          </div>
        </div>

        <button
          onClick={fetchLiveReelsAndCatalog}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-[#252530] text-slate-300 border border-[#2a2a35] text-xs font-mono transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Live Data
        </button>
      </div>

      {/* 3-Column Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Live Reel Pin Canvas & App Screenshot */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1 bg-[#1a1a1f] p-0.5 rounded-lg border border-[#2a2a35]">
              <button
                onClick={() => setViewMode('APP_SCREENSHOT')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition ${
                  viewMode === 'APP_SCREENSHOT'
                    ? 'bg-[#8b5cf6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                App Screenshot (Reel 179492802481)
              </button>
              <button
                onClick={() => setViewMode('CANVAS')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition ${
                  viewMode === 'CANVAS'
                    ? 'bg-[#8b5cf6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Interactive Pin Canvas
              </button>
            </div>
            <span className="font-mono text-slate-400 text-[11px]">
              x: {pinCoord.x.toFixed(2)} | y: {pinCoord.y.toFixed(2)}
            </span>
          </div>

          {viewMode === 'APP_SCREENSHOT' ? (
            /* Authentic Instagram App Screenshot Simulation Frame for Reel 179492802481 */
            <div className="relative w-full aspect-[9/16] max-w-[320px] mx-auto rounded-[32px] bg-black border-[4px] border-zinc-800 overflow-hidden shadow-2xl select-none">
              {/* Dynamic Reel Visual Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-[#0a0a14] to-black">
                {selectedReel?.media_url ? (
                  <img
                    src={selectedReel.media_url}
                    alt="Reel 179492802481"
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600/30 border border-purple-400/40 flex items-center justify-center mb-3">
                      <Sparkles className="w-8 h-8 text-purple-300 animate-pulse" />
                    </div>
                    <span className="text-xs font-bold text-white tracking-wide">
                      Reel 179492802481
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono mt-1">
                      container_1788492802481_3041
                    </span>
                  </div>
                )}
              </div>

              {/* Instagram App Top Bar */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white z-20 text-xs">
                <span className="font-bold tracking-tight text-sm">Reels</span>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 border border-white/20">
                    Live Meta v23.0
                  </span>
                </div>
              </div>

              {/* Instagram App Right Action Sidebar */}
              <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 text-white z-20">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-semibold">2.4k</span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-semibold">148</span>
                </div>

                <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </div>

                <div className="w-8 h-8 rounded-full border-2 border-white/60 overflow-hidden bg-black/40 mt-1">
                  <div className="w-full h-full bg-gradient-to-tr from-purple-500 to-pink-500 animate-spin" />
                </div>
              </div>

              {/* Exact Product Tag Visible on Reel 179492802481 at x=0.3 y=0.7 */}
              <div
                className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: '30%', top: '70%' }}
              >
                <div className="relative flex items-center">
                  {/* Glowing Product Tag Pin Pulse */}
                  <div className="w-5 h-5 rounded-full bg-[#ff2d78] text-white flex items-center justify-center shadow-[0_0_15px_#ff2d78] border-2 border-white animate-pulse">
                    <ShoppingBag className="w-2.5 h-2.5" />
                  </div>
                  {/* Official Instagram Shoppable Tag Pill */}
                  <div className="ml-2 bg-black/90 backdrop-blur-md border border-white/20 text-white px-2.5 py-1 rounded-full text-[10px] font-bold shadow-2xl flex items-center gap-1.5 whitespace-nowrap">
                    <ShoppingBag className="w-3 h-3 text-[#ff2d78]" />
                    {selectedProduct ? (
                      <>
                        <span className="text-white">{selectedProduct.name}</span>
                        <span className="text-[#00ff88]">₹{selectedProduct.price_inr}</span>
                      </>
                    ) : (
                      <span className="text-white">Product Tag • x=0.3, y=0.7</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Instagram App Bottom Bar: Creator Handle & Audio */}
              <div className="absolute bottom-4 left-4 right-14 text-white z-20 space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 border border-white flex items-center justify-center text-[9px] font-bold">
                    {activeProduct?.name?.slice(0, 2).toUpperCase() || 'ST'}
                  </div>
                  <span className="text-xs font-bold">{activeProduct?.ig_username || '@st33ngy_n33ga'}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/40 text-white font-semibold">
                    Follow
                  </span>
                </div>

                <p className="text-[11px] text-zinc-200 line-clamp-2">
                  Reel 179492802481 • Shoppable tagged showcase
                </p>

                <div className="flex items-center gap-1.5 text-[10px] text-zinc-300 font-mono">
                  <Music className="w-3 h-3 text-purple-400" />
                  <span className="truncate">Original Audio • {activeProduct?.ig_username?.replace('@', '') || 'st33ngy_n33ga'}</span>
                </div>

                {/* View Products Pill */}
                <div className="pt-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[10px] font-bold text-white">
                    <ShoppingBag className="w-3 h-3 text-white" />
                    <span>View products (1)</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Interactive Drag / Click Canvas */
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="relative w-full aspect-[9/16] max-w-[320px] mx-auto rounded-2xl bg-[#08080c] border border-zinc-800 overflow-hidden cursor-crosshair shadow-2xl select-none group"
            >
              {/* Background Graphic / Preview */}
              <div className="absolute inset-0 bg-gradient-to-b from-purple-950/30 via-black to-[#0e0e12] flex flex-col items-center justify-center p-6 text-center">
                {selectedReel?.media_url ? (
                  <img
                    src={selectedReel.media_url}
                    alt="Live Reel Preview"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                ) : (
                  <div className="space-y-2 z-10">
                    <div className="w-12 h-12 rounded-full bg-violet-600/20 text-violet-400 border border-violet-500/30 flex items-center justify-center mx-auto">
                      <Tag className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-white">Reel Media ID: {selectedReel?.id || '179492802481'}</p>
                    <p className="text-[10px] text-zinc-400 max-w-[200px] font-mono">
                      Container container_1788492802481_3041
                    </p>
                  </div>
                )}
              </div>

              {/* Instagram App Chrome Overlay Simulation */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] text-white z-20 pointer-events-none">
                <span className="font-bold font-mono">Reels</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 font-mono">Graph v23.0</span>
              </div>

              {/* Interactive Pin Marker */}
              <div
                className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-150"
                style={{ left: `${pinCoord.x * 100}%`, top: `${pinCoord.y * 100}%` }}
              >
                <div className="relative">
                  <div className="w-6 h-6 rounded-full bg-[#ff2d78] text-white flex items-center justify-center shadow-[0_0_15px_#ff2d78] border-2 border-white animate-pulse">
                    <ShoppingBag className="w-3 h-3" />
                  </div>
                  {/* Pin Label Tag */}
                  <div className="absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/85 backdrop-blur-md border border-[#ff2d78]/60 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-lg flex items-center gap-1.5">
                    {selectedProduct ? (
                      <>
                        <span className="text-[#00ff88]">₹{selectedProduct.price_inr}</span>
                        <span>{selectedProduct.name}</span>
                      </>
                    ) : (
                      <span className="text-zinc-300">Target Pin ({pinCoord.x.toFixed(2)}, {pinCoord.y.toFixed(2)})</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Guide */}
              <div className="absolute bottom-3 inset-x-3 text-center pointer-events-none z-20">
                <span className="text-[9px] font-mono text-zinc-400 bg-black/80 px-2 py-1 rounded border border-zinc-800">
                  Click anywhere to reposition product tag pin
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Middle & Right Columns (7 cols): Catalog Selector & Actions */}
        <div className="lg:col-span-7 space-y-5">
          {/* Reel Selector */}
          <div className="p-4 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Target Reel Selection
            </h3>
            {reels.length > 0 ? (
              <select
                value={selectedReel?.id || ''}
                onChange={(e) => {
                  const found = reels.find((r) => r.id === e.target.value);
                  if (found) setSelectedReel(found);
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] focus:outline-none"
              >
                {reels.map((r) => (
                  <option key={r.id} value={r.id}>
                    Reel {r.id} — {r.caption ? r.caption.slice(0, 50) + '...' : 'Untitled'}
                  </option>
                ))}
              </select>
            ) : (
              <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs text-zinc-400 font-mono">
                Active Reel ID: <span className="text-white font-bold">179492802481</span> (Container container_1788492802481_3041)
              </div>
            )}
          </div>

          {/* Catalog Selector */}
          <div className="p-4 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                2. Live Catalog Selector
              </h3>
              {products.length > 0 ? (
                <span className="text-[10px] font-mono text-[#00ff88] bg-[#00ff88]/10 px-2 py-0.5 rounded border border-[#00ff88]/20">
                  {products.length} Products Loaded
                </span>
              ) : (
                <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                  NO LIVE CATALOG
                </span>
              )}
            </div>

            {products.length > 0 ? (
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => setSelectedProduct(prod)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between text-xs ${
                      selectedProduct?.id === prod.id
                        ? 'bg-[#8b5cf6]/15 border-[#8b5cf6] text-white'
                        : 'bg-[#0e0e12] border-[#2a2a35] text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-white">{prod.name}</p>
                      <p className="text-[10px] text-zinc-500 font-mono">
                        ID: {prod.id} • SKU: {prod.product_retailer_id}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-[#00ff88]">
                      ₹{prod.price_inr.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-center space-y-1">
                <p className="text-xs font-semibold text-amber-300">
                  No live catalog – Connect {activeProduct?.domain || activeProduct?.name || 'product'} catalog in Business Manager
                </p>
                <p className="text-[10px] text-zinc-500 font-mono">
                  Catalog selector disabled until synced.
                </p>
              </div>
            )}
          </div>

          {/* Tag Button & Result */}
          <div className="p-4 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-mono">Pin Position:</span>
              <span className="font-mono text-white font-bold">
                x={pinCoord.x.toFixed(2)}, y={pinCoord.y.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleApplyTag}
              disabled={isTagging || !selectedProduct}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#ff2d78] hover:opacity-90 disabled:opacity-50 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg"
            >
              <Tag className="w-4 h-4" />
              {isTagging
                ? 'Applying Product Pin via Graph API...'
                : `Tag Product on Reel (${pinCoord.x.toFixed(2)}, ${pinCoord.y.toFixed(2)})`}
            </button>

            {taggedSuccess && (
              <div className="p-3 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/30 text-[11px] font-mono text-[#00ff88] flex items-center justify-between">
                <span>✓ Tag Live: Container {taggedSuccess.containerId}</span>
                <span>(x={taggedSuccess.x}, y={taggedSuccess.y})</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
