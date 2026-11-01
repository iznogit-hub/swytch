"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Download, Volume2, Sparkles, ChevronRight, Bookmark } from "lucide-react";
import { FLAGSHIP } from "@/config/storefront";
import { ComicThemeToggle } from "@/components/comic/theme-toggle";

interface Chapter {
  id: string;
  number: string;
  title: string;
  viewpoint: string;
  text: string[];
}

const CHAPTERS: Chapter[] = [
  {
    id: "prologue",
    number: "Prologue",
    title: "The Three Shards",
    viewpoint: "The World at Midnight",
    text: [
      "On the same night, in three corners of the world, three people kill someone they love.",
      "In a flooded alley of Calice, Riegel watches his brother die on his own blade. The rain washes the blood into the brackish canals, but the crimson refuses to thin. Between his brother's stiffening fingers, wrapped in coarse twine, lies a shard of glowing purple glass. It pulses like an unburied heart.",
      "Three hundred leagues south, on the crumbling flagstones of House Vantress, Anna stands over her father's desk. The ledger of debts is soaked through. Her fencing foil is buried to the hilt, and in the old man's chest pocket, glowing through velvet, rests the identical violet fracture.",
      "In the western badlands, where the red dust never settles, Creez fires his holy gun. The demon wearing his little cousin's smile collapses into the sagebrush. As the dust clears, the demon's eyes shatter like burnt lanterns, leaving behind a single jagged violet glass fragment.",
      "The ruling Houses saw nothing. The Cups govern their banks, the Magicians watch from crystal towers, the Swords patrol their walled vineyards, and all of them look away. But deep in the bone halls beneath the continent, the Skull Sovereign Ossiran opens the Major Arcana. The 22 laws of nature are shifting.",
    ],
  },
  {
    id: "ch-1",
    number: "Chapter I",
    title: "The Lower City Chasm",
    viewpoint: "Riegel",
    text: [
      "The shackles around Riegel's wrists were forged of dull canal iron, cold enough to bite into the meat of his forearms. The patrol guards tossed him into the bilge hold of the prison barge without ceremony.",
      "\"Keep your head down, gutter-blade,\" the sergeant muttered, slamming the iron grating shut above. \"The Senate of Cups doesn't pay bounties for dead meat.\"",
      "In the dark, Riegel pressed his hand against the lining of his boot. The shard was still there. Through the leather, it hummed against his heel, a cold vibration that reminded him of church bells submerged under twenty feet of black water.",
      "When he closed his eyes, he saw the Tarot card Ossiran had spoken of: The Fool, standing at the precipice of an empire. But Riegel knew he was no fool. A fool believes in salvation. Riegel only believed in the distance between a dagger and a rib.",
    ],
  },
  {
    id: "ch-2",
    number: "Chapter II",
    title: "The Southern Spires",
    viewpoint: "Anna",
    text: [
      "Anna rode north through the olive groves until her stallion's breath came in ragged wheezes. Behind her, the smoke from House Vantress's courtyard rose in a thin black spiral against the dawn.",
      "They would send the hounds before midday. Her father had six brothers, each commanding twelve sworn blades, and every one of them held an interest in the spice monopoly. They would not pursue her out of grief. They would pursue her for the seal ring she had stripped from his corpse.",
      "She pulled up her horse at the crossroads chapel, dismounting on shaking knees. Inside, beneath the headless statue of the Magician, she laid the purple shard on the stone altar.",
      "The stone did not reject it. Instead, veins of violet luminescence spread across the ancient masonry, tracing the forgotten glyphs of the Major Arcana. The world was waking up, and it was ravenous.",
    ],
  },
  {
    id: "ch-3",
    number: "Chapter III",
    title: "The Badlands Demon",
    viewpoint: "Creez",
    text: [
      "The cylinder of the holy gun clicked as Creez loaded his final silver-rimmed cartridge. The smell of burned sulfur clung to his mustache and coat.",
      "\"You shouldn't have worn his face,\" Creez whispered to the carcass in the sand. \"He had better teeth than that.\"",
      "He stooped and scooped the purple glass fragment into an oilskin pouch. When his fingers touched the glass, a voice reverberated directly into the marrow of his skull—not in English, not in the vulgar tongue of the marches, but in the crystalline grammar of the Arcana.",
      "\"To Calice,\" the voice commanded. \"The Concord is void. The Tomb of Netherfiend opens its iron gates.\"",
    ],
  },
  {
    id: "ch-4",
    number: "Chapter IV",
    title: "The Great Tomb of Ossiran",
    viewpoint: "Ossiran",
    text: [
      "The Skull Sovereign sat on a throne carved from petrified leviathan ribs. Before him, suspended in midair by invisible magnetic currents, floated twenty-two cards of beaten gold and obsidian.",
      "The Tower was burning. The Moon was descending. And in the center, turning slowly like a compass needle finding true north, hovered the Death card.",
      "\"They believe they are escaping,\" Ossiran spoke into the cavernous silence. \"They believe they killed by accident. They do not understand that the ink was dry before their mothers were born.\"",
      "He waved a skeletal hand, and three pinpoints of violet light ignited on the continent's map below. Riegel. Anna. Creez. The triad was in motion. The empire of the Cups would drown in its own gold.",
    ],
  },
];

