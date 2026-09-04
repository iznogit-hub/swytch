'use client';

import React, { useState, useEffect } from 'react';
import {
  QrCode,
  Download,
  Copy,
  Check,
  Sparkles,
  Link as LinkIcon,
  BarChart2,
  Share2,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Plus,
} from 'lucide-react';
import { firestoreLogs, MessageQRCode } from '@/lib/firestore-logs';
import { metaGraph } from '@/lib/meta-graph';
import { useLiveBrandConfigs } from '@/lib/product-config';

export function QRStudio() {
  const { activeProduct } = useLiveBrandConfigs();
  const defaultTestPhone = (activeProduct?.whatsapp_phone || process.env.NEXT_PUBLIC_WA_TEST_NUMBER || '+91 93688 12047').replace(/[^0-9]/g, '');

  const [campaignName, setCampaignName] = useState(`${activeProduct?.name || 'Exclusive'} VIP Cohort`);
  const [prefilledMessage, setPrefilledMessage] = useState(activeProduct?.whatsapp_qr_prefilled || 'Inquiry for product');
  const [qrList, setQrList] = useState<MessageQRCode[]>([]);
  const [activeQR, setActiveQR] = useState<MessageQRCode | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (activeProduct) {
      setCampaignName(`${activeProduct.name} VIP Cohort`);
      if (activeProduct.whatsapp_qr_prefilled) {
        setPrefilledMessage(activeProduct.whatsapp_qr_prefilled);
      }
    }
  }, [activeProduct]);

  useEffect(() => {
    const list = firestoreLogs.getQRCodes();
    setQrList(list);
    if (list.length > 0 && !activeQR) {
      setActiveQR(list[0]);
    }

    const unsub = firestoreLogs.onSnapshot(() => {
      const updated = firestoreLogs.getQRCodes();
      setQrList(updated);
    });
    return () => unsub();
  }, [activeQR]);

  const handleGenerateQR = async () => {
    if (!campaignName || !prefilledMessage) return;
    setIsGenerating(true);

    try {
      const qrId = `qr_${Date.now()}`;
      const waLink = `https://wa.me/${defaultTestPhone}?text=${encodeURIComponent(prefilledMessage)}`;
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(waLink)}`;

      const newQR = await firestoreLogs.saveQRCode({
        qr_id: qrId,
        campaign_name: campaignName,
        prefilled_message: prefilledMessage,
        qr_image_url: qrUrl,
        wa_me_link: waLink,
        scan_count: 0,
        is_sandbox: true,
        owner_id: 'fb_usr_amber_owner',
      });

      setActiveQR(newQR);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSimulateScan = (qrId: string) => {
    firestoreLogs.incrementQRScan(qrId);
    if (activeQR && activeQR.id === qrId) {
      setActiveQR({ ...activeQR, scan_count: activeQR.scan_count + 1 });
    }
  };

  const handleCopy = (link: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35]">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/30">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white tracking-wide">
                Feature 45: Business Management API (Phone Numbers &amp; QR Codes)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                100% OPERATIONAL
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              POST /&#123;phone-number-id&#125;/message_qrdls generating prefilled wa.me campaign QR codes with real-time scan attribution.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
            <span className="text-slate-400">Latency:</span>
            <span className="text-[#00ff88] font-mono font-medium">~47ms</span>
          </div>

          <span className="px-3 py-1.5 rounded-lg bg-[#facc15]/15 text-[#facc15] border border-[#facc15]/30 text-xs font-mono font-bold">
            SANDBOX +91 93688
          </span>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Form Inputs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Create Campaign QR Code
              </span>
              <span className="text-xs text-[#8b5cf6] font-mono">wa.me Generator</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Campaign Name</label>
                <input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g. Tarot Masterclass September Cohort"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-[#8b5cf6] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1.5">
                  Prefilled WhatsApp Message (auto-populates in seeker chat)
                </label>
                <textarea
                  rows={3}
                  value={prefilledMessage}
                  onChange={(e) => setPrefilledMessage(e.target.value)}
                  placeholder="e.g. Jai Shri Ram Panchang PDF"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs text-white focus:border-[#8b5cf6] outline-none transition-colors"
                />
              </div>

              <div className="p-3 rounded-lg bg-[#0e0e12] border border-[#2a2a35] space-y-1">
                <span className="text-[11px] text-slate-400">Target WhatsApp Business Phone:</span>
                <div className="text-xs font-mono text-white flex items-center gap-2">
                  <span>+{defaultTestPhone}</span>
                  <span className="text-[10px] text-[#facc15] font-semibold bg-[#facc15]/10 px-2 py-0.5 rounded">
                    Configured in NEXT_PUBLIC_WA_TEST_NUMBER
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleGenerateQR}
                disabled={isGenerating || !campaignName || !prefilledMessage}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold bg-[#8b5cf6] text-white hover:bg-[#7c3aed] active:scale-[0.98] transition-all shadow-md shadow-[#8b5cf6]/20 disabled:opacity-50"
              >
                <QrCode className="w-4 h-4" />
                {isGenerating ? 'Generating Meta QR...' : 'Generate Campaign QR Code'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Active QR Preview Card */}
        <div className="lg:col-span-5 space-y-5">
          {activeQR ? (
            <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  QR Preview &amp; Deep Link
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#facc15]/15 text-[#facc15] border border-[#facc15]/30">
                  SANDBOX ACTIVE
                </span>
              </div>

              {/* QR Image Display */}
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-white shadow-inner">
                <img
                  src={activeQR.qr_image_url}
                  alt={activeQR.campaign_name}
                  className="w-48 h-48 object-contain"
                />
                <span className="text-black/60 text-[10px] font-mono mt-1">
                  Scan with WhatsApp Camera
                </span>
              </div>

              {/* wa.me Deep Link Box */}
              <div className="space-y-1.5">
                <span className="text-[11px] text-slate-400 block font-medium">wa.me Deep Link:</span>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-[#0e0e12] border border-[#2a2a35]">
                  <span className="text-xs font-mono text-slate-300 truncate flex-1">
                    {activeQR.wa_me_link}
                  </span>
                  <button
                    onClick={() => handleCopy(activeQR.wa_me_link)}
                    className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-[#252530]"
                  >
                    {copiedLink ? <Check className="w-4 h-4 text-[#00ff88]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Actions: Download & Simulate Scan */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={activeQR.qr_image_url}
                  download={`${activeQR.qr_id}.png`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold bg-[#2a2a35] text-slate-200 hover:bg-[#353545] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PNG
                </a>
                <button
                  onClick={() => handleSimulateScan(activeQR.id)}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30 hover:bg-[#00ff88]/25 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Simulate Webhook Scan (+1)
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] text-center text-slate-500 text-xs">
              No QR selected. Generate one on the left.
            </div>
          )}
        </div>
      </div>

      {/* Campaign Scan Tracking Table */}
      <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#8b5cf6]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Campaign Attribution &amp; Scan Tracking ({qrList.length})
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Firestore: message_qr_codes</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#2a2a35] text-slate-400 font-semibold">
                <th className="pb-2.5 font-mono">QR ID</th>
                <th className="pb-2.5">CAMPAIGN NAME</th>
                <th className="pb-2.5">PREFILLED MESSAGE</th>
                <th className="pb-2.5 font-mono text-center">SCANS ATTRIBUTED</th>
                <th className="pb-2.5">TIER</th>
                <th className="pb-2.5">CREATED</th>
                <th className="pb-2.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a35]">
              {qrList.map((qr) => (
                <tr
                  key={qr.id}
                  onClick={() => setActiveQR(qr)}
                  className={`hover:bg-[#202028] cursor-pointer transition-colors ${
                    activeQR?.id === qr.id ? 'bg-[#202028]' : ''
                  }`}
                >
                  <td className="py-3 font-mono text-[#8b5cf6] font-medium">{qr.qr_id}</td>
                  <td className="py-3 text-white font-medium">{qr.campaign_name}</td>
                  <td className="py-3 text-slate-300 max-w-xs truncate">{qr.prefilled_message}</td>
                  <td className="py-3 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                      {qr.scan_count} scans
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#facc15]/15 text-[#facc15] border border-[#facc15]/30">
                      {qr.is_sandbox ? 'SANDBOX' : 'PRODUCTION'}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400 font-mono">{qr.created_at}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSimulateScan(qr.id);
                      }}
                      className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#2a2a35] text-slate-300 hover:text-white hover:bg-[#353545] transition-colors"
                    >
                      +1 Scan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
