/** Saga panels shared by the cinema and the house routes. */
export interface SagaPanel {
  panelNumber: number;
  filename: string;
  title: string;
  prose: string;
  swarmSolution?: string;
}

export interface Saga {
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
    tag: "Launch Desk",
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
        prose: "A veteran whispered: 'Stop buying ads. You need to speak to Izno and Hush at Loyalties. They open a door from the book to the reader.'",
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
        title: "Izno Opens the Desk",
        prose: "Izno opened the desk: Fennick connected the reader file, while Nyxa set the double opt-in on the author's own MailerLite account.",
        swarmSolution: "100% automated handoff from ad click to verified inbox delivery.",
      },
      {
        panelNumber: 7,
        filename: "panel_07.jpg",
        title: "The 1,400 Claim Vigil",
        prose: "Within 14 days, 1,400 readers claimed the sample. Nyxa's welcome letters turned them into eager fans.",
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
    tag: "Letter-Hall",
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
        prose: "Nyxa cleared 2,800 names who never opened a letter. The vanity number dropped, and the letters started landing.",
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
        prose: "The gatekeepers said: 'Your writing is brilliant, but we don't know which bookstore shelf this fits on.'",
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
        prose: "Corvinus found the dark-academia and occult shelves that the big houses overlook.",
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
    tag: "Evergreen Shelf",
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
        title: "The House Intervenes",
        prose: "Izno and Hush intervened: 'Stop treating art like fast fashion. We will turn your backlist into a shelf that keeps earning while you rest.'",
      },
      {
        panelNumber: 36,
        filename: "panel_36.jpg",
        title: "Backlist Architecture",
        prose: "Bramwell gathered her 12 books into bundles and short doors a new reader can open.",
        swarmSolution: "Automated KDP series linking and boxset metadata.",
      },
      {
        panelNumber: 37,
        filename: "panel_37.jpg",
        title: "Automated Onboarding",
        prose: "Nyxa wrote the path that walks a new reader through all 12 books across six months.",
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
    subtitle: "False Reviews, and an Advance Team that Actually Reads",
    tag: "Advance Readers",
    panels: [
      {
        panelNumber: 41,
        filename: "panel_41.jpg",
        title: "The Review Mafia",
        prose: "His new release was attacked by a competitor's false reviews. Their listing wore 2,000 fake 5-star notices.",
      },
      {
        panelNumber: 42,
        filename: "panel_42.jpg",
        title: "The Helpless Appeal",
        prose: "The platform closed his ticket in four minutes. Big retailers don't care about truth; they care about transaction speed.",
      },
      {
        panelNumber: 43,
        filename: "panel_43.jpg",
        title: "Hush's Counter-Measure",
        prose: "Hush laughed: 'I have seen those review mills. They cannot buy a paperback, and they cannot defend a book when the storm comes.'",
      },
      {
        panelNumber: 44,
        filename: "panel_44.jpg",
        title: "The Loyalties ARC Fortress",
        prose: "Ottoline seated the advance team: individual watermarked copies and a calm reminder. A review is never bought.",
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
    tag: "The Covenant",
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
        prose: "Bramwell opened the reader hall. Superfans discussed theories and received the author's private dispatches.",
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
        swarmSolution: "The house and the author keep the desk together.",
      },
    ],
  },
];

/** Strip leftover marketing chrome from lines that still name a desk officer as an "agent". */
export function houseVoice(text: string): string {
  return text
    .replace(/\b[Mm]ulti-agent\b/g, "house")
    .replace(/\bautonomous swarm\b/gi, "house desk")
    .replace(/\bswarm\b/gi, "house")
    .replace(/\bAgent\s+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function sagaById(id: string): Saga {
  const saga = SAGAS.find((item) => item.id === id);
  if (!saga) throw new Error(`Unknown saga ${id}`);
  return saga;
}

export const ISSUE_PATH = [
  { href: "/", label: "I · Cinema", sagaId: "saga-1" },
  { href: "/seats", label: "II · Seats", sagaId: "saga-2" },
  { href: "/letters", label: "III · Letters", sagaId: "saga-3" },
  { href: "/library", label: "IV · Library", sagaId: "saga-4" },
  { href: "/modules", label: "V · Modules", sagaId: "saga-5" },
  { href: "/services", label: "VI · Services", sagaId: "saga-6" },
  { href: "/netherfiend", label: "VII · Netherfiend", sagaId: "saga-7" },
] as const;

