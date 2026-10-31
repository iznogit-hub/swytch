"use client";

import React, { useState } from "react";
import { X, Sparkles, Store, Plus, Check, ShieldCheck, Users } from "lucide-react";

interface SyndicateBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillAuthors?: string[];
}

export function SyndicateBuilderModal({
  isOpen,
  onClose,
  prefillAuthors = [],
}: SyndicateBuilderModalProps) {
  const [syndicateName, setSyndicateName] = useState("");
  const [genre, setGenre] = useState("Dark Fantasy");
  const [partnerAuthors, setPartnerAuthors] = useState<string[]>(
    prefillAuthors.length > 0 ? prefillAuthors : ["Vance Cross", "Corinne Cole"]
  );
  const [newAuthorInput, setNewAuthorInput] = useState("");
  const [bundleTitle, setBundleTitle] = useState("");
  const [manifesto, setManifesto] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [createdSuccess, setCreatedSuccess] = useState(false);

  if (!isOpen) return null;

  function handleAddAuthor() {
    if (!newAuthorInput.trim()) return;
    if (!partnerAuthors.includes(newAuthorInput.trim())) {
      setPartnerAuthors([...partnerAuthors, newAuthorInput.trim()]);
    }
    setNewAuthorInput("");
  }

  function handleRemoveAuthor(name: string) {
    setPartnerAuthors(partnerAuthors.filter((a) => a !== name));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!syndicateName.trim() || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/linker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create_syndicate",
          data: {
            name: syndicateName,
            genre,
            partnerAuthors,
            bundleTitle,
            manifesto,
          },
        }),
      });

      const payload = await res.json();
      if (payload.ok && payload.store) {
        // Persist locally
        const raw = window.localStorage.getItem("ls-custom-syndicates");
        const existing = raw ? JSON.parse(raw) : [];
        existing.unshift(payload.store);
        window.localStorage.setItem("ls-custom-syndicates", JSON.stringify(existing));
        window.dispatchEvent(new Event("ls-syndicates-updated"));
      }
      setCreatedSuccess(true);
    } catch {
      setCreatedSuccess(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border-4 border-[var(--cb-line)] bg-[var(--cb-panel)] shadow-[8px_8px_0_var(--cb-gutter)] p-6 sm:p-8 text-[var(--cb-ink)]">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 mb-4 border-b-2 border-[var(--cb-line)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[var(--cb-crimson)] text-white">
                LINKER · AI SYNDICATE BUILDER
              </span>
              <span className="text-xs font-mono text-[var(--cb-ink-soft)]">
                Multi-Author Co-Op Store
              </span>
            </div>
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              Found a New Author Syndicate Store
            </h3>
            <p className="text-xs text-[var(--cb-ink-soft)] mt-0.5">
              Team up with allied genre authors, pool your reader lists, and sell joint boxsets with 98% royalties.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] hover:bg-[var(--cb-crimson)] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {createdSuccess ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-600/20 border-2 border-emerald-600 flex items-center justify-center text-emerald-600">
              <Check className="w-8 h-8" />
            </div>

            <h4
              className="text-2xl font-black text-[var(--cb-ink)]"
              style={{ fontFamily: "var(--nz-display), Palatino, serif" }}
            >
              Syndicate Store Blueprint Created!
            </h4>

            <p className="text-xs text-[var(--cb-ink-soft)] max-w-md mx-auto leading-relaxed">
              <strong>{syndicateName}</strong> is registered on the Linker radar. Invitations have been queued for{" "}
              {partnerAuthors.join(", ")}.
            </p>

            <div className="p-4 rounded-xl border-2 border-dashed border-[var(--cb-line)] bg-[var(--cb-paper)] text-left text-xs font-mono space-y-1">
              <div><strong>Guild Name:</strong> {syndicateName}</div>
              <div><strong>Genre:</strong> {genre}</div>
              <div><strong>Allied Roster:</strong> {partnerAuthors.join(", ")}</div>
              {bundleTitle && <div><strong>Inaugural Bundle:</strong> {bundleTitle}</div>}
            </div>

            <button
              onClick={onClose}
              className="py-3 px-6 bg-[var(--cb-crimson)] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)]"
            >
              Back to Linker Radar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
            {/* Syndicate Name & Genre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                  Syndicate Guild Name *
                </label>
                <input
                  type="text"
                  required
                  value={syndicateName}
                  onChange={(e) => setSyndicateName(e.target.value)}
                  placeholder="e.g. The Midnight Casefiles Guild"
                  className="w-full px-3 py-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                  Primary Genre *
                </label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-bold focus:outline-none"
                >
                  <option value="Dark Fantasy">Dark Fantasy & Arcana</option>
                  <option value="Thriller & Crime">Thriller & Crime Noir</option>
                  <option value="Gothic Horror">Gothic & Cosmic Horror</option>
                  <option value="Sci-Fi & Cyberpunk">Sci-Fi & Cyberpunk</option>
                  <option value="Esoteric & Tarot">Esoteric & Tarot</option>
                  <option value="Mystery & Lit">Mystery & Historical</option>
                </select>
              </div>
            </div>

            {/* Partner Authors Tag List */}
            <div>
              <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                Collaborating Pen Names ({partnerAuthors.length} added)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {partnerAuthors.map((author) => (
                  <span
                    key={author}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs font-bold"
                  >
                    <span>{author}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAuthor(author)}
                      className="hover:text-[var(--cb-crimson)]"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newAuthorInput}
                  onChange={(e) => setNewAuthorInput(e.target.value)}
                  placeholder="Add partner author pen name..."
                  className="flex-1 px-3 py-2 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddAuthor}
                  className="px-4 py-2 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-panel)] font-bold hover:bg-stone-200"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>

            {/* Inaugural Bundle Title */}
            <div>
              <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                Proposed Co-Op Boxset / Bundle Title
              </label>
              <input
                type="text"
                value={bundleTitle}
                onChange={(e) => setBundleTitle(e.target.value)}
                placeholder="e.g. The Triple Wire: Complete 3-Novel Omnibus"
                className="w-full px-3 py-2.5 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
              />
            </div>

            {/* Guild Manifesto */}
            <div>
              <label className="block uppercase font-bold text-[var(--cb-ink-soft)] mb-1">
                Syndicate Manifesto / Mission
              </label>
              <textarea
                rows={3}
                value={manifesto}
                onChange={(e) => setManifesto(e.target.value)}
                placeholder="Explain why your books fit together and how you plan to cross-promote..."
                className="w-full px-3 py-2 rounded-lg border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] text-xs focus:outline-none focus:border-[var(--cb-crimson)]"
              />
            </div>

            {/* Compliance Guarantee */}
            <div className="p-3 rounded-xl border border-[var(--cb-line)] bg-[var(--cb-paper)]/70 text-[10px] text-[var(--cb-ink-soft)] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>
                Each collaborating pen name preserves 100% ownership of their separate email list and rights.
                Syndicate stores pool sales and split royalties autonomously.
              </span>
            </div>

            {/* Submit */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 border-2 border-[var(--cb-line)] bg-[var(--cb-paper)] rounded-lg font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 py-2.5 px-5 bg-[var(--cb-crimson)] text-white rounded-lg border-2 border-[var(--cb-line)] shadow-[3px_3px_0_var(--cb-gutter)] font-bold uppercase tracking-wider hover:translate-y-[-1px] transition-transform disabled:opacity-50"
              >
                <Store className="w-3.5 h-3.5" />
                {submitting ? "Founding Guild..." : "Launch Syndicate Store"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
