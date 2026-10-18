/**
 * Public copy for loyalties.space.
 * Rename mascots, guardians, prices, and blurbs here.
 * Prices are placeholders and are not an offer of sale.
 */

export const HOUSE_NAME = "loyalties.space";
export const HOUSE_LINE = "the marketing agency for book authors";

/** Free book and the tomb. Change the spelling here only. */
export const BRAND_NAME = "Netherfiend";
export const BOOK_HREF = "/netherfiend";
export const BRAND_LINE = `${HOUSE_NAME} presents ${BRAND_NAME}`;

export const MASCOT_SOVEREIGN_NAME = "Ossiran";
export const MASCOT_SERVANT_NAME = "Velisande";

export const SOVEREIGN = {
  name: MASCOT_SOVEREIGN_NAME,
  title: `Skull Sovereign of ${BRAND_NAME}`,
  office: "Bearer of the Thirteenth Arcanum",
  caption:
    "Eyeless for 311 years. Violet-cored fire in the sockets, a dark iron circlet, bone hands, and an unnerving stillness.",
  quote: "I am never pleased when the cards do exactly what they promise.",
} as const;

export const SERVANT = {
  name: MASCOT_SERVANT_NAME,
  title: `Witch-Seneschal of ${BRAND_NAME}`,
  office: "Keeper of the Bone Deck",
  caption:
    "A black and violet dress, silver key-shaped hair pins, and the Bone Deck at her waist. She never raises her voice. The smile is lovely and frightening.",
} as const;

/** Placeholder. Confirm the public address before a campaign uses it. */
export const SHINING_TAROT_NAME = "Shining Tarot";
export const SHINING_TAROT_URL = "https://shiningtarot.com";

export const FLAGSHIP = {
  title: BRAND_NAME,
  subtitle: "A Novella of the Arcana",
  author: "Izno",
  world: "Resurgence: The Veil of Darkness",
  genres: ["Grimdark dark fantasy", "Tarot magic", "Political intrigue"],
  status: "Coming soon. Chapters 1 to 4 are drafted. Ask for the free reader edition.",
  logline:
    "Three broken survivors carry the same cursed purple glass into a city where the ruling Houses have gone blind, and an ancient tomb that reads the Arcana as law decides whether to save them or use them.",
  tagline: "Every card is a door. Most people only ever knock.",
  taglineAlt: "The dark remembers.",
  summary:
    "Three broken survivors carry the same cursed purple glass into a city where the ruling Houses have gone blind, and an ancient tomb that reads the Arcana as law decides whether to save them or use them.",
  blurb: [
    "On the same night, in three corners of the world, three people kill someone they love. In a flooded alley, Riegel watches his brother die on his own knife. On a crumbling southern estate, Anna's blade finds her father's heart. In the western badlands, Creez fires a holy bullet into the demon wearing his little cousin's face.",
    "Each tragedy carried the same mark: a shard of glowing purple glass. The ruling Houses saw nothing. The Cups govern, the Magicians watch from crystal towers, the Swords keep their clans, and all of them looked away.",
    `${BRAND_NAME} did not. Deep in its bone halls, the Skull Sovereign Ossiran reads the Major Arcana, the old laws of the world, and the cards are moving exactly as written. That should frighten everyone, because it means someone else read them first.`,
  ],
  closing: "The dark remembers. Every card is a door.",
  setting: `Four Houses under a 300-year Concord: the Senate of Cups, in the canal city of Calice; the Pentacles' Magicians, in the Crystal Spires; the Sword clans; and the Wands of the Ember Marches. The Great Tomb of ${BRAND_NAME} stands apart. The 22 Major Arcana are literal laws of nature.`,
  characters: [
    { name: "Riegel", note: "A lower-city swordsman, chained and sent to Calice." },
    { name: "Anna", note: "Fugitive blade-daughter of a southern estate." },
    { name: "Creez", note: "A badlands gunner carrying his father's holy gun." },
  ],
  antagonists: [
    { name: "Speaker Lucan Merrow", note: "Cups." },
    { name: "Archmagister Halvard Coyne", note: "Pentacles." },
    { name: "Imre Vantress", note: "Swords." },
    { name: "Calda Rook", note: "Wands." },
  ],
  coverNote: "Cover art has not been supplied.",
} as const;

export interface GuardianOffice {
  key: string;
  name: string;
  office: string;
  duty: string;
}

