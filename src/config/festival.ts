/**
 * loyalties.space — Festival & Daily Premiere Configuration
 * "Netflix for Indie Authors: A New Premiere Every Night"
 *
 * Includes the 7-day Weekly Rhythm, Pandora's Serial, Swarm Bots,
 * Gamification Points System, and Author Storefront Standards.
 */

export interface GuestAuthor {
  name: string;
  penName?: string;
  avatar: string;
  bio: string;
  location: string;
  genre: string;
  bookTitle: string;
  bookCover: string;
  bookLogline: string;
  standingScore: number; // Out of 100 based on reader engagement & on-time delivery
  storefrontSlug: string;
}

export interface DayDropItem {
  id: string;
  title: string;
  type: "signed-book" | "merch" | "bundle" | "bonus-chapter";
  priceUsd: number;
  priceInr: number;
  originalPriceUsd: number;
  originalPriceInr: number;
  description: string;
  badge: string;
  inStock: number;
}

export interface LiveReading {
  chapterTitle: string;
  audioDuration: string;
  audioExcerptUrl?: string;
  teaserText: string;
  fullExcerpt: string;
}

export interface AuthorQA {
  question: string;
  asker: string;
  answer: string;
  timestamp: string;
}

export interface BehindTheScenesItem {
  title: string;
  type: "evidence-board" | "discarded-scene" | "tarot-spread" | "character-playlist" | "world-map";
  description: string;
  artifactSnippet: string;
}

export interface DailyFestivalSchedule {
  dayOfWeek: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  dayIndex: number; // 0 for Mon, 6 for Sun
  themeTitle: string;
  themeTagline: string;
  genre: string;
  accentColor: string;
  badgeColor: string;
  soundEffect: string;
  crossPollinationNote: string;
  guest: GuestAuthor;
  drop: DayDropItem;
  reading: LiveReading;
  qa: AuthorQA[];
  bts: BehindTheScenesItem;
  tarotCard?: {
    cardName: string;
    romanNumeral: string;
    meaning: string;
    shiningTarotUrl: string;
  };
}