export function NetherfiendReader() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [fontSize, setFontSize] = useState<"base" | "lg" | "xl">("lg");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const activeChapter = CHAPTERS[activeChapterIndex];

  function toggleSpeech() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = activeChapter.text.join(" ");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  }

  const fontClasses = {
    base: "text-base sm:text-lg leading-relaxed",
    lg: "text-lg sm:text-xl leading-relaxed sm:leading-loose",
    xl: "text-xl sm:text-2xl leading-loose",
  }[fontSize];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Navigation & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--color-border-cyan,rgba(0,240,255,0.3))]">
        <Link
          href="/read"
          className="st-btn st-btn-ghost text-xs font-bold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Reading Room</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Audio narration button */}
          <button
            type="button"
            onClick={toggleSpeech}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              isSpeaking
                ? "bg-[var(--color-primary,#00f0ff)] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                : "bg-[var(--wash-blue,rgba(0,240,255,0.1))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.3))]"
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isSpeaking ? "Pause Narration" : "Listen (AI Voice)"}</span>
          </button>

          {/* Font Resizer */}
          <div className="flex items-center rounded-xl bg-[var(--color-bg-secondary,#f8fafc)] border border-[var(--color-border-cyan,rgba(0,240,255,0.2))] p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setFontSize("base")}
              className={`px-2 py-1 rounded-lg ${fontSize === "base" ? "bg-[var(--color-primary,#0284c7)] text-white" : "text-[var(--color-text-muted,#475569)]"}`}
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSize("lg")}
              className={`px-2 py-1 rounded-lg ${fontSize === "lg" ? "bg-[var(--color-primary,#0284c7)] text-white" : "text-[var(--color-text-muted,#475569)]"}`}
            >
              A
            </button>
            <button
              type="button"
              onClick={() => setFontSize("xl")}
              className={`px-2 py-1 rounded-lg ${fontSize === "xl" ? "bg-[var(--color-primary,#0284c7)] text-white" : "text-[var(--color-text-muted,#475569)]"}`}
            >
              A+
            </button>
          </div>

          <ComicThemeToggle />
        </div>
      </div>

      {/* Book Cover Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-2xl mb-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--wash-blue,rgba(0,240,255,0.12))] text-[var(--color-primary,#00f0ff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))]">
                Official House Novella
              </span>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--wash-amber,rgba(255,136,0,0.12))] text-[var(--color-amber,#ff8800)] border border-[var(--color-border-amber,rgba(255,136,0,0.35))]">
                Grimdark Dark Fantasy
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight leading-[1.08] mb-2">
              {FLAGSHIP.title}: {FLAGSHIP.subtitle}
            </h1>
            <p className="text-base sm:text-lg font-bold text-[var(--color-text-secondary,#0369a1)] italic mb-4">
              By {FLAGSHIP.author} · {FLAGSHIP.world}
            </p>
            <p className="text-sm text-[var(--color-text-muted,#475569)] leading-relaxed">
              {FLAGSHIP.summary}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href="/books/netherfiend.epub"
              download
              className="st-btn text-xs font-bold px-4 py-2.5 flex items-center gap-2 justify-center"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download EPUB</span>
            </a>
            <a
              href="/books/netherfiend.pdf"
              download
              className="st-btn st-btn-ghost text-xs font-bold px-4 py-2.5 flex items-center gap-2 justify-center"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Chapter Switcher Tabs */}
        <div className="flex gap-2 overflow-x-auto pt-6 mt-6 border-t border-[var(--color-border-cyan,rgba(0,240,255,0.2))] pb-1">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
                setIsSpeaking(false);
                setActiveChapterIndex(idx);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                idx === activeChapterIndex
                  ? "bg-[var(--color-primary,#0284c7)] text-white shadow-md"
                  : "bg-[var(--color-bg-secondary,#f8fafc)] text-[var(--color-text-muted,#475569)] hover:text-[var(--color-text-primary,#0a0f1d)] border border-[var(--color-border-cyan,rgba(0,240,255,0.18))]"
              }`}
            >
              <Bookmark className="w-3 h-3" />
              <span>{ch.number}: {ch.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Reading Manuscript */}
      <article className="p-8 sm:p-12 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-2xl space-y-8">
        <header className="pb-6 border-b border-[var(--color-border-cyan,rgba(0,240,255,0.2))] text-center">
          <span className="text-xs font-black uppercase tracking-widest text-[var(--color-primary,#00f0ff)]">
            {activeChapter.number} · {activeChapter.viewpoint}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mt-2">
            {activeChapter.title}
          </h2>
        </header>

        <div className={`space-y-6 text-[var(--color-text-primary,#0a0f1d)] font-serif ${fontClasses}`}>
          {activeChapter.text.map((paragraph, pIdx) => (
            <p key={pIdx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Footer Navigation Between Chapters */}
        <div className="flex items-center justify-between pt-8 border-t border-[var(--color-border-cyan,rgba(0,240,255,0.2))]">
          {activeChapterIndex > 0 ? (
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
                setIsSpeaking(false);
                setActiveChapterIndex((c) => c - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="st-btn st-btn-ghost text-xs font-bold"
            >
              ← Previous: {CHAPTERS[activeChapterIndex - 1].number}
            </button>
          ) : <div />}

          {activeChapterIndex < CHAPTERS.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
                setIsSpeaking(false);
                setActiveChapterIndex((c) => c + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="st-btn text-xs font-bold flex items-center gap-1.5"
            >
              <span>Next: {CHAPTERS[activeChapterIndex + 1].number}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link href="/sagas" className="st-btn text-xs font-bold">
              Read 56-Panel Graphic Novel Sagas →
            </Link>
          )}
        </div>
      </article>

      {/* Dramatis Personae */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[var(--color-bg-card,#ffffff)] border border-[var(--color-border-cyan,rgba(0,240,255,0.35))] shadow-xl">
        <h3 className="text-xl font-black text-[var(--color-text-primary,#0a0f1d)] tracking-tight mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--color-primary,#00f0ff)]" />
          <span>Dramatis Personae · The Three Bearers</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FLAGSHIP.characters.map((c) => (
            <div
              key={c.name}
              className="p-4 rounded-2xl bg-[var(--color-bg-secondary,#f8fafc)] border border-[var(--color-border-cyan,rgba(0,240,255,0.2))]"
            >
              <strong className="text-sm font-bold text-[var(--color-text-primary,#0a0f1d)] block mb-1">
                {c.name}
              </strong>
              <p className="text-xs text-[var(--color-text-muted,#475569)] leading-relaxed">
                {c.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