export const GUARDIANS: GuardianOffice[] = [
  {
    key: "scribe",
    name: "Thessaly",
    office: "the Scribe",
    duty: "Blurbs, letters, and personal notes. Every line is written for one reader, then approved by you.",
  },
  {
    key: "strategist",
    name: "Corvinus",
    office: "the Strategist",
    duty: "Finds the readers and the authors who should hear about the book, then opens the campaign in your voice.",
  },
  {
    key: "inbox",
    name: "Nyxa",
    office: "of the Letter-Hall",
    duty: "The inbox and the replies. MailerLite funnels, the newsletter, and the letters that should reach you.",
  },
  {
    key: "courier",
    name: "Fennick",
    office: "the Courier",
    duty: "Reader magnets and BookFunnel. The file goes to the person who asked, and to no one else.",
  },
  {
    key: "analyst",
    name: "Ottoline",
    office: "the Analyst",
    duty: "Advance teams, honest reviews, and the weekly numbers from the launch.",
  },
  {
    key: "herald",
    name: "Bramwell",
    office: "the Herald",
    duty: "The Telegram reader community, and the Amazon and KDP campaign around publication day.",
  },
];

export type RoomStatus = "open" | "by-request";

export interface HouseService {
  key: string;
  name: string;
  status: RoomStatus;
  summary: string;
  detail: string;
}

export const SERVICES: HouseService[] = [
  {
    key: "research",
    name: "Lead research and author outreach",
    status: "open",
    summary: "A list of the right readers and authors, and letters that sound like you.",
    detail:
      "Corvinus finds who should hear about the book and opens the conversation. You approve the voice. The house sends the letters and keeps the replies in order.",
  },
  {
    key: "copy",
    name: "Copywriting and personalization",
    status: "open",
    summary: "Blurbs, pages, and notes written for one person at a time.",
    detail:
      "Thessaly drafts the words beside the cover, the welcome, and the personal line. Nothing goes out until you say it sounds like the book.",
  },
  {
    key: "mailerlite",
    name: "Email funnels and newsletters",
    status: "open",
    summary: "MailerLite welcome paths and a newsletter your readers asked to receive.",
    detail:
      "The house builds the funnel on your MailerLite account: double opt-in, the welcome, and the ongoing letter. You keep the list. No letter sends itself past your approval.",
  },
  {
    key: "bookfunnel",
    name: "Reader magnets and BookFunnel",
    status: "open",
    summary: "The free chapter or novella, handed to the reader who asked.",
    detail:
      "Fennick sets the magnet and the BookFunnel delivery. The file reaches that reader, and the address is confirmed before the list grows.",
  },
  {
    key: "arc",
    name: "ARC teams",
    status: "open",
    summary: "Advance readers, a calm reminder schedule, and reviews that are not bought.",
    detail:
      "Ottoline gathers the team, screens applications, and sends reminders. An honest review is welcome. A promised star is not.",
  },
  {
    key: "kdp",
    name: "Amazon and KDP launch campaigns",
    status: "open",
    summary: "The retail page and the days around publication.",
    detail:
      "Bramwell prepares categories, keywords, and the launch calendar on Amazon and KDP. The retailer account stays yours. The house runs the week.",
  },
  {
    key: "telegram",
    name: "Telegram reader community",
    status: "open",
    summary: "A hall for readers who choose to walk in.",
    detail:
      "Bramwell keeps the Telegram room. It has a door and a host. People enter on purpose. Nothing in the room is traded for a review.",
  },
  {
    key: "inbox",
    name: "Inbox management and replies",
    status: "open",
    summary: "The letters that need you, and the ones the house can answer.",
    detail:
      "Nyxa sorts the mail, drafts replies in your voice, and brings you only what needs a decision.",
  },
  {
    key: "deliverability",
    name: "Deliverability",
    status: "open",
    summary: "So the letter lands in the inbox, not the ditch beside it.",
    detail:
      "Authentication, list hygiene, and a sending pace a reader can bear. The house watches the path. You keep the domain.",
  },
  {
    key: "analytics",
    name: "Analytics and weekly reports",
    status: "open",
    summary: "A short report of what moved, and what should move next.",
    detail:
      "Ottoline writes the numbers in plain language: letters, delivery, the retail page, and the hall. Sovereign seats receive that report every week.",
  },
];

export interface TierOffer {
  id: string;
  slug: string;
  name: string;
  priceUsd: number;
  /** Listed rupee price for Cashfree. Not a live exchange rate. */
  priceInr: number;
  cadence: string;
  summary: string;
  includes: string[];
  popular?: boolean;
}