export const WEEKLY_RHYTHM: DailyFestivalSchedule[] = [
  {
    dayOfWeek: "Monday",
    dayIndex: 0,
    themeTitle: "Midnight Manhunt",
    themeTagline: "High-octane thrillers, forensic procedural, and gritty noir crime.",
    genre: "Thriller & Crime",
    accentColor: "#ff8800", // Tron Amber
    badgeColor: "rgba(255, 136, 0, 0.25)",
    soundEffect: "*GUNSHOT_ECHO!*",
    crossPollinationNote: "Grog bot routes this invitation exclusively to readers tagged for high-stakes suspense.",
    guest: {
      name: "Vance Cross",
      penName: "Vance Cross",
      avatar: "/stories/gallery/panel_41.jpg",
      bio: "Former investigative journalist turned thriller novelist. Writes razor-sharp cat-and-mouse crime novels set in rain-slicked industrial harbors.",
      location: "Chicago, IL",
      genre: "Gritty Noir Thriller",
      bookTitle: "The Concrete Alibi",
      bookCover: "/stories/gallery/panel_43.jpg",
      bookLogline: "When an anonymous confession is phoned into homicide dispatch 12 minutes before the murder happens, Detective Raynor must race the caller's clock.",
      standingScore: 98,
      storefrontSlug: "vance-cross",
    },
    drop: {
      id: "drop-mon-vance",
      title: "The Concrete Alibi · Signed Hardcover + Noir Casebook",
      type: "bundle",
      priceUsd: 18,
      priceInr: 1499,
      originalPriceUsd: 32,
      originalPriceInr: 2699,
      description: "Hand-numbered collector's hardcover stamped with the Chicago Precinct cold seal, plus Vance's 24-page spiral-bound police notebook.",
      badge: "Festival 40% Drop",
      inStock: 24,
    },
    reading: {
      chapterTitle: "Chapter 4: The Rain in District 9",
      audioDuration: "6 min 12 sec",
      teaserText: "The squad car's wipers slapped like a metronome counting down the victim's last breath.",
      fullExcerpt:
        "The call didn't come through the switchboard. It arrived on the dead desk in the back of forensics—the landline that hadn't had a dial tone since the flood of '98. Raynor picked it up on the second ring, smelling ozone and cheap roast chicory. 'Raynor,' a woman's voice whispered, flat as a knife laid flat on marble. 'At eleven forty-four, Marcus Diaz will fall off the West Pier. If you run now, you will arrive in time to hear the splash.' Raynor checked his wristwatch. Eleven thirty-two. Exactly twelve minutes.",
    },
    qa: [
      {
        question: "How do you map out such frantic countdown pacing?",
        asker: "@noir_reader_dan",
        answer: "I set a digital chess clock on my desk. If a paragraph doesn't advance the tension or tick down the clock, it gets deleted.",
        timestamp: "8:14 PM",
      },
      {
        question: "Is Raynor based on a real homicide detective you shadowed?",
        asker: "@chicago_scribe",
        answer: "He’s an amalgam of three detectives I covered in '09. All three drank black coffee and never wore seatbelts.",
        timestamp: "8:26 PM",
      },
    ],
    bts: {
      title: "The West Pier Murder Evidence Board",
      type: "evidence-board",
      description: "Vance's real pinboard connecting the 12-minute phone coordinates with actual harbor patrol tide charts.",
      artifactSnippet: "EVIDENCE_PIN_01: Call dialed from payphone at Pier 4. TIDE: Low tide at 23:40. WITNESS: 1 night watchman asleep in booth.",
    },
  },
  {
    dayOfWeek: "Tuesday",
    dayIndex: 1,
    themeTitle: "Tarot & Shadows",
    themeTagline: "Dark fantasy, forbidden occult grimoires, and arcane political intrigue.",
    genre: "Dark Fantasy & Occult",
    accentColor: "#00f0ff", // Tron Neon Cyan
    badgeColor: "rgba(0, 240, 255, 0.25)",
    soundEffect: "*ARCANA_UNVEILED!*",
    crossPollinationNote: "Directly wired into Shining Tarot & Netherfiend Arcana. Dark fantasy devotees gather under the 13th card.",
    guest: {
      name: "Morrigan Vance",
      penName: "Morrigan Vance",
      avatar: "/stories/gallery/panel_27.jpg",
      bio: "Occult folklorist and fantasy author. Specializes in dark gothic worlds where tarot archetypes are literal natural laws that govern reality.",
      location: "Edinburgh, Scotland",
      genre: "Gothic Dark Fantasy",
      bookTitle: "The Glass Coven",
      bookCover: "/stories/gallery/panel_28.jpg",
      bookLogline: "In a city where mirrors are outlawed, a rogue apprentice steals the Mirror of the Moon and summons the court that ruled three centuries ago.",
      standingScore: 99,
      storefrontSlug: "morrigan-vance",
    },
    drop: {
      id: "drop-tue-morrigan",
      title: "The Glass Coven Deluxe EPUB + Bone Tarot Arcana Cards",
      type: "bundle",
      priceUsd: 14,
      priceInr: 1199,
      originalPriceUsd: 28,
      originalPriceInr: 2399,
      description: "DRM-free omnibus with ambient soundtrack cues, accompanied by a custom 4-card metallic foil Tarot set designed by Shining Tarot.",
      badge: "Shining Tarot Tie-In",
      inStock: 35,
    },
    reading: {
      chapterTitle: "The Reading of the 13th Major Arcana",
      audioDuration: "7 min 40 sec",
      teaserText: "The cards did not bend to the reader's hands; the reader's fingers bled to shape the cards.",
      fullExcerpt:
        "The candles in the crypt didn't gutter from the draft—they went out because the dark had substance. Ossiran took his seat at the iron altar. 'Draw,' he commanded without looking up from the velvet cloth. Morrigan reached for the deck. The cards felt cold as lead pulled from a winter river. When she turned the face, there was no painted saint or crowned emperor. There was only a silver key resting inside an open skull. 'The Thirteenth Arcanum,' Ossiran murmured, his eye sockets flashing faint violet fire. 'The gate is already unlatched.'",
    },
    qa: [
      {
        question: "How is the magic in The Glass Coven connected to Shining Tarot?",
        asker: "@tarot_witch_99",
        answer: "Every card in Shining Tarot is a literal door in the book's cosmology. When a character draws the Hanged Man, gravity actually shifts.",
        timestamp: "9:05 PM",
      },
    ],
    bts: {
      title: "The Coven's Tarot Correspondence Table",
      type: "tarot-spread",
      description: "The author's working grimoire mapping the 22 Major Arcana to the 22 ruling Houses of the Concord.",
      artifactSnippet: "CARD XIII: The Tomb of Netherfiend. ELEMENT: Void / Purple Glass. RULING MASCOT: Ossiran the Skull Sovereign.",
    },
    tarotCard: {
      cardName: "The High Priestess & The Moon",
      romanNumeral: "II & XVIII",
      meaning: "Intuition unmasking illusions. The secrets buried beneath corporate publishing.",
      shiningTarotUrl: "https://shiningtarot.com",
    },
  },
  {
    dayOfWeek: "Wednesday",
    dayIndex: 2,
    themeTitle: "Debut Night",
    themeTagline: "Celebrating first-time authors launching their debut masterpiece into the world.",
    genre: "Debut Launches",
    accentColor: "#0284c7", // Tron Azure
    badgeColor: "rgba(2, 132, 199, 0.25)",
    soundEffect: "*DEBUT_FANFARE!*",
    crossPollinationNote: "The launchpad: vetted debut authors receive the full weight of the collective audience on release day.",
    guest: {
      name: "Elena Thorne",
      penName: "Elena Thorne",
      avatar: "/stories/gallery/panel_01.jpg",
      bio: "Debut speculative fiction author. Wrote her debut novel over five years while working as a rare map archivist in Boston.",
      location: "Boston, MA",
      genre: "Historical Speculative",
      bookTitle: "The Glass Cartographer",
      bookCover: "/stories/gallery/panel_05.jpg",
      bookLogline: "A 17th-century cartographer discovers that mapping an uncharted island doesn't just record the land—it forces the land to physically reshape itself.",
      standingScore: 97,
      storefrontSlug: "elena-thorne",
    },
    drop: {
      id: "drop-wed-elena",
      title: "The Glass Cartographer Debut Starter Bundle",
      type: "bundle",
      priceUsd: 9,
      priceInr: 799,
      originalPriceUsd: 22,
      originalPriceInr: 1899,
      description: "Debut eBook + Audio reading + Hand-penned letter from Elena detailing her 5-year journey from rejection pile to publication.",
      badge: "Debut Special",
      inStock: 50,
    },
    reading: {
      chapterTitle: "Chapter 1: The Ink Runs Backwards",
      audioDuration: "5 min 50 sec",
      teaserText: "Every cartographer knows ink dries darker. On this parchment, the ink flowed back toward the quill tip.",
      fullExcerpt:
        "The ink was supposed to dry by midnight. It was iron gall, brewed thick with crushed oak galls and beer vinegar. But when Elena lifted the candle to inspect the coastline of Cape Sorrow, the shoreline was moving. A thin black filament of ink crept backward from the reef, curling into the nib of her pen like an obedient snake. She pressed her thumb to the page. The paper didn't feel like calfskin vellum. It felt like warm skin, breathing once every four seconds.",
    },
    qa: [
      {
        question: "How did it feel when you got your first 5-star review from Loyalties ARC team?",
        asker: "@first_book_journey",
        answer: "I cried for an hour. After 40 agent rejections, having 150 real readers understand my characters was transformative.",
        timestamp: "8:42 PM",
      },
    ],
    bts: {
      title: "Elena's 5-Year Scrivener Journey & First Rejection",
      type: "discarded-scene",
      description: "Elena shares the exact form rejection letter from 2021 that almost made her delete the manuscript.",
      artifactSnippet: "REJECTION_2021: 'Your writing is evocative, but our marketing department does not see a clear comp title.' (Framed on her wall!)",
    },
  },
  {
    dayOfWeek: "Thursday",
    dayIndex: 3,
    themeTitle: "Haunted Hours",
    themeTagline: "Psychological dread, cosmic horror, and things that whisper in empty halls.",
    genre: "Horror & Dread",
    accentColor: "#ff6600", // Tron Fire Orange
    badgeColor: "rgba(255, 102, 0, 0.25)",
    soundEffect: "*DOOR_CREAK!*",
    crossPollinationNote: "Chills strictly for horror readers. No romance or cozy mystery readers receive this alert.",
    guest: {
      name: "Silas Finch",
      penName: "Silas Finch",
      avatar: "/stories/gallery/panel_19.jpg",
      bio: "Horror author and audio dramatist. Known for atmospheric rural dread and claustrophobic isolation narratives.",
      location: "Appalachia, NC",
      genre: "Atmospheric Folk Horror",
      bookTitle: "The Screaming Well",
      bookCover: "/stories/gallery/panel_20.jpg",
      bookLogline: "An abandoned limestone quarry in the Blue Ridge Mountains begins producing radio broadcasts of conversations that won't happen until next year.",
      standingScore: 98,
      storefrontSlug: "silas-finch",
    },
    drop: {
      id: "drop-thu-silas",
      title: "The Screaming Well · Black-Light Edition + 3D Audio Track",
      type: "bundle",
      priceUsd: 15,
      priceInr: 1299,
      originalPriceUsd: 26,
      originalPriceInr: 2199,
      description: "Deluxe paperback printed with invisible black-light ink revelations on select pages, plus a 3D binaural radio recording.",
      badge: "Glows Under UV",
      inStock: 18,
    },
    reading: {
      chapterTitle: "Do Not Look into the Cistern at 03:00",
      audioDuration: "8 min 15 sec",
      teaserText: "The frequency was 91.3 FM. The station had been burned down in 1974.",
      fullExcerpt:
        "The static had a pulse. It sounded like someone walking in dry autumn leaves through a long hallway. Silas turned the dial by half a millimeter. Through the hiss of dying suns came a woman's laughter—not scary, not demonic, just normal and casual. 'Pass the salt, Caleb,' she said. 'The baby is kicking.' Silas dropped his pencil. His sister's name was Caleb. She wasn't pregnant. She wasn't even married. And she was sitting right behind him in the living room.",
    },
    qa: [
      {
        question: "Do you write these stories in the dark?",
        asker: "@spooky_reader",
        answer: "Always between 1:00 AM and 4:00 AM with a single amber reading lamp. If I'm not unsettled, the reader won't be either.",
        timestamp: "9:12 PM",
      },
    ],
    bts: {
      title: "Appalachian Radio Tower Field Recordings",
      type: "world-map",
      description: "The actual audio waveform and topographical maps of the abandoned limestone quarries in Mitchell County.",
      artifactSnippet: "FREQUENCY_LOG: 91.3 MHz detected in hollow. Signal origin: Underground cistern depth 42m.",
    },
  },
  {
    dayOfWeek: "Friday",
    dayIndex: 4,
    themeTitle: "Heartbreak Hotel",
    themeTagline: "Slow-burn romance, enemies-to-lovers, and fierce emotional stakes.",
    genre: "Romance & Drama",
    accentColor: "#ffaa44", // Tron Electric Gold
    badgeColor: "rgba(255, 170, 68, 0.25)",
    soundEffect: "*HEARTBEAT_DRUM!*",
    crossPollinationNote: "Romance keeps its own night on the premiere stage.",
    guest: {
      name: "Camilla Laurent",
      penName: "Camilla Laurent",
      avatar: "/stories/gallery/panel_09.jpg",
      bio: "USA Today bestselling romance author. Writes high-stakes enemies-to-lovers stories with razor-sharp banter and profound emotional depth.",
      location: "Montreal, Canada",
      genre: "Gothic Romantic Suspense",
      bookTitle: "Letters to a Thorn",
      bookCover: "/stories/gallery/panel_14.jpg",
      bookLogline: "Two rival antiquities dealers are forced to share a suite during an auction in Venice, only to discover their mysterious client wants both of them dead.",
      standingScore: 100,
      storefrontSlug: "camilla-laurent",
    },
    drop: {
      id: "drop-fri-camilla",
      title: "Letters to a Thorn · Suite Key Bundle + Secret Epilogue",
      type: "bundle",
      priceUsd: 12,
      priceInr: 999,
      originalPriceUsd: 24,
      originalPriceInr: 1999,
      description: "Omnibus eBook with 3 deleted spicy chapters, plus a brass vintage hotel key charm stamped with 'Suite 104 · Venice'.",
      badge: "Exclusive Epilogue",
      inStock: 40,
    },
    reading: {
      chapterTitle: "The Rain on the Balcony",
      audioDuration: "6 min 45 sec",
      teaserText: "He stood close enough that she could smell the cedar smoke on his coat and the lie on his lips.",
      fullExcerpt:
        "The French doors were open to the canal. Outside, the Venetian rain drummed like thousands of whispered apologies against the terracotta roof tiles. Julian reached past her to fasten the latch, his sleeve brushing her bare shoulder. Neither of them moved. 'You're still holding the forged provenance in your evening bag, Camilla,' he murmured, his breath warm against her temple. 'And you're still standing close enough for me to steal your passport,' she replied without flinching. Julian let out a low laugh that ended in her collarbone.",
    },
    qa: [
      {
        question: "How do you keep tension so high when readers know they'll end up together?",
        asker: "@romance_addict_x",
        answer: "By making the emotional surrender harder than any physical danger. In real life, being vulnerable is more terrifying than an assassin.",
        timestamp: "8:55 PM",
      },
    ],
    bts: {
      title: "Suite 104 Spotify Moodboard & Deleted Scene",
      type: "character-playlist",
      description: "Camilla's private playlist of dark cello tangos and the original spicy cut-scene from Chapter 14.",
      artifactSnippet: "TRACKLIST: Max Richter, Agnes Obel, Astor Piazzolla. SCENE_CUT: Julian reveals the scar on his shoulder under the chandelier.",
    },
  },
  {
    dayOfWeek: "Saturday",
    dayIndex: 5,
    themeTitle: "Worldbuilders",
    themeTagline: "Epic fantasy, sprawling sci-fi universes, graphic novels, and comic creators.",
    genre: "Sci-Fi & Epic Fantasy",
    accentColor: "#7dd3fc", // Tron Ice Cyan
    badgeColor: "rgba(125, 211, 252, 0.25)",
    soundEffect: "*HYPERSPACE_JUMP!*",
    crossPollinationNote: "Readers who crave intricate star charts, magic systems, and graphic novel lore converge here.",
    guest: {
      name: "Kaelen Voss",
      penName: "Kaelen Voss",
      avatar: "/stories/gallery/panel_33.jpg",
      bio: "Aerospace engineer and hard sci-fi novelist. Crafts massive space operas built on rigorous relativistic physics and deep philosophical questions.",
      location: "Austin, TX",
      genre: "Hard Sci-Fi & Space Opera",
      bookTitle: "The Dyson Citadel",
      bookCover: "/stories/gallery/panel_37.jpg",
      bookLogline: "When an engineer discovers that the Dyson sphere encasing Vega is draining not heat, but the timeline itself, humanity's future hangs in the balance.",
      standingScore: 99,
      storefrontSlug: "kaelen-voss",
    },
    drop: {
      id: "drop-sat-kaelen",
      title: "The Dyson Citadel Collector's Variant + Blueprint Poster",
      type: "bundle",
      priceUsd: 19,
      priceInr: 1599,
      originalPriceUsd: 35,
      originalPriceInr: 2999,
      description: "Signed hardcover comic book edition with graphic novel illustrations by comic artists, plus a 24x36 architectural blueprint poster.",
      badge: "Graphic Variant",
      inStock: 25,
    },
    reading: {
      chapterTitle: "Jump Drive Ignition: Sector 7",
      audioDuration: "7 min 10 sec",
      teaserText: "The laws of Newton hold until the ring reaches 99.8% light speed. After that, Newton is just a memory.",
      fullExcerpt:
        "The reactor didn't roar; it hummed at a frequency so deep you felt it in your molar teeth before your ears registered it. On the bridge of the Vanguard, Kaelen watched the telemetry displays turn crimson. The Dyson array spanned three hundred million kilometers across the star's equator—a belt of mirrors reflecting starlight into quantum accumulators. 'Ring velocity confirmed,' the ship's intelligence reported. 'We have slipped outside the causal envelope. Sector 7 has ceased to exist in yesterday's sky.'",
    },
    qa: [
      {
        question: "Is the Dyson array physically possible according to known physics?",
        asker: "@hard_sf_fan",
        answer: "Yes. The angular momentum and tension in the array follow papers in the Astrophysical Journal.",
        timestamp: "9:30 PM",
      },
    ],
    bts: {
      title: "Vega Dyson Array Orbital Mechanics Blueprint",
      type: "world-map",
      description: "Kaelen's CAD models and orbital trajectories calculated using real NASA ephemeris datasets.",
      artifactSnippet: "DIAMETER: 2.8 AU. MATERIAL: Carbon-nanotube tensile cables with solar sail mirrors. REFLECTANCE: 99.98%.",
    },
  },
  {
    dayOfWeek: "Sunday",
    dayIndex: 6,
    themeTitle: "Story Circle",
    themeTagline: "Community salon, reader votes for next week's theme, and author MVP crowning.",
    genre: "Community & Salon",
    accentColor: "#00f0ff", // Tron Cyan
    badgeColor: "rgba(0, 240, 255, 0.25)",
    soundEffect: "*CROWNING_CHEER!*",
    crossPollinationNote: "Where all tribes meet. Readers vote on next week's wildcards, and the weekly MVP author is honored.",
    guest: {
      name: "President Izno",
      penName: "Izno",
      avatar: "/stories/izno.jpg",
      bio: "President of Loyalties, lead author of Netherfiend, and system architect. Built the house desk so authors never pay platform rent again.",
      location: "Sanctum Core",
      genre: "Grimdark Dark Fantasy",
      bookTitle: "Netherfiend: A Novella of the Arcana",
      bookCover: "/stories/gallery/panel_56.jpg",
      bookLogline: "Three broken survivors carry cursed purple glass into a city where ruling houses looked away, and a tomb that reads the Arcana as law decides their fate.",
      standingScore: 100,
      storefrontSlug: "izno",
    },
    drop: {
      id: "drop-sun-izno",
      title: "Story Circle Pass · Free Netherfiend EPUB + 500 Loyalty XP",
      type: "bonus-chapter",
      priceUsd: 0,
      priceInr: 0,
      originalPriceUsd: 15,
      originalPriceInr: 1299,
      description: "Instant access to Izno's novella, plus 500 bonus reader loyalty points to spend across any author's store.",
      badge: "Free Sunday Gift",
      inStock: 999,
    },
    reading: {
      chapterTitle: "The Sovereign Covenant",
      audioDuration: "6 min 00 sec",
      teaserText: "Your words are protected. The readers are yours. The castle is yours.",
      fullExcerpt:
        "The council table in Loyalties was built from heart-oak, scarred with hundreds of coffee cup rings, ink blots, and manuscript revisions. Izno turned the brass chronometer in his palms, watching the gears mesh into alignment. 'Look out the window,' he told the authors sitting around him. 'The big tech platforms want you to believe that without them, you are invisible. But look at the reader ledger tonight. Twelve thousand readers showed up. They didn't come for an algorithm. They came for your stories. Welcome to Loyalties.'",
    },
    qa: [
      {
        question: "How do authors join the weekly festival roster?",
        asker: "@indie_author_kate",
        answer: "Apply through the Author Slot desk. Demiurge vets your manuscript quality and Entoma locks your headliner day.",
        timestamp: "8:00 PM",
      },
    ],
    bts: {
      title: "Weekly Swarm Telemetry & Reader Leaderboard",
      type: "evidence-board",
      description: "Izno & Hush's weekly debrief showing 98% royalties delivered directly into author accounts with zero middleman fees.",
      artifactSnippet: "FESTIVAL_WEEK_METRICS: 14,200 unique readers attended. 4,800 serial pieces collected. Net author payout: 98.2%.",
    },
  },
];

