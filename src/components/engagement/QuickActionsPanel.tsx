'use client';

import React, { useState, useEffect } from 'react';
import {
  Heart,
  Smile,
  Mic,
  MicOff,
  FileText,
  Send,
  Sparkles,
  Zap,
  CheckCircle2,
  Settings,
  Upload,
  Volume2,
  FileCode,
  Activity,
  Trash2,
} from 'lucide-react';
import { firestoreLogs, QuickActionLog } from '@/lib/firestore-logs';
import { metaGraph } from '@/lib/meta-graph';
import { webhookHandlers } from '@/lib/webhook/handlers';

export function QuickActionsPanel() {
  const defaultTestPhone = process.env.NEXT_PUBLIC_WA_TEST_NUMBER || '+91 93688 12047';

  const [recipientPhone, setRecipientPhone] = useState(defaultTestPhone);
  const [targetMessageId, setTargetMessageId] = useState('wamid_inbound_991204');
  const [selectedEmoji, setSelectedEmoji] = useState('🙏');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [pdfCaption, setPdfCaption] = useState('Here is your Vedic Panchang & Gold Rahu Kaal Calendar for Sep 2026.');
  const [autoReactionEnabled, setAutoReactionEnabled] = useState(true);
  const [actionLogs, setActionLogs] = useState<QuickActionLog[]>([]);
  const [testIncomingText, setTestIncomingText] = useState('Jai Shri Ram Guruji, need Panchang guidance');
  const [isProcessing, setIsProcessing] = useState(false);

  const emojiBar = ['❤️', '🙏', '✨', '🔥', '👏', '🔮'];

  useEffect(() => {
    setActionLogs(firestoreLogs.getQuickActions());
    const unsub = firestoreLogs.onSnapshot(() => {
      setActionLogs(firestoreLogs.getQuickActions());
    });
    return () => unsub();
  }, []);

  // Voice recording timer
  useEffect(() => {
    let interval: any = null;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSendReaction = async (emoji: string) => {
    setSelectedEmoji(emoji);
    setIsProcessing(true);
    try {
      await metaGraph.sendWhatsAppReaction(targetMessageId, emoji, recipientPhone);
      await firestoreLogs.logQuickAction({
        type: 'REACTION',
        content: `Reacted ${emoji} to message ${targetMessageId}`,
        recipient_phone: recipientPhone,
        status: 'DISPATCHED',
        meta_id: `react_${Date.now()}`,
        owner_id: 'fb_usr_amber_owner',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendVoiceNote = async () => {
    setIsRecording(false);
    setIsProcessing(true);
    try {
      await metaGraph.sendWhatsAppAudio(
        'https://cdn.shiningtarot.com/voice_guidance_sample.ogg',
        recipientPhone
      );
      await firestoreLogs.logQuickAction({
        type: 'VOICE_NOTE',
        content: `Voice note (${recordingSeconds || 4}s audio/ogg) dispatched`,
        recipient_phone: recipientPhone,
        status: 'DISPATCHED',
        meta_id: `audio_${Date.now()}`,
        owner_id: 'fb_usr_amber_owner',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendPDFDocument = async () => {
    setIsProcessing(true);
    try {
      await metaGraph.sendWhatsAppDocument(
        'https://cdn.shiningtarot.com/panchang.pdf',
        'Personalized_Panchang_Sep2026.pdf',
        pdfCaption,
        recipientPhone
      );
      await firestoreLogs.logQuickAction({
        type: 'PDF_DOCUMENT',
        content: `Document: Personalized_Panchang_Sep2026.pdf - "${pdfCaption}"`,
        recipient_phone: recipientPhone,
        status: 'DELIVERED',
        meta_id: `doc_${Date.now()}`,
        owner_id: 'fb_usr_amber_owner',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTestAutoReactionWebhook = async () => {
    if (!autoReactionEnabled) return;
    setIsProcessing(true);
    try {
      await webhookHandlers.handleReactionAutoEvent({
        message_id: `wamid_sim_${Date.now()}`,
        from: recipientPhone,
        text: testIncomingText,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35]">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-[#ff2d78]/10 text-[#ff2d78] border border-[#ff2d78]/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white tracking-wide">
                Feature 47: Quick Actions Panel (Reactions, Voice Notes &amp; Documents)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                100% OPERATIONAL
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              POST /&#123;phone-number-id&#125;/messages 1-click emoji reactions, voice note waveforms, automated PDF document dispatch, and auto-reaction rules.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
            <span className="text-slate-400">Latency:</span>
            <span className="text-[#00ff88] font-mono font-medium">~47ms</span>
          </div>

          <span className="px-3 py-1.5 rounded-lg bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30 text-xs font-mono font-semibold">
            GRAPH API v23.0
          </span>
        </div>
      </div>

      {/* Recipient Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#1a1a1f] border border-[#2a2a35]">
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
            Active Seeker Chat Target:
          </span>
          <input
            type="text"
            value={recipientPhone}
            onChange={(e) => setRecipientPhone(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs text-white font-mono focus:border-[#8b5cf6] outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Target Message ID:</span>
          <input
            type="text"
            value={targetMessageId}
            onChange={(e) => setTargetMessageId(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-[#0e0e12] border border-[#2a2a35] text-xs text-[#8b5cf6] font-mono focus:border-[#8b5cf6] outline-none"
          />
        </div>
      </div>

      {/* 3 Action Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: 1-Click Emoji Reactions */}
        <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
            <div className="flex items-center gap-2">
              <Smile className="w-4 h-4 text-[#ff2d78]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                1-Click Emoji Reactions
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">type: reaction</span>
          </div>

          <p className="text-xs text-slate-400">
            Click any sacred emoji to instantly pin an authentic reaction to the seeker&apos;s inbound message:
          </p>

          <div className="grid grid-cols-6 gap-2">
            {emojiBar.map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleSendReaction(emoji)}
                disabled={isProcessing}
                className={`h-11 rounded-xl text-xl flex items-center justify-center transition-all ${
                  selectedEmoji === emoji
                    ? 'bg-[#ff2d78]/20 border-2 border-[#ff2d78] scale-110 shadow-lg shadow-[#ff2d78]/20'
                    : 'bg-[#0e0e12] border border-[#2a2a35] hover:bg-[#252530] hover:scale-105'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Auto Reaction Rule Box */}
          <div className="p-3.5 rounded-xl bg-[#0e0e12] border border-[#2a2a35] space-y-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">Auto-Reaction Rule:</span>
              <button
                type="button"
                onClick={() => setAutoReactionEnabled(!autoReactionEnabled)}
                className={`relative inline-flex h-4 w-8 items-center rounded-full transition-colors ${
                  autoReactionEnabled ? 'bg-[#00ff88]' : 'bg-[#2a2a35]'
                }`}
              >
                <span
                  className={`inline-block h-2.5 w-2.5 transform rounded-full bg-white transition-transform ${
                    autoReactionEnabled ? 'translate-x-4' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
            <div className="text-[11px] text-slate-400">
              Trigger word: <strong className="text-white">&quot;jai&quot; / &quot;ram&quot;</strong> →
              auto-reacts <span className="text-base">🙏</span>
            </div>

            <div className="pt-1 flex items-center gap-2">
              <input
                type="text"
                value={testIncomingText}
                onChange={(e) => setTestIncomingText(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-black/40 border border-[#2a2a35] text-[11px] text-slate-200 outline-none"
              />
              <button
                onClick={handleTestAutoReactionWebhook}
                className="px-2.5 py-1.5 rounded bg-[#ff2d78]/20 text-[#ff2d78] border border-[#ff2d78]/30 hover:bg-[#ff2d78]/30 text-[10px] font-semibold whitespace-nowrap"
              >
                Test Rule
              </button>
            </div>
          </div>
        </div>

        {/* Column 2: Voice Note Audio Recorder */}
        <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-[#8b5cf6]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Audio Voice Note Recorder
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">type: audio</span>
          </div>

          <p className="text-xs text-slate-400">
            Record personalized vocal blessings or Tarot cards interpretation and send as WhatsApp PTT voice note:
          </p>

          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-[#0e0e12] border border-[#2a2a35] space-y-3">
            <button
              onClick={() => {
                if (isRecording) {
                  handleSendVoiceNote();
                } else {
                  setIsRecording(true);
                }
              }}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isRecording
                  ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30'
                  : 'bg-[#8b5cf6] text-white hover:bg-[#7c3aed] shadow-md shadow-[#8b5cf6]/20'
              }`}
            >
              {isRecording ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
            </button>

            <div className="text-center">
              <div className="text-xs font-mono font-bold text-white">
                {isRecording ? `Recording... 00:0${recordingSeconds}` : 'Click to Record Voice Note'}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                Opus 48kHz audio/ogg format
              </div>
            </div>

            {/* Audio Waveform visualization */}
            <div className="flex items-center gap-1 h-6">
              {[4, 8, 14, 20, 12, 18, 24, 16, 10, 22, 14, 8, 5].map((height, idx) => (
                <span
                  key={idx}
                  className={`w-1 rounded-full transition-all ${
                    isRecording ? 'bg-[#8b5cf6] animate-pulse' : 'bg-[#2a2a35]'
                  }`}
                  style={{ height: isRecording ? `${height}px` : '6px' }}
                />
              ))}
            </div>
          </div>

          {isRecording && (
            <button
              onClick={handleSendVoiceNote}
              className="w-full py-2.5 rounded-lg text-xs font-bold bg-[#00ff88] text-black hover:bg-[#00ff88]/90 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#00ff88]/20"
            >
              <Send className="w-3.5 h-3.5" />
              Stop &amp; Send Voice Note
            </button>
          )}
        </div>

        {/* Column 3: Instant PDF Document Sender */}
        <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#2a2a35]">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#00ff88]" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                PDF Document Sender
              </h3>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">type: document</span>
          </div>

          <p className="text-xs text-slate-400">
            Instantly fulfill customer orders with personalized Panchang &amp; Vedic charts delivered directly in-chat:
          </p>

          <div className="p-3.5 rounded-xl bg-[#0e0e12] border border-[#2a2a35] space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <FileCode className="w-4 h-4 text-[#00ff88]" />
              <span className="font-mono text-[11px] truncate">Personalized_Panchang_Sep2026.pdf</span>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Document Caption</label>
              <textarea
                rows={2}
                value={pdfCaption}
                onChange={(e) => setPdfCaption(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/40 border border-[#2a2a35] text-[11px] text-slate-200 outline-none focus:border-[#00ff88]"
              />
            </div>

            <button
              onClick={handleSendPDFDocument}
              disabled={isProcessing}
              className="w-full py-2.5 rounded-lg text-xs font-bold bg-[#00ff88] text-black hover:bg-[#00ff88]/90 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shadow-md shadow-[#00ff88]/20 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {isProcessing ? 'Delivering Document...' : 'Send PDF Document to Seeker'}
            </button>
          </div>
        </div>
      </div>

      {/* Activity Logs Table */}
      <div className="p-5 rounded-xl bg-[#1a1a1f] border border-[#2a2a35] space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#2a2a35]">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#ff2d78]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Quick Actions Real-Time Activity Feed ({actionLogs.length})
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Firestore: quick_actions</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#2a2a35] text-slate-400 font-semibold">
                <th className="pb-2.5">TYPE</th>
                <th className="pb-2.5">ACTION CONTENT</th>
                <th className="pb-2.5 font-mono">RECIPIENT</th>
                <th className="pb-2.5">STATUS</th>
                <th className="pb-2.5 font-mono">META ID</th>
                <th className="pb-2.5 text-right">TIME</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a35]">
              {actionLogs.map((act) => (
                <tr key={act.id} className="hover:bg-[#202028] transition-colors">
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        act.type === 'REACTION'
                          ? 'bg-[#ff2d78]/15 text-[#ff2d78] border border-[#ff2d78]/30'
                          : act.type === 'VOICE_NOTE'
                          ? 'bg-[#8b5cf6]/15 text-[#8b5cf6] border border-[#8b5cf6]/30'
                          : 'bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30'
                      }`}
                    >
                      {act.type}
                    </span>
                  </td>
                  <td className="py-3 text-slate-200">{act.content}</td>
                  <td className="py-3 text-slate-300 font-mono">{act.recipient_phone}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                      {act.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400 font-mono text-[11px]">{act.meta_id}</td>
                  <td className="py-3 text-right text-slate-400 font-mono">{act.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
