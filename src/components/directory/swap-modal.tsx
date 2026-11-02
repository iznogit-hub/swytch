"use client";

import React, { useEffect, useState } from "react";
import { X, Copy, Check, ExternalLink, Sparkles, ShieldCheck } from "lucide-react";
import type { DirectoryAuthor } from "@/lib/directory/types";

interface SwapModalProps {
  author: DirectoryAuthor | null;
  onClose: () => void;
}

export function SwapModal({ author, onClose }: SwapModalProps) {
  const [copied, setCopied] = useState(false);
  const [logged, setLogged] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderBook, setSenderBook] = useState("");
  const [proposedDate, setProposedDate] = useState("");
  const [customNote, setCustomNote] = useState("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!author) return null;

  const bodyText = `Hi ${author.penName},

I saw your listing on the loyalties.space directory (${author.primaryGenre}).

I would like to write about a possible swap or a shared note:
- My pen name: ${senderName || "[Your pen name]"}
- My book: ${senderBook || "[Your book]"}
- Window: ${proposedDate || "[When]"}

${customNote ? customNote + "\n\n" : ""}Thank you,
${senderName || "[Your name]"}`;

  const contactHref = author.contactFormUrl || author.website || "";

  function recordProposal() {
    const proposal = {
      id: `swap-${Date.now()}`,
      recipientPenName: author?.penName,
      senderName: senderName || "Anonymous",
      senderBook: senderBook || "Current release",
      proposedDate: proposedDate || "Upcoming season",
      note: customNote,
      createdAt: new Date().toISOString(),
    };
    try {
      void fetch("/api/directory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "propose_swap", ...proposal }),
      });
      const raw = window.localStorage.getItem("ls-sent-swaps");
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(proposal);
      window.localStorage.setItem("ls-sent-swaps", JSON.stringify(list.slice(0, 40)));
      window.dispatchEvent(new Event("ls-swaps-updated"));
      setLogged(true);
    } catch {
      /* ignore */
    }
  }

  function handleCopy() {
    void navigator.clipboard.writeText(bodyText);
    setCopied(true);
    recordProposal();
    setTimeout(() => setCopied(false), 3000);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="swap-modal-title"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl apple-glass border border-white/80 dark:border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.6)] p-6 md:p-8 text-[#1c2321] dark:text-white">
        <div className="flex items-start justify-between pb-4 mb-4 border-b border-black/5 dark:border-white/10">
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-400/30 inline-block mb-2">
              // A NOTE, NOT A LIST
            </p>
            <h3 id="swap-modal-title" className="text-3xl font-black leading-tight tracking-tight text-[#1c2321] dark:text-white">
              Write to {author.penName}
            </h3>
            <p className="text-xs font-mono text-[#727d76] dark:text-slate-400 mt-1">
              Send it through their form or site. This desk does not keep an inbox address.
            </p>
          </div>
          <button 
            type="button" 
            onClick={onClose} 
            className="w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5 hover:border-sky-400/40 flex items-center justify-center transition-all cursor-pointer" 
            aria-label="Close"
          >
            <X className="w-4 h-4 text-[#727d76] dark:text-slate-300" />
          </button>
        </div>

        <div className="space-y-3 mb-4 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="text-[#1c2321] dark:text-slate-200 font-semibold">
              Your pen name
              <input 
                value={senderName} 
                onChange={(event) => setSenderName(event.target.value)} 
                className="mt-1 w-full px-3 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm" 
              />
            </label>
            <label className="text-[#1c2321] dark:text-slate-200 font-semibold">
              Your book
              <input 
                value={senderBook} 
                onChange={(event) => setSenderBook(event.target.value)} 
                className="mt-1 w-full px-3 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm" 
              />
            </label>
          </div>
          <label className="text-[#1c2321] dark:text-slate-200 font-semibold block">
            Window
            <input 
              value={proposedDate} 
              onChange={(event) => setProposedDate(event.target.value)} 
              className="mt-1 w-full px-3 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm" 
            />
          </label>
          <label className="text-[#1c2321] dark:text-slate-200 font-semibold block">
            Note
            <textarea 
              rows={2} 
              value={customNote} 
              onChange={(event) => setCustomNote(event.target.value)} 
              className="mt-1 w-full px-3 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-sm" 
            />
          </label>
        </div>

        <div className="mb-4 p-4 rounded-2xl border border-dashed border-sky-400/30 bg-white/50 dark:bg-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-sky-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> LETTER PREVIEW
            </span>
            <button 
              type="button" 
              onClick={handleCopy} 
              className="btn-ice text-[11px] font-mono font-bold flex items-center gap-1.5 px-3 py-1 rounded-full cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied!" : "Copy text"}
            </button>
          </div>
          <pre className="text-xs whitespace-pre-wrap font-sans text-[#46504a] dark:text-slate-300 leading-relaxed max-h-36 overflow-y-auto">{bodyText}</pre>
        </div>

        <div className="mb-5 p-3 rounded-2xl border border-black/5 dark:border-white/10 bg-slate-900/5 dark:bg-white/5 text-[11px] font-mono text-[#727d76] dark:text-slate-400 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <span>One letter at a time. No harvested lists. Direct sovereign exchange.</span>
        </div>

        {logged ? <p className="mb-4 text-xs font-mono font-bold text-sky-600 dark:text-sky-300">✓ Saved on this device.</p> : null}

        <div className="flex items-center gap-3">
          {contactHref ? (
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={recordProposal}
              className="btn-ice flex-1 flex items-center justify-center gap-2 py-3 px-5 font-mono font-bold text-xs uppercase tracking-wider rounded-full shadow-[0_4px_20px_rgba(56,189,248,0.3)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {author.contactFormUrl ? "Open contact form" : "Open their site"}
            </a>
          ) : null}
          <button 
            type="button" 
            onClick={onClose} 
            className="btn-magma py-3 px-5 text-xs font-mono font-bold uppercase rounded-full cursor-pointer"
          >
            {logged ? "Done" : "Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
