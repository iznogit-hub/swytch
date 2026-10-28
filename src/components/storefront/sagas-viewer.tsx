"use client";

import { useState } from "react";
import Image from "next/image";

interface SagaPanel {
  panelNumber: number;
  filename: string;
  title: string;
  prose: string;
  swarmSolution?: string;
}

interface Saga {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tag: string;
  panels: SagaPanel[];
}

export const SAGAS: Saga[] = [
  {
    id: "saga-1",
    number: "Saga I",
    title: "The Vanishing Manuscript",
    subtitle: "From Debut Invisibility to 1,000 Devoted Readers",
    tag: "Launch Automation",
    panels: [
      {
        panelNumber: 1,
        filename: "panel_01.jpg",
        title: "The Three-Year Secret",
        prose: "You spent three years bleeding into 90,000 words. You believed with all your heart that if the story was great, the world would find it.",
      },
      {
        panelNumber: 2,
        filename: "panel_02.jpg",
        title: "Launch Day Silence",
        prose: "You pressed publish. Silence. Within 72 hours, your book sank to rank #842,000 on Amazon.",
      },
      {
        panelNumber: 3,
        filename: "panel_03.jpg",
        title: "The Hall of the Broken",
        prose: "You walked into a writers' convention. Everywhere, talented authors wore the same brave smile masking the same heartbreak.",
      },
      {
        panelNumber: 4,
        filename: "panel_04.jpg",
        title: "The Clandestine Coordinate",
        prose: "A veteran whispered: 'Stop buying ads. You need to speak to Izno and Hush at Loyalties. They build multi-agent reader funnels.'",
      },
      {
        panelNumber: 5,
        filename: "panel_05.jpg",
        title: "Hush's Diagnosis",
        prose: "In the sanctum, Hush said: 'Never ask strangers to buy a $15 book before they taste your voice. Let us carve out a lethal reader magnet.'",
        swarmSolution: "Agent Thessaly extracts the most gripping chapter hook for the magnet.",
      },
      {
        panelNumber: 6,
        filename: "panel_06.jpg",
        title: "Izno's Multi-Agent Pipeline",
        prose: "Izno initialized the swarm: Agent Fennick connected automated BookFunnel delivery, while Agent Nyxa wired the double opt-in sequence on MailerLite.",
        swarmSolution: "100% automated handoff from ad click to verified inbox delivery.",
      },
      {
        panelNumber: 7,
        filename: "panel_07.jpg",
        title: "The 1,400 Claim Vigil",
        prose: "Within 14 days, 1,400 readers claimed the sample. Agent Nyxa's warm drip sequence nurtured them into eager fans.",
        swarmSolution: "Automated 5-day welcome sequence with zero manual emailing.",
      },
      {
        panelNumber: 8,
        filename: "panel_08.jpg",
        title: "The Resurrection",
        prose: "The full book released. 320 copies sold Day 1. 48 verified reviews landed in the first week. The author was no longer invisible.",
        swarmSolution: "Instant launch velocity coordinated by Agent Bramwell.",
      },
    ],
  },
  {
    id: "saga-2",
    number: "Saga II",
    title: "The 70% Tollbooth",
    subtitle: "Escaping the Amazon Ad Treadmill & Reclaiming Direct Royalties",
    tag: "Direct Storefront",
    panels: [
      {
        panelNumber: 9,
        filename: "panel_09.jpg",
        title: "The Illusion of Success",
        prose: "She had five published romance novels making $5,000/month on Amazon KDP. But beneath the surface, she was drowning.",
      },
      {
        panelNumber: 10,
        filename: "panel_10.jpg",
        title: "The Extortion Math",
        prose: "Amazon took 30% to 70%, charged delivery fees for digital files, and forced her to spend $2,200/mo on sponsored keywords just to show up.",
      },
      {
        panelNumber: 11,
        filename: "panel_11.jpg",
        title: "The Zero-Data Trap",
        prose: "She had 10,000 readers, but owned zero email addresses. If Amazon closed her account, her career would end in five seconds.",
      },
      {
        panelNumber: 12,
        filename: "panel_12.jpg",
        title: "Entering the Forge",
        prose: "Izno looked at her royalty reports: 'You built their house, and now they charge you rent to sleep on the porch. Let us move you to sovereign ground.'",
      },
      {
        panelNumber: 13,
        filename: "panel_13.jpg",
        title: "The Custom Storefront",
        prose: "Izno's engine deployed her dedicated author site with instant multi-currency checkout: Razorpay for India, PayPal and Stripe globally.",
        swarmSolution: "Direct customer transactions with 95%+ net margin to the author.",
      },
      {
        panelNumber: 14,
        filename: "panel_14.jpg",
        title: "Hush's Direct Migration Protocol",
        prose: "Hush added special author-annotated bonus scenes and direct in-browser reading that readers couldn't get on Amazon.",
        swarmSolution: "Irresistible reader migration incentives without breaching platform rules.",
      },
      {
        panelNumber: 15,
        filename: "panel_15.jpg",
        title: "The Reader Exodus",
        prose: "Readers happily bought directly. They paid with Apple Pay and UPI in one tap, and their verified emails joined her private list.",
        swarmSolution: "Every buyer automatically becomes an owned subscriber.",
      },
      {
        panelNumber: 16,
        filename: "panel_16.jpg",
        title: "True Sovereignty",
        prose: "Her net income tripled in 90 days. She owned 4,200 verified reader emails and stopped buying Amazon ads forever.",
        swarmSolution: "Platform independence unlocked permanently.",
      },
    ],
  },
  {
    id: "saga-3",
    number: "Saga III",
    title: "The Ghost Town Newsletter",
    subtitle: "How a Dead Mailing List Became a Ravenous Fanbase",
    tag: "Email Funnels",
    panels: [
      {
        panelNumber: 17,
        filename: "panel_17.jpg",
        title: "The 4,000 Ghost Subscribers",
        prose: "He had gathered 4,000 emails through sweepstakes. But his open rate was an embarrassing 7%. Nobody cared.",
      },
      {
        panelNumber: 18,
        filename: "panel_18.jpg",
        title: "Fear of the Send Button",
        prose: "He stared at the screen with dread. He felt like a spammer begging strangers for attention.",
      },
      {
        panelNumber: 19,
        filename: "panel_19.jpg",
        title: "Hush's Dead-Weight Audit",
        prose: "Hush sat him down: 'You collected freebie hunters. We will purge the ghosts. An author needs a coven of fanatics, not a crowd of zombies.'",
      },
      {
        panelNumber: 20,
        filename: "panel_20.jpg",
        title: "The Great Purge",
        prose: "Agent Nyxa automatically scrubbed 2,800 unengaged contacts. The vanity number dropped, but deliverability soared.",
        swarmSolution: "Automated list hygiene and spam trap elimination.",
      },
      {
        panelNumber: 21,
        filename: "panel_21.jpg",
        title: "The Secret Dispatch Formula",
        prose: "No more corporate newsletters with buy buttons. Hush taught him to send intimate midnight dispatches from his study.",
      },
      {
        panelNumber: 22,
        filename: "panel_22.jpg",
        title: "The 61% Open Rate",
        prose: "The next letter went out. Open rate hit 61%. Readers hit 'Reply' with emotional, paragraph-long responses.",
      },
      {
        panelNumber: 23,
        filename: "panel_23.jpg",
        title: "The Pre-Order Blitz",
        prose: "When he announced Book 2, 380 readers pre-ordered in 24 hours. Zero ads. Pure reader trust.",
        swarmSolution: "Direct relationship monetization.",
      },
      {
        panelNumber: 24,
        filename: "panel_24.jpg",
        title: "The Author as Confidante",
        prose: "He was no longer pitching. He was hosting an ongoing salon for readers who loved his mind.",
      },
    ],
  },
  {
    id: "saga-4",
    number: "Saga IV",
    title: "The Slush Pile Fugitive",
    subtitle: "The Niche Masterpiece Rejected by Big Publishing",
    tag: "Niche Audience",
    panels: [
      {
        panelNumber: 25,
        filename: "panel_25.jpg",
        title: "42 Rejections",
        prose: "Agents said: 'Your writing is brilliant, but we don't know which bookstore shelf this fits on.'",
      },
      {
        panelNumber: 26,
        filename: "panel_26.jpg",
        title: "The Creative Crisis",
        prose: "He considered deleting the manuscript. If publishers couldn't sell it, was he crazy to believe in it?",
      },
      {
        panelNumber: 27,
        filename: "panel_27.jpg",
        title: "Izno's Verdict",
        prose: "Izno read it in Loyalties' reading room: 'Publishers only know yesterday's trends. The readers for your book are out here right now.'",
      },
      {
        panelNumber: 28,
        filename: "panel_28.jpg",
        title: "Designing the Artifact",
        prose: "Loyalties built a cinematic, dark-academia reading portal with interactive tarot cards and ambient audio.",
      },
      {
        panelNumber: 29,
        filename: "panel_29.jpg",
        title: "Hush's Niche Scans",
        prose: "Agent Corvinus mapped out dark-academia and occult literary micro-communities that traditional marketing overlooks.",
        swarmSolution: "Targeted subculture discovery without wasteful broad ads.",
      },
      {
        panelNumber: 30,
        filename: "panel_30.jpg",
        title: "The Cult Following",
        prose: "Word spread. Readers created fan art and dissected the lore in comments across BookTok and Reddit.",
      },
      {
        panelNumber: 31,
        filename: "panel_31.jpg",
        title: "Out-Earning the Advance",
        prose: "The book generated $38,000 in direct digital sales in six months, retaining 100% of film and foreign rights.",
      },
      {
        panelNumber: 32,
        filename: "panel_32.jpg",
        title: "Framed Rejections",
        prose: "He framed his 42 rejection letters. Gatekeepers protect institutions; Loyalties protects stories.",
      },
    ],
  },
  {
    id: "saga-5",
    number: "Saga V",
    title: "The Burnout Treadmill",
    subtitle: "Breaking the Rapid-Release Trap to Build an Evergreen Catalog",
    tag: "Evergreen Swarm",
    panels: [
      {
        panelNumber: 33,
        filename: "panel_33.jpg",
        title: "The 60-Day Meatgrinder",
        prose: "Gurus told her: 'Release a book every 60 days or the algorithm forgets you.' She churned 4,000 words a day for two years.",
      },
      {
        panelNumber: 34,
        filename: "panel_34.jpg",
        title: "The Physical Collapse",
        prose: "Severe wrist tendonitis, insomnia, and panic attacks. She had begun to resent writing.",
      },
      {
        panelNumber: 35,
        filename: "panel_35.jpg",
        title: "The Swarm Intervention",
        prose: "Izno and Hush intervened: 'Stop treating art like fast fashion. We will turn your backlist into an automated evergreen engine.'",
      },
      {
        panelNumber: 36,
        filename: "panel_36.jpg",
        title: "Backlist Architecture",
        prose: "Agent Bramwell repackaged her 12 books into interconnected bundles and free entry-point novellas.",
        swarmSolution: "Automated KDP series linking and boxset metadata.",
      },
      {
        panelNumber: 37,
        filename: "panel_37.jpg",
        title: "Automated Onboarding",
        prose: "Agent Nyxa built an automated reader journey that guides new readers through all 12 books over six months.",
        swarmSolution: "Passive backlist reader onboarding on autopilot.",
      },
      {
        panelNumber: 38,
        filename: "panel_38.jpg",
        title: "The Rebirth of Joy",
        prose: "Her monthly income stabilized at $6,500 on autopilot. She took three months off to heal and walk in the woods.",
      },
      {
        panelNumber: 39,
        filename: "panel_39.jpg",
        title: "The Magnum Opus",
        prose: "She spent nine peaceful months crafting a single, stunning epic fantasy.",
      },
      {
        panelNumber: 40,
        filename: "panel_40.jpg",
        title: "Sustainable Art",
        prose: "Her launch was the largest of her career. Readers waited because they knew the difference between assembly-line content and true art.",
      },
    ],
  },
  {
    id: "saga-6",
    number: "Saga VI",
    title: "The Counterfeit Crown",
    subtitle: "Crushing Review Bots & Building an Untouchable ARC Fortress",
    tag: "ARC Automation",
    panels: [
      {
        panelNumber: 41,
        filename: "panel_41.jpg",
        title: "The Review Mafia",
        prose: "His new release was attacked by competitor review bots leaving 1-star spam. The competitor had 2,000 fake 5-star reviews.",
      },
      {
        panelNumber: 42,
        filename: "panel_42.jpg",
        title: "The Helpless Appeal",
        prose: "Support bots closed his ticket in four minutes. Big platforms don't care about truth; they care about transaction speed.",
      },
      {
        panelNumber: 43,
        filename: "panel_43.jpg",
        title: "Hush's Counter-Measure",
        prose: "Hush laughed: 'I wrote those bot algorithms a decade ago. But bots have no soul. They cannot defend a book when the storm comes.'",
      },
      {
        panelNumber: 44,
        filename: "panel_44.jpg",
        title: "The Loyalties ARC Fortress",
        prose: "Agent Ottoline deployed the verified ARC system: individual watermarked review copies and a calm reminder cadence.",
        swarmSolution: "Dynamic watermarking and automatic reviewer screening.",
      },
      {
        panelNumber: 45,
        filename: "panel_45.jpg",
        title: "150 Real Champions",
        prose: "Ottoline vetted 150 passionate genre readers. No bribes. No promised stars. Just raw, honest critique.",
      },
      {
        panelNumber: 46,
        filename: "panel_46.jpg",
        title: "The Banwave",
        prose: "Amazon purged 1,800 fake reviews from the competitor's listing, burying their rank.",
      },
      {
        panelNumber: 47,
        filename: "panel_47.jpg",
        title: "The Authentic Wave",
        prose: "Our author's 150 real reviews stood tall. Readers noted: 'These reviews feel human. They actually read the book.'",
      },
      {
        panelNumber: 48,
        filename: "panel_48.jpg",
        title: "The Unshakable Throne",
        prose: "His book climbed steadily on pure organic momentum. Algorithms change, but genuine reader love is an impenetrable fortress.",
      },
    ],
  },
  {
    id: "saga-7",
    number: "Saga VII",
    title: "The Sovereign Covenant",
    subtitle: "Building a Multi-Format Literary Universe for Lifelong Patrons",
    tag: "Full Autonomy",
    panels: [
      {
        panelNumber: 49,
        filename: "panel_49.jpg",
        title: "Beyond the Ebook",
        prose: "She didn't just want to sell $4.99 ebooks. She wanted an interactive universe with audio, lore, and patron tiers.",
      },
      {
        panelNumber: 50,
        filename: "panel_50.jpg",
        title: "The War Table Blueprint",
        prose: "Izno laid out the tech stack: web reader streaming, integrated text-to-speech narration, and subscription gates.",
      },
      {
        panelNumber: 51,
        filename: "panel_51.jpg",
        title: "In-Browser Audio Narration",
        prose: "Izno linked TombReader TTS. Readers commuting could seamlessly switch from reading to listening with high-quality voice cadence.",
        swarmSolution: "Instant web audio narration without expensive studio audio recording.",
      },
      {
        panelNumber: 52,
        filename: "panel_52.jpg",
        title: "The VIP Telegram Hall",
        prose: "Agent Bramwell opened the exclusive reader hall. Superfans discussed theories and unlocked secret author dispatches.",
        swarmSolution: "Automated Telegram community gate linked to book purchases.",
      },
      {
        panelNumber: 53,
        filename: "panel_53.jpg",
        title: "Patron Tiers",
        prose: "600 die-hard fans subscribed at $15/month for early drafts and serialized novellas.",
      },
      {
        panelNumber: 54,
        filename: "panel_54.jpg",
        title: "The $9,000/Month Empire",
        prose: "She reached $9,000/month in recurring patron revenue, immune to retailer algorithm changes.",
      },
      {
        panelNumber: 55,
        filename: "panel_55.jpg",
        title: "Mentoring New Authors",
        prose: "She sat on the Loyalties council beside Izno and Hush, showing new writers the path to independence.",
      },
      {
        panelNumber: 56,
        filename: "panel_56.jpg",
        title: "The Eternal Covenant",
        prose: "Her words were protected. Her readers were hers. She built a legacy that would outlive the platforms.",
        swarmSolution: "Endless problems solved by Author + Swarm hand-in-hand.",
      },
    ],
  },
];