/**
 * PANDORA'S 7-DAY SERIAL: "The Obsidian Key"
 * One continuous story told in 7 daily episodic pieces.
 * Readers collect all 7 pieces to unlock the ending, badge, and 500 points!
 */
export interface SerialChapter {
  dayIndex: number;
  dayName: string;
  chapterNumber: number;
  title: string;
  summary: string;
  fullStory: string;
  pieceArtifactName: string;
}

export const PANDORA_SERIAL_TITLE = "The Obsidian Key";
export const PANDORA_SERIAL_SUBTITLE = "A 7-Day Journey across the Arcane Underbelly";

export const PANDORA_SERIAL_CHAPTERS: SerialChapter[] = [
  {
    dayIndex: 0,
    dayName: "Monday",
    chapterNumber: 1,
    title: "Part I: The Broken Lock",
    summary: "In a rain-slicked harbor, Pandora uncovers a brass chest sealed with a lock that has no keyway.",
    fullStory:
      "The salt air stung like vinegar against Pandora's skin. Beneath the rotting pier of Warehouse 14, half-submerged in black brackish water, rested the iron-banded chest. It had no keyway, no hinges, and no seam where the lid met the hull. Only seven circular depressions carved along its rim, glowing with faint phosphor. 'One seal for every night,' Pandora whispered, slipping her lockpick back into her leather sleeve. 'And the first night belongs to the manhunt.'",
    pieceArtifactName: "Phosphor Lock Fragment",
  },
  {
    dayIndex: 1,
    dayName: "Tuesday",
    chapterNumber: 2,
    title: "Part II: The Card of Knives",
    summary: "A blind card reader in the catacombs reveals the card that turns metal into glass.",
    fullStory:
      "The incense in the catacomb smelled of dried mugwort and melted tallow. Ossiran's Witch-Seneschal Velisande laid a single black card face-down upon the limestone floor. When Pandora turned it over, the illustration was not Death, but an hourglass filled with purple glass shards. 'The second piece is not metal,' Velisande said, her smile lovely and terrifying. 'It is the memory of what you sacrificed to write your first truth.'",
    pieceArtifactName: "Arcana Glass Shard",
  },
  {
    dayIndex: 2,
    dayName: "Wednesday",
    chapterNumber: 3,
    title: "Part III: The Scribe's Confession",
    summary: "In an ink-stained garret, a debut scribe admits to hiding the second key in her rejected draft.",
    fullStory:
      "Piles of manuscript paper reached to the rafters of the attic room. Elena was there, her fingers stained black with gall ink. 'They told me to rewrite the third act,' she told Pandora, holding a single charred page over the candle. 'They said audiences don't want darkness; they want comfortable lies. So I burned the chapter—but I carved the words into the underside of the floorboards.'",
    pieceArtifactName: "Ink-Stained Vellum Seal",
  },
  {
    dayIndex: 3,
    dayName: "Thursday",
    chapterNumber: 4,
    title: "Part IV: What Scratches in the Dark",
    summary: "At 03:00 AM, the third seal responds to the sound of claws scratching beneath the floor.",
    fullStory:
      "Silence is never empty; it is simply crowded with things that don't make human sounds. The fourth seal was cold as an iron corpse. When Pandora pressed her thumb against it, she heard the radio frequency from the Screaming Well: 91.3 FM. 'Do not turn the dial,' a voice whispered from inside the brass mechanism. 'If you let them hear your name, they will come to claim the copyright.'",
    pieceArtifactName: "Limestone Echo Seal",
  },
  {
    dayIndex: 4,
    dayName: "Friday",
    chapterNumber: 5,
    title: "Part V: Love in the Ruins",
    summary: "In an abandoned Venetian suite, two rivals refuse to open the fifth lock without holding hands.",
    fullStory:
      "The lace curtains billowed into Suite 104 like phantoms dancing to silent violins. Julian held the silver pin; Pandora held the lantern. 'If we open this lock together,' Julian warned, his fingers brushing hers over the mechanism, 'there is no returning to being strangers. A covenant once made cannot be undone by an algorithm.' Pandora smiled. 'Turn the pin, darling.'",
    pieceArtifactName: "Venetian Suite Key Charm",
  },
  {
    dayIndex: 5,
    dayName: "Saturday",
    chapterNumber: 6,
    title: "Part VI: The Machine Speaks",
    summary: "The Dyson array aligns, pulsing the sixth cipher across the star's corona.",
    fullStory:
      "Above the orbital platform, the solar mirrors of the Dyson Citadel refocused into a single beam of coherent green light. The beam struck the sixth slot on Pandora's chest with a sound like a cathedral bell chiming in deep vacuum. The iron began to sing. Ciphers of ancient code—Python, Rust, and archaic machine instructions—scrolled across the metal surface.",
    pieceArtifactName: "Solar Corona Core",
  },
  {
    dayIndex: 6,
    dayName: "Sunday",
    chapterNumber: 7,
    title: "Part VII: The Sovereign Gateway (Grand Finale)",
    summary: "The chest unlocks, revealing the Obsidian Key and granting author sovereignty to all who persevered.",
    fullStory:
      "All seven seals flared into radiant gold light. With a hiss of breaking seals that echoed through the entire Loyalties sanctum, the chest opened. Inside lay no gold, no diamonds, and no corporate contracts. Inside lay a single, heavy key carved from obsidian, cold as starlight, and a ledger containing the unencrypted names of twelve thousand devoted readers. Izno stepped out from the shadows of the council table. 'You didn't just collect seven chapters, chronicler,' he said softly. 'You built an unassailable fortress. The castle is yours. Welcome home.'",
    pieceArtifactName: "The Obsidian Sovereign Key",
  },
];