export const TIERS: TierOffer[] = [
  {
    id: "initiate",
    slug: "seat-initiate",
    name: "Initiate",
    priceUsd: 1500,
    priceInr: 124500,
    cadence: "one book",
    summary: "A single-book launch, with the magnet, the welcome, and a site of your own.",
    includes: [
      "One-book launch",
      "Reader-magnet funnel",
      "Welcome email sequence",
      "BookFunnel setup",
      "ARC team setup",
      "A free author website",
    ],
  },
  {
    id: "ascendant",
    slug: "seat-ascendant",
    name: "Ascendant",
    priceUsd: 3500,
    priceInr: 290500,
    cadence: "ninety days",
    summary: "The full launch season: letters, the hall, the retail week, and a monthly report.",
    includes: [
      "Everything in Initiate",
      "A 90-day launch and newsletter campaign",
      "Telegram reader community",
      "Amazon and KDP launch campaign",
      "Monthly analytics",
      "A free author website",
    ],
    popular: true,
  },
  {
    id: "sovereign",
    slug: "seat-sovereign",
    name: "Sovereign",
    priceUsd: 7500,
    priceInr: 622500,
    cadence: "a series",
    summary: "The series desk: a strategist of your own, weekly reports, and assets made for the work.",
    includes: [
      "Everything in Ascendant",
      "Series or multi-book strategy",
      "A dedicated strategist",
      "Priority support",
      "Weekly reports",
      "Custom promo assets",
      "A free author website",
    ],
  },
];

export interface ModuleOffer {
  id: string;
  slug: string;
  name: string;
  fromUsd: number;
  fromInr: number;
  summary: string;
}

export const MODULES: ModuleOffer[] = [
  { id: "research", slug: "module-research", name: "Lead research and outreach", fromUsd: 700, fromInr: 58100, summary: "The list and the first letters, written for the book you name." },
  { id: "copy", slug: "module-copy", name: "Copy and personalization", fromUsd: 450, fromInr: 37350, summary: "Blurbs and personal lines. You approve the voice." },
  { id: "welcome", slug: "module-welcome", name: "Welcome sequence", fromUsd: 400, fromInr: 33200, summary: "The letters that follow a reader magnet." },
  { id: "newsletter", slug: "module-newsletter", name: "Newsletter campaign", fromUsd: 300, fromInr: 24900, summary: "A month of letters on your MailerLite account." },
  { id: "magnet", slug: "module-magnet", name: "Reader magnet and BookFunnel", fromUsd: 500, fromInr: 41500, summary: "The free file and the handoff to the reader who asked." },
  { id: "arc", slug: "module-arc", name: "ARC team", fromUsd: 600, fromInr: 49800, summary: "Applications, reminders, and no payment for a review." },
  { id: "kdp", slug: "module-kdp", name: "Amazon and KDP launch", fromUsd: 800, fromInr: 66400, summary: "The retail page and the publication week." },
  { id: "hall", slug: "module-hall", name: "Telegram community", fromUsd: 500, fromInr: 41500, summary: "A reader hall with a door." },
  { id: "inbox", slug: "module-inbox", name: "Inbox and replies", fromUsd: 450, fromInr: 37350, summary: "Sorting, drafts, and the notes that need you." },
  { id: "deliverability", slug: "module-deliverability", name: "Deliverability", fromUsd: 350, fromInr: 29050, summary: "Authentication, hygiene, and a pace readers can bear." },
  { id: "report", slug: "module-report", name: "Weekly analytics", fromUsd: 250, fromInr: 20750, summary: "A plain report of what moved." },
  { id: "site", slug: "module-site", name: "Author website", fromUsd: 900, fromInr: 74700, summary: "A site for one author. Included free with every seat." },
  { id: "assets", slug: "module-assets", name: "Promo assets", fromUsd: 600, fromInr: 49800, summary: "Graphics and a short trailer cut from files you supply." },
];

export function offerBySlug(slug: string): { slug: string; title: string; priceInr: number; priceUsdCents: number } | undefined {
  const tier = TIERS.find((item) => item.slug === slug);
  if (tier) return { slug, title: `${tier.name} seat`, priceInr: tier.priceInr, priceUsdCents: tier.priceUsd * 100 };
  const moduleOffer = MODULES.find((item) => item.slug === slug);
  if (moduleOffer) return { slug, title: moduleOffer.name, priceInr: moduleOffer.fromInr, priceUsdCents: moduleOffer.fromUsd * 100 };
  return undefined;
}

export interface ComingSoonSlot {
  name: string;
  detail: string;
}

export const COMING_SOON: ComingSoonSlot[] = [
  { name: "The Author Site", detail: "A quiet site for one author and the books under that name." },
  { name: "The Delivery Desk", detail: "BookFunnel handoff for the free book and advance files." },
  { name: "The Retail Desk", detail: "Kindle and KDP metadata, set and ready to file." },
  { name: "The War Table", detail: "A launch calendar from the first letter to publication day." },
  { name: "The Quiet List", detail: "Ongoing letters to readers who have confirmed they wish to hear." },
  { name: "The Second Court", detail: "A further series slot, for the book that follows the first." },
];

export interface CatalogBook {
  slug: string;
  title: string;
  author: string;
  genre: string;
  note: string;
  href: string;
  wash: "crimson" | "gold" | "violet" | "pine";
}