export function SagasViewer() {
  const [activeSagaIndex, setActiveSagaIndex] = useState(0);
  const [activePanelIndex, setActivePanelIndex] = useState(0);

  const currentSaga = SAGAS[activeSagaIndex];
  const currentPanel = currentSaga.panels[activePanelIndex];

  function nextPanel() {
    if (activePanelIndex < currentSaga.panels.length - 1) {
      setActivePanelIndex((prev) => prev + 1);
    } else if (activeSagaIndex < SAGAS.length - 1) {
      setActiveSagaIndex((prev) => prev + 1);
      setActivePanelIndex(0);
    }
  }

  function prevPanel() {
    if (activePanelIndex > 0) {
      setActivePanelIndex((prev) => prev - 1);
    } else if (activeSagaIndex > 0) {
      setActiveSagaIndex((prev) => prev - 1);
      setActivePanelIndex(SAGAS[activeSagaIndex - 1].panels.length - 1);
    }
  }

  return (
    <div className="ls-sagas-container" style={{ marginBlock: 32 }}>
      {/* Saga Switcher Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 12,
          borderBottom: "2px solid #0f172a",
          marginBottom: 24,
        }}
      >
        {SAGAS.map((saga, idx) => (
          <button
            key={saga.id}
            onClick={() => {
              setActiveSagaIndex(idx);
              setActivePanelIndex(0);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "2px solid #0f172a",
              fontWeight: 700,
              fontSize: "0.88rem",
              cursor: "pointer",
              whiteSpace: "nowrap",
              backgroundColor: idx === activeSagaIndex ? "#f43f5e" : "#ffffff",
              color: idx === activeSagaIndex ? "#ffffff" : "#0f172a",
              boxShadow: idx === activeSagaIndex ? "2px 2px 0px #0f172a" : "none",
              transition: "all 0.15s ease",
            }}
          >
            {saga.number}: {saga.title}
          </button>
        ))}
      </div>

      {/* Main Saga Graphic Card */}
      <div
        className="ls-frame"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(320px, 1fr) 1fr",
          gap: 32,
          alignItems: "center",
          backgroundColor: "#ffffff",
          padding: 32,
        }}
      >
        {/* Left: Graphic Comic Artwork */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "1 / 1",
              borderRadius: 16,
              overflow: "hidden",
              border: "3px solid #0f172a",
              boxShadow: "6px 6px 0px #0f172a",
              backgroundColor: "#f1f5f9",
            }}
          >
            <Image
              src={`/stories/gallery/${currentPanel.filename}`}
              alt={currentPanel.title}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 14,
            }}
          >
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#64748b",
              }}
            >
              Panel {activePanelIndex + 1} of 8 · Image #{currentPanel.panelNumber}
            </span>
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                backgroundColor: "#fff1f2",
                color: "#f43f5e",
                padding: "3px 10px",
                borderRadius: "999px",
                border: "1px solid #f43f5e",
              }}
            >
              {currentSaga.tag}
            </span>
          </div>
        </div>

        {/* Right: Narrative Story & Multi-Agent Solution */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#2563eb",
              }}
            >
              {currentSaga.number} · {currentSaga.title}
            </span>
            <h2 style={{ fontSize: "1.9rem", marginTop: 4, marginBottom: 8, color: "#0f172a" }}>
              {currentPanel.title}
            </h2>
            <p style={{ fontSize: "1.15rem", lineHeight: 1.6, color: "#334155" }}>
              {currentPanel.prose}
            </p>
          </div>

          {/* Swarm Solution Callout */}
          {currentPanel.swarmSolution && (
            <div
              style={{
                backgroundColor: "#eff6ff",
                border: "2px solid #2563eb",
                borderRadius: 12,
                padding: "16px 20px",
                boxShadow: "3px 3px 0px #2563eb",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: "1rem" }}>⚡</span>
                <strong style={{ fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#1d4ed8" }}>
                  Autonomous Swarm Pipeline
                </strong>
              </div>
              <p style={{ fontSize: "0.95rem", color: "#1e3a8a", fontWeight: 600 }}>
                {currentPanel.swarmSolution}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button
              onClick={prevPanel}
              disabled={activeSagaIndex === 0 && activePanelIndex === 0}
              className="ls-btn ls-btn-ghost"
              style={{
                flex: 1,
                opacity: activeSagaIndex === 0 && activePanelIndex === 0 ? 0.4 : 1,
              }}
            >
              ← Previous Panel
            </button>
            <button
              onClick={nextPanel}
              disabled={activeSagaIndex === SAGAS.length - 1 && activePanelIndex === currentSaga.panels.length - 1}
              className="ls-btn"
              style={{
                flex: 1,
                opacity:
                  activeSagaIndex === SAGAS.length - 1 && activePanelIndex === currentSaga.panels.length - 1
                    ? 0.4
                    : 1,
              }}
            >
              Next Panel →
            </button>
          </div>

          {/* Panel Thumbnails Mini-Track */}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            {currentSaga.panels.map((p, pIdx) => (
              <button
                key={p.panelNumber}
                onClick={() => setActivePanelIndex(pIdx)}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 999,
                  border: "none",
                  backgroundColor: pIdx === activePanelIndex ? "#f43f5e" : "#cbd5e1",
                  cursor: "pointer",
                  transition: "background-color 0.2s ease",
                }}
                title={`Panel ${pIdx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
