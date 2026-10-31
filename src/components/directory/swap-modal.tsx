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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="swap-modal-title"
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[8px_8px_0_var(--cb-gutter)] p-6 text-[var(--cb-ink)]">
        <div className="flex items-start justify-between pb-4 mb-4 border-b-2 border-[var(--cb-line)]">
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--cb-crimson)] text-white inline-block mb-2">
              A note, not a list
            </p>
            <h3 id="swap-modal-title" className="text-2xl font-bold leading-tight" style={{ fontFamily: "var(--nz-display), Palatino, serif" }}>
              Write to {author.penName}
            </h3>
            <p className="text-xs font-mono text-[var(--cb-ink-soft)] mt-1">
              Send it through their form or site. This desk does not keep an inbox address.
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 mb-4 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label>
              Your pen name
              <input value={senderName} onChange={(event) => setSenderName(event.target.value)} className="mt-1 w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]" />
            </label>
            <label>
              Your book
              <input value={senderBook} onChange={(event) => setSenderBook(event.target.value)} className="mt-1 w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]" />
            </label>
          </div>
          <label>
            Window
            <input value={proposedDate} onChange={(event) => setProposedDate(event.target.value)} className="mt-1 w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]" />
          </label>
          <label>
            Note
            <textarea rows={2} value={customNote} onChange={(event) => setCustomNote(event.target.value)} className="mt-1 w-full px-3 py-2 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)]" />
          </label>
        </div>

        <div className="mb-4 p-3.5 rounded-xl border-2 border-dashed border-[var(--cb-line)] bg-[var(--cb-paper)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--cb-crimson)] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Letter
            </span>
            <button type="button" onClick={handleCopy} className="text-[11px] font-mono font-bold flex items-center gap-1">
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied" : "Copy text"}
            </button>
          </div>
          <pre className="text-xs whitespace-pre-wrap font-sans text-[var(--cb-ink-soft)] leading-relaxed max-h-36 overflow-y-auto">{bodyText}</pre>
        </div>

        <div className="mb-5 p-2.5 rounded border border-[var(--cb-line)] text-[10px] font-mono text-[var(--cb-ink-soft)] flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>One letter at a time. No harvested lists.</span>
        </div>

        {logged ? <p className="mb-4 text-xs font-mono font-bold">Saved on this device.</p> : null}

        <div className="flex items-center gap-3">
          {contactHref ? (
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={recordProposal}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-lg border-2 border-[var(--cb-line)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {author.contactFormUrl ? "Open contact form" : "Open their site"}
            </a>
          ) : null}
          <button type="button" onClick={onClose} className="py-3 px-4 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-mono font-bold uppercase rounded-lg">
            {logged ? "Done" : "Cancel"}
          </button>
        </div>
      </div>
    </div>
  );
}