export const CATALOG: CatalogBook[] = [
  { slug: "netherfiend", title: BRAND_NAME, author: "Izno", genre: "Grimdark dark fantasy", note: "Free book. Coming soon. Chapters 1 to 4 are drafted.", href: BOOK_HREF, wash: "crimson" },
  { slug: "salt-vow", title: "The Salt Vow", author: "Author to be named", genre: "Romance", note: "Blurb and cover to come.", href: "/books/salt-vow", wash: "crimson" },
  { slug: "glass-alibi", title: "Glass Alibi", author: "Author to be named", genre: "Thriller", note: "Blurb and cover to come.", href: "/books/glass-alibi", wash: "violet" },
  { slug: "quiet-houses", title: "A Map of Quiet Houses", author: "Author to be named", genre: "Mystery", note: "Blurb and cover to come.", href: "/books/quiet-houses", wash: "pine" },
  { slug: "last-meridian", title: "The Last Meridian", author: "Author to be named", genre: "Science fiction", note: "Blurb and cover to come.", href: "/books/last-meridian", wash: "violet" },
  { slug: "red-winter", title: "Hymns for a Red Winter", author: "Author to be named", genre: "Horror", note: "Blurb and cover to come.", href: "/books/red-winter", wash: "crimson" },
  { slug: "copper-ledger", title: "The Copper Ledger", author: "Author to be named", genre: "Historical", note: "Blurb and cover to come.", href: "/books/copper-ledger", wash: "gold" },
  { slug: "ordinary-saints", title: "Ordinary Saints", author: "Author to be named", genre: "Literary", note: "Blurb and cover to come.", href: "/books/ordinary-saints", wash: "gold" },
  { slug: "river-kept", title: "What the River Kept", author: "Author to be named", genre: "Memoir", note: "Blurb and cover to come.", href: "/books/river-kept", wash: "pine" },
  { slug: "banner-bone", title: "Banner and Bone", author: "Author to be named", genre: "War", note: "Blurb and cover to come.", href: "/books/banner-bone", wash: "gold" },
  { slug: "pale-court", title: "Dice of the Pale Court", author: "Author to be named", genre: "RPG", note: "Blurb and cover to come.", href: "/books/pale-court", wash: "violet" },
  { slug: "second-crown", title: "Second Crown", author: "Author to be named", genre: "Romance", note: "Blurb and cover to come.", href: "/books/second-crown", wash: "crimson" },
];

export const NAV = [
  { href: "/", label: "House" },
  { href: "/services", label: "Services" },
  { href: "/tiers", label: "Tiers" },
  { href: "/modules", label: "Modules" },
  { href: "/catalog", label: "Catalog" },
  { href: `${BOOK_HREF}/how-it-works`, label: "How it works" },
  { href: BOOK_HREF, label: BRAND_NAME },
] as const;

export const PIPELINE_LINE = "Your marketing runs itself while you write.";

export const TIMELINE = [
  { name: "The call", detail: "You tell the house about the book. A strategist names the seat, or the modules, that fit." },
  { name: "The list", detail: "Corvinus researches readers and authors. Thessaly drafts the letters. You approve the voice." },
  { name: "The magnet", detail: "Fennick sets the reader magnet and BookFunnel. Nyxa opens the welcome on your MailerLite account." },
  { name: "The team", detail: "Ottoline seats the ARC team. Reviews stay honest. No one is paid for a star." },
  { name: "Publication week", detail: "Bramwell runs the Amazon and KDP campaign and opens the Telegram hall for readers who want in." },
  { name: "The report", detail: "The inbox is tended, deliverability is watched, and the numbers come back to you on a schedule." },
] as const;

export const FAQS = [
  {
    q: "Does the marketing really run while I write?",
    a: "Yes. The guardians keep the letters, the delivery, the hall, and the retail week. You approve the voice and the offers. You do not have to live in the inbox.",
  },
  {
    q: "Who owns the reader list?",
    a: "You do. MailerLite stays on your account. The house does not rent the list and does not keep it if you leave.",
  },
  {
    q: "Is a website included?",
    a: "Every seat includes a free author website. You can also order a site on its own, from $900.",
  },
  {
    q: "Will you buy reviews?",
    a: "No. ARC readers may review honestly. A promised star is refused.",
  },
  {
    q: "How do I pay?",
    a: "Authors in the United States pay in dollars through PayPal. Authors paying from India pay the listed rupee price through Cashfree. Checkout stays dark until those desks are switched on.",
  },
  {
    q: "What if I only need one piece?",
    a: "Take a module. Each one is priced from a starting figure between $250 and $900. A strategy call can widen the scope before you pay.",
  },
] as const;

export const PRICE_NOTICE =
  "Seats are priced in US dollars. India pays the listed rupee amount. Checkout opens when PayPal and Cashfree are connected. A strategy call can change the scope before you pay.";
