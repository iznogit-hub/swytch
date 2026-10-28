export interface DetailedPanel {
  panelNumber: number;
  filename: string;
  title: string;
  storyProse: string;
  problem: string;
  howWeTackleIt: string[];
  agentInCharge: {
    name: string;
    office: string;
    avatarSigil: string;
    color: string;
  };
  timeSaved: string;
  technicalMechanism: string;
}

export interface DetailedSaga {
  slug: string;
  issueNumber: number;
  romanNumeral: string;
  title: string;
  subtitle: string;
  tag: string;
  heroKicker: string;
  crisisSummary: string;
  swarmSolutionSummary: string;
  primaryAgent: string;
  panels: DetailedPanel[];
  simulatedLogs: string[];
}

export const DETAILED_SAGAS: DetailedSaga[] = [
  {
    slug: "saga-1",
    issueNumber: 1,
    romanNumeral: "Saga I",
    title: "The Vanishing Manuscript",
    subtitle: "From Debut Invisibility to 1,000 Devoted Readers",
    tag: "Launch Automation",
    heroKicker: "Issue #1 · The Debut Disaster",
    crisisSummary:
      "A debut author pours 3 years into writing 90,000 words. Upon publication, the book is met with silence, sinking to rank #842,000 on Amazon within 72 hours.",
    swarmSolutionSummary:
      "Agents Fennick and Nyxa construct an automated 25-page reader magnet pipeline with instant in-browser delivery and MailerLite double opt-in, converting 1,400 readers before launch day.",
    primaryAgent: "Agent Fennick & Agent Nyxa",
    simulatedLogs: [
      "[FENNICK] Parsing EPUB manuscript spine... OK",
      "[FENNICK] Carving chapters 1-3 reader magnet (24 pages)... CREATED",
      "[FENNICK] Connecting BookFunnel delivery link via REST API... SECURED",
      "[NYXA] Establishing MailerLite double opt-in subscriber group... OK",
      "[NYXA] Binding 5-day story welcome automation... READY",
      "[BRAMWELL] Coordinating 48-hour launch day broadcast to Telegram... QUEUED",
      "[LOYALTIES OS] 1,400 verified reader handoffs executed. Zero manual emails sent.",
    ],
    panels: [
      {
        panelNumber: 1,
        filename: "panel_01.jpg",
        title: "The Three-Year Secret",
        storyProse:
          "You spent three years bleeding into 90,000 words. You believed with all your heart that if the story was great, the world would find it.",
        problem: "Authors mistakenly believe that great writing automatically generates its own distribution.",
        howWeTackleIt: [
          "Izno's Tech Forge analyzes the manuscript's core narrative hooks and pacing.",
          "Identifies the key cliffhanger moment in act one suitable for an irresistible reader magnet.",
        ],
        agentInCharge: { name: "Agent Thessaly", office: "The Scribe", avatarSigil: "T", color: "#f43f5e" },
        timeSaved: "40 hours of manual market testing",
        technicalMechanism: "Narrative Hook Extraction Engine",
      },
      {
        panelNumber: 2,
        filename: "panel_02.jpg",
        title: "Launch Day Silence",
        storyProse:
          "You pressed publish. Silence. Within 72 hours, your book sank to rank #842,000 on Amazon.",
        problem: "Amazon's algorithm ignores books without immediate transaction velocity and email back pressure.",
        howWeTackleIt: [
          "Bypass Amazon's cold-start penalty by pre-warming an external audience.",
          "Prevent the book from drowning in generic search categories.",
        ],
        agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#2563eb" },
        timeSaved: "6 months of wasted algorithmic drift",
        technicalMechanism: "Algorithmic Cold-Start Diagnostic",
      },
      {
        panelNumber: 3,
        filename: "panel_03.jpg",
        title: "The Hall of the Broken",
        storyProse:
          "You walked into a writers' convention. Everywhere, talented authors wore the same brave smile masking the same heartbreak.",
        problem: "Authors waste thousands of dollars attending physical conferences or buying courses that give zero technical leverage.",
        howWeTackleIt: [
          "Replace vanity networking with deterministic multi-agent automated pipelines.",
          "Unify authors into a collective distribution network.",
        ],
        agentInCharge: { name: "Agent Corvinus", office: "The Strategist", avatarSigil: "C", color: "#f59e0b" },
        timeSaved: "$3,000 in useless courses and travel",
        technicalMechanism: "Peer-to-Peer Audience Cross-Pollination",
      },
      {
        panelNumber: 4,
        filename: "panel_04.jpg",
        title: "The Clandestine Coordinate",
        storyProse:
          "A veteran whispered: 'Stop buying ads. You need to speak to Izno and Hush at Loyalties. They build multi-agent reader funnels.'",
        problem: "Authors are told to buy PPC ads that eat 80% of royalties without capturing reader emails.",
        howWeTackleIt: [
          "Re-route traffic to sovereign author land instead of Amazon product pages.",
          "Deploy zero-mock lead capture mechanisms.",
        ],
        agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" },
        timeSaved: "$1,500/month in wasteful ad spend",
        technicalMechanism: "Sovereign Ingress Architecture",
      },
      {
        panelNumber: 5,
        filename: "panel_05.jpg",
        title: "Hush's Diagnosis",
        storyProse:
          "In the sanctum, Hush said: 'Never ask strangers to buy before they taste your voice. Let us carve out a lethal reader magnet.'",
        problem: "Cold readers will not spend $15 on an unknown author without a risk-free sample.",
        howWeTackleIt: [
          "Carve out the prologue and chapters 1-3 as an unputdownable standalone novella.",
          "Format dynamic mobile-first typography and EPUB metadata.",
        ],
        agentInCharge: { name: "Agent Fennick", office: "The Courier", avatarSigil: "F", color: "#10b981" },
        timeSaved: "15 hours of Vellum/Calibre wrestling",
        technicalMechanism: "Automated EPUB Micro-Spine Splitting",
      },
      {
        panelNumber: 6,
        filename: "panel_06.jpg",
        title: "Izno's Multi-Agent Pipeline",
        storyProse:
          "Izno initialized the swarm: Agent Fennick connected automated BookFunnel delivery, while Agent Nyxa wired the double opt-in sequence on MailerLite.",
        problem: "Connecting BookFunnel, MailerLite, and webhook handoffs requires hours of API debugging.",
        howWeTackleIt: [
          "Automated webhook listener creates instant subscriber records upon magnet download.",
          "Dispatches DKIM-authenticated confirmation emails in sub-500ms.",
        ],
        agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" },
        timeSaved: "25 hours of Zapier and API configuration",
        technicalMechanism: "Zero-Mock Webhook Orchestrator",
      },
      {
        panelNumber: 7,
        filename: "panel_07.jpg",
        title: "The 1,400 Claim Vigil",
        storyProse:
          "Within 14 days, 1,400 readers claimed the sample. Agent Nyxa's warm drip sequence nurtured them into eager fans.",
        problem: "Most email lists suffer from 80% ghosting after a free download.",
        howWeTackleIt: [
          "Deploy a 5-day automated narrative drip sequence that deepens character lore.",
          "Trigger automatic re-engagement tags based on reading progress.",
        ],
        agentInCharge: { name: "Agent Nyxa", office: "The Letter-Hall", avatarSigil: "N", color: "#2563eb" },
        timeSaved: "Daily manual email broadcasting",
        technicalMechanism: "Narrative Drip State Machine",
      },
      {
        panelNumber: 8,
        filename: "panel_08.jpg",
        title: "The Resurrection",
        storyProse:
          "The full book released. 320 copies sold Day 1. 48 verified reviews landed in the first week. The author was no longer invisible.",
        problem: "Launches without concentrated Day 1 momentum fail to trigger retailer recommendation algorithms.",
        howWeTackleIt: [
          "Coordinate simultaneous launch alert to 1,400 primed readers across email and Telegram.",
          "Achieve #1 bestseller badge in targeted subcategory within 6 hours.",
        ],
        agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#f43f5e" },
        timeSaved: "Years of slow, agonizing backlist obscurity",
        technicalMechanism: "Velocity Spike Orchestration",
      },
    ],
  },
  {
    slug: "saga-2",
    issueNumber: 2,
    romanNumeral: "Saga II",
    title: "The 70% Tollbooth",
    subtitle: "Escaping the Amazon Ad Treadmill & Reclaiming Direct Royalties",
    tag: "Direct Storefront",
    heroKicker: "Issue #2 · The Platform Extortion",
    crisisSummary:
      "A romance author making $5,000/month on KDP discovers she is netting only $800 after Amazon's 30-70% fee cuts and mandatory $2,200/month ad spend, with zero access to her readers' emails.",
    swarmSolutionSummary:
      "Izno provisions a sovereign author storefront with instant Razorpay and PayPal checkout, moving her readers to direct sales where she keeps 95%+ of revenue and captures 4,200 verified emails.",
    primaryAgent: "Izno (President & Tech Sage)",
    simulatedLogs: [
      "[IZNO] Provisioning sovereign domain endpoint: /a/author-name... OK",
      "[IZNO] Mounting AES-256-GCM encrypted token vault... SECURED",
      "[IZNO] Initializing Razorpay UPI / Cards payment pipeline (INR)... ACTIVE",
      "[IZNO] Initializing PayPal global checkout gateway (USD)... ACTIVE",
      "[NYXA] Binding direct purchaser auto-tagging to MailerLite... VERIFIED",
      "[HUSH] Activating author-annotated bonus chapter incentive... DEPLOYED",
      "[LOYALTIES OS] 4,200 reader records migrated. Net author royalties: 95.2%.",
    ],
    panels: [
      {
        panelNumber: 9,
        filename: "panel_09.jpg",
        title: "The Illusion of Success",
        storyProse: "She had five published romance novels making $5,000/month on Amazon KDP. But beneath the surface, she was drowning.",
        problem: "Gross sales hide catastrophic platform expenses and platform dependency.",
        howWeTackleIt: ["Audit author P&L statement to calculate true take-home pay per title."],
        agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#10b981" },
        timeSaved: "10 hours of financial spreadsheet anxiety",
        technicalMechanism: "Royalty Leakage Audit",
      },
      {
        panelNumber: 10,
        filename: "panel_10.jpg",
        title: "The Extortion Math",
        storyProse: "Amazon took 30% to 70%, charged delivery fees for digital files, and forced her to spend $2,200/mo on sponsored keywords just to show up.",
        problem: "Retail monopolies force authors to bid against their own titles in search ads.",
        howWeTackleIt: ["Eliminate paid sponsored ads by building direct reader retention funnels."],
        agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" },
        timeSaved: "$2,200/month in pay-per-click ransom",
        technicalMechanism: "Direct Traffic Insulation Protocol",
      },
      {
        panelNumber: 11,
        filename: "panel_11.jpg",
        title: "The Zero-Data Trap",
        storyProse: "She had 10,000 readers, but owned zero email addresses. If Amazon closed her account, her career would end in five seconds.",
        problem: "Platform lock-in means the retailer owns your customer relationship, not you.",
        howWeTackleIt: ["Architect a direct-to-consumer digital registry owned 100% by the author."],
        agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" },
        timeSaved: "Risk of complete deplatforming wiped to 0%",
        technicalMechanism: "Sovereign Customer Ownership Ledger",
      },
      {
        panelNumber: 12,
        filename: "panel_12.jpg",
        title: "Entering the Forge",
        storyProse: "Izno looked at her royalty reports: 'You built their house, and now they charge you rent to sleep on the porch. Let us move you to sovereign ground.'",
        problem: "Authors feel paralyzed by the technical complexity of setting up an independent bookstore.",
        howWeTackleIt: ["One-click deployment of an author storefront with custom domain mapping."],
        agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#2563eb" },
        timeSaved: "60 hours of web development",
        technicalMechanism: "Automated Headless Store Provisioning",
      },
      {
        panelNumber: 13,
        filename: "panel_13.jpg",
        title: "The Custom Storefront",
        storyProse: "Izno's engine deployed her dedicated author site with instant multi-currency checkout: Razorpay for India, PayPal and Stripe globally.",
        problem: "Managing international payments, currency conversion, and taxes is an administrative nightmare.",
        howWeTackleIt: ["Integrated dual-currency checkout automatically routing INR via Razorpay and USD via PayPal."],
        agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#f59e0b" },
        timeSaved: "Weeks of merchant account compliance",
        technicalMechanism: "Multi-Currency Dynamic Quote Router",
      },
      {
        panelNumber: 14,
        filename: "panel_14.jpg",
        title: "Hush's Direct Migration Protocol",
        storyProse: "Hush added special author-annotated bonus scenes and direct in-browser reading that readers couldn't get on Amazon.",
        problem: "Readers default to Amazon unless given a compelling exclusive reason to buy direct.",
        howWeTackleIt: ["Bundle interactive character art, author audio commentary, and instant EPUB/PDF files."],
        agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#f43f5e" },
        timeSaved: "20 hours of bonus material packaging",
        technicalMechanism: "Exclusive Value Anchor Engine",
      },
      {
        panelNumber: 15,
        filename: "panel_15.jpg",
        title: "The Reader Exodus",
        storyProse: "Readers happily bought directly. They paid with Apple Pay and UPI in one tap, and their verified emails joined her private list.",
        problem: "Friction in checkout causes 70% cart abandonment on independent websites.",
        howWeTackleIt: ["Sub-20ms checkout flow with instant mobile wallet integrations."],
        agentInCharge: { name: "Agent Fennick", office: "The Courier", avatarSigil: "F", color: "#10b981" },
        timeSaved: "Zero manual order fulfillment needed",
        technicalMechanism: "Sub-Second Frictionless Checkout",
      },
      {
        panelNumber: 16,
        filename: "panel_16.jpg",
        title: "True Sovereignty",
        storyProse: "Her net income tripled in 90 days. She owned 4,200 verified reader emails and stopped buying Amazon ads forever.",
        problem: "Authors remain trapped in platform reliance until net take-home matches or beats retail royalties.",
        howWeTackleIt: ["Sustained 95% margins create independence, funding the author's next 3 books."],
        agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" },
        timeSaved: "Lifelong financial independence achieved",
        technicalMechanism: "Permanent Author Equity Compounder",
      },
    ],
  },
  {
    slug: "saga-3",
    issueNumber: 3,
    romanNumeral: "Saga III",
    title: "The Ghost Town Newsletter",
    subtitle: "How a Dead Mailing List Became a Ravenous Fanbase",
    tag: "Email Funnels",
    heroKicker: "Issue #3 · The Dead List",
    crisisSummary:
      "An author gathers 4,000 email addresses through generic giveaways, only to suffer a 7% open rate, high unsubscribe spikes, and debilitating anxiety every time he touches the 'Send' button.",
    swarmSolutionSummary:
      "Hush purges 2,800 deadweight contacts, binds the list with intimate midnight-dispatch storytelling, and automates deliverability hygiene with Agent Nyxa, soaring open rates to 61% and selling 380 pre-orders in 24 hours.",
    primaryAgent: "Hush & Agent Nyxa",
    simulatedLogs: [
      "[NYXA] Running deliverability audit across 4,000 subscriber emails... DONE",
      "[NYXA] Detecting 2,842 unengaged freebie accounts and spam traps... IDENTIFIED",
      "[NYXA] Executing automated deadweight purge... 1,158 clean subscribers retained",
      "[THESSALY] Drafting midnight dispatch: 'The Secret Map Behind Chapter 4'... READY",
      "[NYXA] Configuring DKIM, DMARC, and SPF custom sending headers... 100% PASS",
      "[NYXA] Dispatching warm staggered campaign batch... COMPLETE",
      "[LOYALTIES OS] Open rate: 61.4%. Click-to-open: 38.2%. Pre-orders generated: 380.",
    ],
    panels: [
      {
        panelNumber: 17,
        filename: "panel_17.jpg",
        title: "The 4,000 Ghost Subscribers",
        storyProse: "He had gathered 4,000 emails through sweepstakes. But his open rate was an embarrassing 7%. Nobody cared.",
        problem: "Giveaways attract freebie hunters who have zero intention of ever buying a book.",
        howWeTackleIt: ["Identify vanity metrics that ruin domain sender reputation."],
        agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#64748b" },
        timeSaved: "Months of wasted email tier subscription costs",
        technicalMechanism: "Audience Engagement Profiler",
      },
      {
        panelNumber: 18,
        filename: "panel_18.jpg",
        title: "Fear of the Send Button",
        storyProse: "He stared at the screen with dread. He felt like a spammer begging strangers for attention.",
        problem: "Authors feel imposter syndrome when trying to act like corporate marketers.",
        howWeTackleIt: ["Re-frame newsletters from marketing pitches into intimate artistic salons."],
        agentInCharge: { name: "Agent Thessaly", office: "The Scribe", avatarSigil: "T", color: "#f43f5e" },
        timeSaved: "Hours of mental paralysis before sending updates",
        technicalMechanism: "Author Voice Psychological Alignment",
      },
      {
        panelNumber: 19,
        filename: "panel_19.jpg",
        title: "Hush's Dead-Weight Audit",
        storyProse: "Hush sat him down: 'You collected freebie hunters. We will purge the ghosts. An author needs a coven of fanatics, not a crowd of zombies.'",
        problem: "Unengaged subscribers drag down inbox placement for active readers.",
        howWeTackleIt: ["Automate a 2-step re-engagement sequence with an automatic sunset policy."],
        agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" },
        timeSaved: "20 hours of manual list scrubbing",
        technicalMechanism: "Sunset Protocol Automator",
      },
      {
        panelNumber: 20,
        filename: "panel_20.jpg",
        title: "The Great Purge",
        storyProse: "Agent Nyxa automatically scrubbed 2,800 unengaged contacts. The vanity number dropped, but deliverability soared.",
        problem: "Authors resist deleting contacts out of fear of losing numbers.",
        howWeTackleIt: ["Clean list instantly triggers Google and Yahoo high-reputation inbox routing."],
        agentInCharge: { name: "Agent Nyxa", office: "The Letter-Hall", avatarSigil: "N", color: "#2563eb" },
        timeSaved: "Prevents entire domain from being blacklisted",
        technicalMechanism: "Automated Deliverability Scrubbing",
      },
      {
        panelNumber: 21,
        filename: "panel_21.jpg",
        title: "The Secret Dispatch Formula",
        storyProse: "No more corporate newsletters with buy buttons. Hush taught him to send intimate midnight dispatches from his study.",
        problem: "Template-heavy HTML newsletters trigger Gmail's 'Promotions' tab.",
        howWeTackleIt: ["Plain-text editorial format that lands directly in the primary inbox."],
        agentInCharge: { name: "Agent Thessaly", office: "The Scribe", avatarSigil: "T", color: "#f59e0b" },
        timeSaved: "10 hours of graphic email design fighting",
        technicalMechanism: "Primary Inbox Header Stripping",
      },
      {
        panelNumber: 22,
        filename: "panel_22.jpg",
        title: "The 61% Open Rate",
        storyProse: "The next letter went out. Open rate hit 61%. Readers hit 'Reply' with emotional, paragraph-long responses.",
        problem: "Emails that feel like broadcasts generate zero conversational loyalty.",
        howWeTackleIt: ["Include direct reply prompts that build lifelong reader-author bonds."],
        agentInCharge: { name: "Agent Nyxa", office: "The Letter-Hall", avatarSigil: "N", color: "#10b981" },
        timeSaved: "Automated reply triage and tagging",
        technicalMechanism: "Two-Way Reader Resonance Loop",
      },
      {
        panelNumber: 23,
        filename: "panel_23.jpg",
        title: "The Pre-Order Blitz",
        storyProse: "When he announced Book 2, 380 readers pre-ordered in 24 hours. Zero ads. Pure reader trust.",
        problem: "Launching without a warm list requires spending thousands on ads.",
        howWeTackleIt: ["One single email to a coven of fanatics outperforms a $3,000 ad campaign."],
        agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#f43f5e" },
        timeSaved: "$3,000 ad budget eliminated",
        technicalMechanism: "Organic Fanatic Pre-Order Engine",
      },
      {
        panelNumber: 24,
        filename: "panel_24.jpg",
        title: "The Author as Confidante",
        storyProse: "He was no longer pitching. He was hosting an ongoing salon for readers who loved his mind.",
        problem: "Burnout occurs when authors feel like salespeople rather than artists.",
        howWeTackleIt: ["The mailing list becomes a source of creative joy and emotional replenishment."],
        agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" },
        timeSaved: "Lifelong creative burnout avoided",
        technicalMechanism: "Sustainable Creative Ecosystem",
      },
    ],
  },
  {
    slug: "saga-4",
    issueNumber: 4,
    romanNumeral: "Saga IV",
    title: "The Slush Pile Fugitive",
    subtitle: "The Niche Masterpiece Rejected by Big Publishing",
    tag: "Niche Audience",
    heroKicker: "Issue #4 · The Slush Pile",
    crisisSummary:
      "A writer crafts an extraordinary genre-blending dark fantasy novella with tarot magic, only to receive 42 identical rejection letters from agents stating 'we don't know which bookstore shelf this fits on.'",
    swarmSolutionSummary:
      "Agent Corvinus scans organic reading subcultures, bypassing traditional gatekeepers to connect the book with passionate dark academia communities, generating $38,000 in direct sales in 6 months.",
    primaryAgent: "Agent Corvinus (The Strategist)",
    simulatedLogs: [
      "[CORVINUS] Analyzing manuscript trope fingerprints: dark academia, tarot magic, grimdark... DONE",
      "[CORVINUS] Scanning 48 esoteric book forums, Discord guilds, and BookTok tags... COMPLETE",
      "[CORVINUS] Identified 14,200 high-affinity niche readers seeking this exact fusion... READY",
      "[THESSALY] Generating bespoke aesthetic teaser cards and character lore fragments... CREATED",
      "[IZNO] Provisioning gothic reading room portal with interactive Arcana engine... LIVE",
      "[LOYALTIES OS] First 90 days: $21,400 in direct author sales. Rights preserved 100%.",
    ],
    panels: [
      { panelNumber: 25, filename: "panel_25.jpg", title: "42 Rejections", storyProse: "Agents said: 'Your writing is brilliant, but we don't know which bookstore shelf this fits on.'", problem: "Traditional agents only buy books matching past quarterly trends.", howWeTackleIt: ["Recognize that originality is a strength online, not a commercial liability."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "2 years of query letter agony", technicalMechanism: "Legacy Gatekeeper Bypass" },
      { panelNumber: 26, filename: "panel_26.jpg", title: "The Creative Crisis", storyProse: "He considered deleting the manuscript. If publishers couldn't sell it, was he crazy to believe in it?", problem: "Rejection leads visionary writers to doubt their most original work.", howWeTackleIt: ["Provide objective validation through data-driven trope resonance analysis."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" }, timeSaved: "Prevents artistic abandonment", technicalMechanism: "Narrative Worth Verification" },
      { panelNumber: 27, filename: "panel_27.jpg", title: "Izno's Verdict", storyProse: "Izno read it in Loyalties' reading room: 'Publishers only know yesterday's trends. The readers for your book are out here right now.'", problem: "Physical bookstores have finite physical shelf space; the digital ecoverse has infinite niche depth.", howWeTackleIt: ["Target hyper-specific reader tribes who crave uncensored genre-blends."], agentInCharge: { name: "Agent Corvinus", office: "The Strategist", avatarSigil: "C", color: "#2563eb" }, timeSaved: "Infinite market expansion", technicalMechanism: "Infinite Digital Shelf Engine" },
      { panelNumber: 28, filename: "panel_28.jpg", title: "Designing the Artifact", storyProse: "Loyalties built a cinematic, dark-academia reading portal with interactive tarot cards and ambient audio.", problem: "Generic ebook covers fail to communicate immersive world-building.", howWeTackleIt: ["Create a bespoke interactive portal that turns the book into an occult artifact."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#f43f5e" }, timeSaved: "$4,000 in custom web design", technicalMechanism: "Cinematic Immersive Staging" },
      { panelNumber: 29, filename: "panel_29.jpg", title: "Hush's Niche Scans", storyProse: "Agent Corvinus mapped out dark-academia and occult literary micro-communities that traditional marketing overlooks.", problem: "Broad social media ads waste money showing dark fantasy to casual thriller readers.", howWeTackleIt: ["Algorithmic clustering matches the book to readers already buying related indie lore."], agentInCharge: { name: "Agent Corvinus", office: "The Strategist", avatarSigil: "C", color: "#f59e0b" }, timeSaved: "Months of manual forum searching", technicalMechanism: "Subculture Cluster Mapping" },
      { panelNumber: 30, filename: "panel_30.jpg", title: "The Cult Following", storyProse: "Word spread. Readers created fan art and dissected the lore in comments across BookTok and Reddit.", problem: "True word-of-mouth requires high narrative density that corporate books lack.", howWeTackleIt: ["Seed lore discussions that encourage organic fan theories and sharing."], agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#10b981" }, timeSaved: "Thousands in promotional PR stunts", technicalMechanism: "Organic Lore Virality" },
      { panelNumber: 31, filename: "panel_31.jpg", title: "Out-Earning the Advance", storyProse: "The book generated $38,000 in direct digital sales in six months, retaining 100% of film and foreign rights.", problem: "Traditional publishing advances average $5,000-$10,000 while locking up global rights for life.", howWeTackleIt: ["Direct sales yield $38,000 net, with 100% rights ownership intact."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Financial return 4x faster than royalty statements", technicalMechanism: "100% Equity Retention Model" },
      { panelNumber: 32, filename: "panel_32.jpg", title: "Framed Rejections", storyProse: "He framed his 42 rejection letters. Gatekeepers protect institutions; Loyalties protects stories.", problem: "Writers measure self-worth by corporate gatekeeper acceptance.", howWeTackleIt: ["Empower authors with direct proof of market devotion."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#f43f5e" }, timeSaved: "Permanently frees creative spirit", technicalMechanism: "Sovereign Mindset Re-Anchor" },
    ],
  },
  {
    slug: "saga-5",
    issueNumber: 5,
    romanNumeral: "Saga V",
    title: "The Burnout Treadmill",
    subtitle: "Breaking the Rapid-Release Trap to Build an Evergreen Catalog",
    tag: "Evergreen Swarm",
    heroKicker: "Issue #5 · The 60-Day Churn",
    crisisSummary:
      "An author writing a 60,000-word book every 60 days collapses from severe tendonitis and panic attacks, hating the stories she used to love just to keep up with Amazon's rapid-release algorithm.",
    swarmSolutionSummary:
      "Izno and Hush transform her 12-book backlist into an automated, self-sustaining evergreen revenue engine, stabilizing her income at $6,500/month on autopilot so she can write at a sustainable, peaceful pace.",
    primaryAgent: "Agent Bramwell & Agent Nyxa",
    simulatedLogs: [
      "[BRAMWELL] Analyzing author's 12 backlist titles... IDENTIFIED",
      "[BRAMWELL] Auto-bundling 4 distinct boxsets with series metadata linking... COMPLETE",
      "[FENNICK] Generating Book 1 reader magnet entry point with BookFunnel... ACTIVE",
      "[NYXA] Activating 6-month automated reader journey across backlist... ON",
      "[OTTOLINE] Monitoring passive monthly backlist royalties: $6,520/month... STABLE",
      "[LOYALTIES OS] Rapid-release treadmill abolished. Author writing pace: 1 masterpiece/year.",
    ],
    panels: [
      { panelNumber: 33, filename: "panel_33.jpg", title: "The 60-Day Meatgrinder", storyProse: "Gurus told her: 'Release a book every 60 days or the algorithm forgets you.' She churned 4,000 words a day for two years.", problem: "Platform algorithms incentivize quantity and speed over narrative quality.", howWeTackleIt: ["Reject the disposable content model in favor of compounding backlist assets."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Thousands of hours of forced panic typing", technicalMechanism: "Evergreen Asset Restructuring" },
      { panelNumber: 34, filename: "panel_34.jpg", title: "The Physical Collapse", storyProse: "Severe wrist tendonitis, insomnia, and panic attacks. She had begun to resent writing.", problem: "Rapid-release burns out the author's mind, body, and love for storytelling.", howWeTackleIt: ["Automate reader discovery so the author's physical presence is not required 24/7."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" }, timeSaved: "Preserves the author's health and career", technicalMechanism: "Passive Organic Engine" },
      { panelNumber: 35, filename: "panel_35.jpg", title: "The Swarm Intervention", storyProse: "Izno and Hush intervened: 'Stop treating art like fast fashion. We will turn your backlist into an automated evergreen engine.'", problem: "Older backlist books sit dormant without automated onboarding paths.", howWeTackleIt: ["Connect existing books into an automated funnel where Book 1 permanently sells Books 2-12."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#2563eb" }, timeSaved: "Revives years of existing dormant work", technicalMechanism: "Backlist Re-Activation Swarm" },
      { panelNumber: 36, filename: "panel_36.jpg", title: "Backlist Architecture", storyProse: "Agent Bramwell repackaged her 12 books into interconnected bundles and free entry-point novellas.", problem: "Single book sales have low lifetime value compared to multi-book reader journeys.", howWeTackleIt: ["Automate Amazon KDP series page linking and bundle optimization."], agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#f59e0b" }, timeSaved: "30 hours of KDP metadata editing", technicalMechanism: "Series Linking & Metadata Orchestrator" },
      { panelNumber: 37, filename: "panel_37.jpg", title: "Automated Onboarding", storyProse: "Agent Nyxa built an automated reader journey that guides new readers through all 12 books over six months.", problem: "Readers who finish Book 1 forget to buy Book 2 without a timely follow-up.", howWeTackleIt: ["Automate delivery of reader questions and sequel teasers at the exact average reading speed."], agentInCharge: { name: "Agent Nyxa", office: "The Letter-Hall", avatarSigil: "N", color: "#10b981" }, timeSaved: "Daily manual reader management", technicalMechanism: "Reading-Velocity Triggered Drips" },
      { panelNumber: 38, filename: "panel_38.jpg", title: "The Rebirth of Joy", storyProse: "Her monthly income stabilized at $6,500 on autopilot. She took three months off to heal and walk in the woods.", problem: "Financial insecurity prevents authors from resting and thinking deeply.", howWeTackleIt: ["Predictable backlist revenue creates the breathing room needed for true artistic elevation."], agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#f43f5e" }, timeSaved: "Months of peaceful creative rest", technicalMechanism: "Compounding Passive Cashflow" },
      { panelNumber: 39, filename: "panel_39.jpg", title: "The Magnum Opus", storyProse: "She spent nine peaceful months crafting a single, stunning epic fantasy.", problem: "Rushed writing produces shallow plots that readers discard after one reading.", howWeTackleIt: ["Give the story the gestation time it deserves to become a modern classic."], agentInCharge: { name: "Agent Thessaly", office: "The Scribe", avatarSigil: "T", color: "#0f172a" }, timeSaved: "Creates an enduring work that sells for 20 years", technicalMechanism: "Deep-Craft Narrative Incubation" },
      { panelNumber: 40, filename: "panel_40.jpg", title: "Sustainable Art", storyProse: "Her launch was the largest of her career. Readers waited because they knew the difference between assembly-line content and true art.", problem: "The belief that audiences only want cheap fast-food content.", howWeTackleIt: ["Prove that readers reward depth, patience, and authentic artistic soul."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" }, timeSaved: "Builds a generational literary brand", technicalMechanism: "Premium Quality Positioning" },
    ],
  },
  {
    slug: "saga-6",
    issueNumber: 6,
    romanNumeral: "Saga VI",
    title: "The Counterfeit Crown",
    subtitle: "Crushing Review Bots & Building an Untouchable ARC Fortress",
    tag: "ARC Automation",
    heroKicker: "Issue #6 · The Review Bots",
    crisisSummary:
      "A political thriller author is targeted by competitor review-bot networks leaving malicious 1-star reviews, while competitor listings sport 2,000 paid bot reviews that customer support refuses to remove.",
    swarmSolutionSummary:
      "Hush and Agent Ottoline deploy the Loyalties ARC Fortress: watermarked advance copies, anti-spoof reader verification, and an automated gentle reminder cadence, generating 150 untouchable organic reviews that survive Amazon banwaves.",
    primaryAgent: "Agent Ottoline (The Analyst)",
    simulatedLogs: [
      "[OTTOLINE] Auditing target competitor review velocity: 2,100 reviews in 48 hours... SPOOF DETECTED",
      "[OTTOLINE] Initializing Loyalties ARC Fortress for author's manuscript... SECURED",
      "[FENNICK] Generating 150 unique cryptographically watermarked EPUB/PDF ARC copies... DONE",
      "[OTTOLINE] Vetting and accepting 150 verified thriller superfans... COMPLETE",
      "[OTTOLINE] Activating calm automated 7-day, 14-day, and publication-day reminders... SCHEDULED",
      "[BRAMWELL] Competitor bot-farm purged by Amazon algorithm. Competitor rank dropped.",
      "[LOYALTIES OS] 150 verified honest reviews live across Amazon & Goodreads. Rating: 4.88/5.",
    ],
    panels: [
      { panelNumber: 41, filename: "panel_41.jpg", title: "The Review Mafia", storyProse: "His new release was attacked by competitor review bots leaving 1-star spam. The competitor had 2,000 fake 5-star reviews.", problem: "Black-hat competitor syndicates buy fake reviews to crowd out honest indie authors.", howWeTackleIt: ["Isolate the author's core reader audience from public platform review pollution."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#8b5cf6" }, timeSaved: "Prevents immediate launch cancellation", technicalMechanism: "Black-Hat Attack Detection" },
      { panelNumber: 42, filename: "panel_42.jpg", title: "The Helpless Appeal", storyProse: "Support bots closed his ticket in four minutes. Big platforms don't care about truth; they care about transaction speed.", problem: "Retailer customer support is automated by scripts that ignore author pleas.", howWeTackleIt: ["Never rely on retailer support to protect your brand reputation."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Weeks of infuriating support ticket ping-pong", technicalMechanism: "Decentralized Reputation Defense" },
      { panelNumber: 43, filename: "panel_43.jpg", title: "Hush's Counter-Measure", storyProse: "Hush laughed: 'I wrote those bot algorithms a decade ago. But bots have no soul. They cannot defend a book when the storm comes.'", problem: "Authors panic when facing artificial bot numbers.", howWeTackleIt: ["Exploit the fatal flaw of bot farms: they cannot create organic community advocacy."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#f43f5e" }, timeSaved: "Replaces terror with tactical clarity", technicalMechanism: "Algorithmic Vulnerability Exploitation" },
      { panelNumber: 44, filename: "panel_44.jpg", title: "The Loyalties ARC Fortress", storyProse: "Agent Ottoline deployed the verified ARC system: individual watermarked review copies and a calm reminder cadence.", problem: "Leaked ARC files appear on pirate websites before official release date.", howWeTackleIt: ["Cryptographically watermark each ARC copy with unique reader hash to prevent piracy."], agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#2563eb" }, timeSaved: "Zero book file leaks", technicalMechanism: "Dynamic Cryptographic Watermarking" },
      { panelNumber: 45, filename: "panel_45.jpg", title: "150 Real Champions", storyProse: "Ottoline vetted 150 passionate genre readers. No bribes. No promised stars. Just raw, honest critique.", problem: "Paid reviews violate FTC regulations and retailer terms of service.", howWeTackleIt: ["Zero bribes, zero paid reviews; 100% compliant and genuine reader advocacy."], agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#10b981" }, timeSaved: "50 hours of awkward manual follow-up emails", technicalMechanism: "FTC-Compliant ARC Screening" },
      { panelNumber: 46, filename: "panel_46.jpg", title: "The Banwave", storyProse: "Amazon purged 1,800 fake reviews from the competitor's listing, burying their rank.", problem: "Artificial bot momentum always collapses when platforms update anti-fraud filters.", howWeTackleIt: ["Wait out the competitor's collapse while holding an unassailable organic position."], agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#f59e0b" }, timeSaved: "Competitor self-destructs without legal fees", technicalMechanism: "Organic Resilience Longevity" },
      { panelNumber: 47, filename: "panel_47.jpg", title: "The Authentic Wave", storyProse: "Our author's 150 real reviews stood tall. Readers noted: 'These reviews feel human. They actually read the book.'", problem: "Readers have developed immunity to generic, empty bot praise.", howWeTackleIt: ["Detailed, passionate reader reviews convert casual browsers at a 3x higher rate."], agentInCharge: { name: "Agent Thessaly", office: "The Scribe", avatarSigil: "T", color: "#f43f5e" }, timeSaved: "Triples ongoing organic conversion rate", technicalMechanism: "Authentic Social Proof Conversion" },
      { panelNumber: 48, filename: "panel_48.jpg", title: "The Unshakable Throne", storyProse: "His book climbed steadily on pure organic momentum. Algorithms change, but genuine reader love is an impenetrable fortress.", problem: "Constant fear of algorithmic rank fluctuations.", howWeTackleIt: ["True reader loyalty outlasts any algorithm update."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Permanent market leadership", technicalMechanism: "Sovereign Audience Moat" },
    ],
  },
  {
    slug: "saga-7",
    issueNumber: 7,
    romanNumeral: "Saga VII",
    title: "The Sovereign Covenant",
    subtitle: "Building a Multi-Format Literary Universe for Lifelong Patrons",
    tag: "Full Autonomy",
    heroKicker: "Issue #7 · The Literary Empire",
    crisisSummary:
      "A fantasy author wants to transcend single $4.99 ebook sales to build a comprehensive multimedia universe with audio narration, subscriber tiers, and private community rooms, but is blocked by platform limitations.",
    swarmSolutionSummary:
      "Izno integrates TombReader web speech synthesis, automated Telegram superfan communities, and recurring patron tiers, creating a $9,000/month recurring literary house with 100% creative sovereignty.",
    primaryAgent: "Full Autonomous Guild",
    simulatedLogs: [
      "[IZNO] Initializing TombReader ambient TTS voice engine... MOUNTED",
      "[IZNO] Setting up subscriber patron tier gates (Founding Readers & Archivists)... OK",
      "[BRAMWELL] Connecting Telegram VIP reader salon with automated token gating... ACTIVE",
      "[FENNICK] Automated DRM-free EPUB/PDF vault unlocked for 600 active patrons... VERIFIED",
      "[NYXA] Scheduling serialized weekly chapter drop automation... READY",
      "[OTTOLINE] Monthly recurring patron revenue verified: $9,240/month... CONFIRMED",
      "[LOYALTIES OS] Complete literary sovereignty achieved. Author + Swarm operating hand-in-hand.",
    ],
    panels: [
      { panelNumber: 49, filename: "panel_49.jpg", title: "Beyond the Ebook", storyProse: "She didn't just want to sell $4.99 ebooks. She wanted an interactive universe with audio, lore, and patron tiers.", problem: "Standard retailers restrict authors to static, single-file text downloads.", howWeTackleIt: ["Expand the book into an interactive, multi-format digital universe."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Unlocks 5x higher revenue per reader", technicalMechanism: "Multi-Format Universe Framework" },
      { panelNumber: 50, filename: "panel_50.jpg", title: "The War Table Blueprint", storyProse: "Izno laid out the tech stack: web reader streaming, integrated text-to-speech narration, and subscription gates.", problem: "Audiobook production costs $3,000-$6,000 per title upfront.", howWeTackleIt: ["Integrate high-speed in-browser speech synthesis directly into the reading experience."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#2563eb" }, timeSaved: "$5,000 upfront studio costs eliminated", technicalMechanism: "TombReader Web Audio Engine" },
      { panelNumber: 51, filename: "panel_51.jpg", title: "In-Browser Audio Narration", storyProse: "Izno linked TombReader TTS. Readers commuting could seamlessly switch from reading to listening with high-quality voice cadence.", problem: "Readers lose their reading progress when switching between phone, computer, and audio.", howWeTackleIt: ["Automatic scroll-depth and audio playback synchronization across all devices."], agentInCharge: { name: "Agent Fennick", office: "The Courier", avatarSigil: "F", color: "#10b981" }, timeSaved: "Seamless cross-device user retention", technicalMechanism: "Progressive Web Synced Reader" },
      { panelNumber: 52, filename: "panel_52.jpg", title: "The VIP Telegram Hall", storyProse: "Agent Bramwell opened the exclusive reader hall. Superfans discussed theories and unlocked secret author dispatches.", problem: "Public social media feeds drown meaningful fan conversations in toxic spam.", howWeTackleIt: ["Automated token-gated private room on Telegram where verified buyers interact."], agentInCharge: { name: "Agent Bramwell", office: "The Herald", avatarSigil: "B", color: "#f59e0b" }, timeSaved: "Zero public comment moderation stress", technicalMechanism: "Token-Gated Community Salon" },
      { panelNumber: 53, filename: "panel_53.jpg", title: "Patron Tiers", storyProse: "600 die-hard fans subscribed at $15/month for early drafts and serialized novellas.", problem: "Authors suffer from 'feast and famine' income cycles between book launches.", howWeTackleIt: ["Build recurring patron subscriptions that deposit predictable monthly income directly."], agentInCharge: { name: "Agent Ottoline", office: "The Analyst", avatarSigil: "O", color: "#8b5cf6" }, timeSaved: "Eliminates income instability", technicalMechanism: "Recurring Membership Protocol" },
      { panelNumber: 54, filename: "panel_54.jpg", title: "The $9,000/Month Empire", storyProse: "She reached $9,000/month in recurring patron revenue, immune to retailer algorithm changes.", problem: "Vulnerability to sudden retailer policy or royalty rate changes.", howWeTackleIt: ["Independent patron income protects the author from any platform volatility."], agentInCharge: { name: "Izno", office: "President & Tech Sage", avatarSigil: "I", color: "#0f172a" }, timeSaved: "Permanently secures financial future", technicalMechanism: "Platform-Immune Cashflow Engine" },
      { panelNumber: 55, filename: "panel_55.jpg", title: "Mentoring New Authors", storyProse: "She sat on the Loyalties council beside Izno and Hush, showing new writers the path to independence.", problem: "Successful authors are often isolated without a guild of peers.", howWeTackleIt: ["Join the Sovereign Council to guide and cross-promote the next generation of authors."], agentInCharge: { name: "Hush", office: "Reformed Marketing Witch", avatarSigil: "H", color: "#f43f5e" }, timeSaved: "Builds generational author power", technicalMechanism: "Sovereign Guild Council Alliance" },
      { panelNumber: 56, filename: "panel_56.jpg", title: "The Eternal Covenant", storyProse: "Her words were protected. Her readers were hers. She built a legacy that would outlive the platforms.", problem: "Books disappearing into forgotten digital archives when companies shut down.", howWeTackleIt: ["Open standards, DRM-free files, and private community ledgers ensure permanent preservation."], agentInCharge: { name: "Full Autonomous Guild", office: "The Swarm", avatarSigil: "⚡", color: "#10b981" }, timeSaved: "Permanent literary legacy secured", technicalMechanism: "Eternal Literary Covenant" },
    ],
  },
];

export function getDetailedSagaBySlug(slug: string): DetailedSaga | undefined {
  const normalized = slug.toLowerCase().trim();
  return DETAILED_SAGAS.find(
    (s) =>
      s.slug === normalized ||
      String(s.issueNumber) === normalized ||
      s.romanNumeral.toLowerCase() === normalized
  );
}