/**
 * THE 4 BOT ARCHITECTS WHO MAKE DAILY POSSIBLE
 */
export interface BotArchitect {
  name: string;
  title: string;
  role: string;
  jurisdiction: string;
  avatar: string;
  color: string;
  badge: string;
  telemetryMetric: string;
  howItWorks: string;
}

export const BOT_ARCHITECTS: BotArchitect[] = [
  {
    name: "Demiurge",
    title: "The Guest Pipeline Architect",
    role: "Automated Author Queue & Vetting",
    jurisdiction: "Keeps a 90-day queue of guest authors booked months ahead with zero human fatigue.",
    avatar: "/stories/gallery/panel_12.jpg",
    color: "#ff8800",
    badge: "90-Day Queue Locked",
    telemetryMetric: "142 Authors in Review Pipeline",
    howItWorks:
      "Vets manuscript submissions, checks author standing scores, and schedules headliner slots with automated calendar confirmations.",
  },
  {
    name: "Entoma",
    title: "The Calendar Weaver",
    role: "Time-Lock Scheduling & Broadcast Slots",
    jurisdiction: "Fills the 7-day broadcast calendar, handles global timezones, and locks stage timing.",
    avatar: "/stories/gallery/panel_21.jpg",
    color: "#00f0ff",
    badge: "Calendar 100% Filled",
    telemetryMetric: "7/7 Nights Synchronized",
    howItWorks:
      "Coordinates live reading audio drops, synchronizes Q&A windows across time zones, and switches daily stages automatically at midnight.",
  },
  {
    name: "Pandora",
    title: "The Aesthetic & Serial Artificer",
    role: "Visual Themes & Week-Long Serial Author",
    jurisdiction: "Creates each day's distinct DC-comic look and authors the weekly 7-part serial hook.",
    avatar: "/stories/gallery/panel_36.jpg",
    color: "#7dd3fc",
    badge: "Serial Part Active",
    telemetryMetric: "1,240 Daily Readers Collecting",
    howItWorks:
      "Generates custom typographic colorways, designs the daily festival badges, and crafts the gripping narrative serial that ensures readers return every 24 hours.",
  },
  {
    name: "Grog",
    title: "The Behavioral Dispatch Router",
    role: "Smart Reader Clustering & Zero-Spam Delivery",
    jurisdiction: "Sends each day's invitation ONLY to readers who actually read that genre.",
    avatar: "/stories/gallery/panel_47.jpg",
    color: "#ffaa44",
    badge: "Zero-Spam Filter ON",
    telemetryMetric: "68% Open Rate on Monday Thrillers",
    howItWorks:
      "Analyzes behavioral tags (Bingers, Reviewers, Fans, Quiet Readers). A thriller lover receives Monday's email; a romance fan receives Friday's Heartbreak Hotel. Never a generic list blast.",
  },
];

/**
 * GAMIFICATION & READER POINTS SYSTEM
 * Simple in-system loyalty points (Arcane XP) avoiding crypto complications.
 */
export const POINTS_SYSTEM = {
  earn: [
    { action: "Daily Festival Check-in & Chapter Collect", points: 50, note: "Per day Mon-Sat" },
    { action: "Complete all 7 Days of Pandora's Serial", points: 200, note: "+ Sovereign Chronicler Badge" },
    { action: "Submit an Approved Question in Author Q&A", points: 30, note: "Once per day" },
    { action: "Post a Verified Honest ARC Review", points: 150, note: "Screened by Ottoline" },
    { action: "Invite an Author Friend to the Festival", points: 100, note: "When they claim free seat" },
  ],
  spend: [
    { perk: "Unlock Deleted / Bonus Author Chapter", cost: 100, badge: "Bonus Chapter" },
    { perk: "Early ARC Access to Next Month's Headliner", cost: 250, badge: "VIP ARC Pass" },
    { perk: "Festival 50% Off Discount on Signed Hardcover", cost: 400, badge: "Physical Merch" },
    { perk: "Exclusive 1-on-1 Q&A Direct Voice Note with Author", cost: 600, badge: "Rare Access" },
  ],
};
