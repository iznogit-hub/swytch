/**
 * Public copy for loyalties.space.
 * Rename mascots, guardians, prices, and blurbs here.
 * Prices are placeholders and are not an offer of sale.
 */

export const HOUSE_NAME = "loyalties.space";
export const HOUSE_EMAIL = "hello@loyalties.space";
export const POSTAL_ADDRESS =
  "Amber Kumar, Defence Road, Tilpata Karanwas, Greater Noida, Uttar Pradesh 201306, India";
export const NETHERFIEND_EPUB = "/books/netherfiend.epub";
export const NETHERFIEND_PDF = "/books/netherfiend.pdf";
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
  status: "The free EPUB and PDF are on this page. No address is required.",
  logline:
    "Three broken survivors carry the same cursed purple glass into a city where the ruling Houses have gone blind, and an ancient tomb that reads the Arcana as law decides whether to save them or use them.",
  tagline: "Every card is a door.",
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
  /** Listed rupee price for Razorpay. Not a live exchange rate. About ₹83 to the dollar. */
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
    priceUsd: 199,
    priceInr: 16517,
    cadence: "founding seat",
    summary: "A single-book launch, with the magnet, the welcome, a site hosted here, and a domain we purchase.",
    includes: [
      "One-book launch",
      "Reader-magnet funnel",
      "Welcome email sequence",
      "BookFunnel-style delivery",
      "ARC team setup",
      "Author website hosted on loyalties.space",
      "A custom domain purchased for that site",
    ],
  },
  {
    id: "ascendant",
    slug: "seat-ascendant",
    name: "Ascendant",
    priceUsd: 999,
    priceInr: 82917,
    cadence: "founding seat",
    summary: "The full launch season: letters, the hall, the retail week, a monthly report, and the site with its domain.",
    includes: [
      "Everything in Initiate",
      "A 90-day launch and newsletter campaign",
      "Telegram reader community",
      "Amazon and KDP launch campaign",
      "Monthly analytics",
      "Author website hosted on loyalties.space",
      "A custom domain purchased for that site",
    ],
    popular: true,
  },
  {
    id: "sovereign",
    slug: "seat-sovereign",
    name: "Sovereign",
    priceUsd: 1999,
    priceInr: 165917,
    cadence: "founding seat",
    summary: "The series desk: a strategist of your own, weekly reports, assets made for the work, and the site with its domain.",
    includes: [
      "Everything in Ascendant",
      "Series or multi-book strategy",
      "A dedicated strategist",
      "Priority support",
      "Weekly reports",
      "Custom promo assets",
      "Author website hosted on loyalties.space",
      "A custom domain purchased for that site",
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
  { id: "report", slug: "module-report", name: "Weekly analytics", fromUsd: 49, fromInr: 4067, summary: "A plain report of what moved." },
  { id: "newsletter", slug: "module-newsletter", name: "Newsletter campaign", fromUsd: 79, fromInr: 6557, summary: "A month of letters on your MailerLite account." },
  { id: "deliverability", slug: "module-deliverability", name: "Deliverability", fromUsd: 99, fromInr: 8217, summary: "Authentication, hygiene, and a pace readers can bear." },
  { id: "welcome", slug: "module-welcome", name: "Welcome sequence", fromUsd: 129, fromInr: 10707, summary: "The letters that follow a reader magnet." },
  { id: "copy", slug: "module-copy", name: "Copy and personalization", fromUsd: 149, fromInr: 12367, summary: "Blurbs and personal lines. You approve the voice." },
  { id: "inbox", slug: "module-inbox", name: "Inbox and replies", fromUsd: 169, fromInr: 14027, summary: "Sorting, drafts, and the notes that need you." },
  { id: "magnet", slug: "module-magnet", name: "Reader magnet and BookFunnel", fromUsd: 189, fromInr: 15687, summary: "The free file and the handoff to the reader who asked." },
  { id: "hall", slug: "module-hall", name: "Telegram community", fromUsd: 199, fromInr: 16517, summary: "A reader hall with a door." },
  { id: "research", slug: "module-research", name: "Lead research and outreach", fromUsd: 219, fromInr: 18177, summary: "The list and the first letters, written for the book you name." },
  { id: "arc", slug: "module-arc", name: "ARC team", fromUsd: 239, fromInr: 19837, summary: "Applications, reminders, and no payment for a review." },
  { id: "assets", slug: "module-assets", name: "Promo assets", fromUsd: 259, fromInr: 21497, summary: "Graphics and a short trailer cut from files you supply." },
  { id: "kdp", slug: "module-kdp", name: "Amazon and KDP launch", fromUsd: 279, fromInr: 23157, summary: "The retail page and the publication week." },
  { id: "site", slug: "module-site", name: "Author website and domain", fromUsd: 299, fromInr: 24817, summary: "A site hosted on loyalties.space and a custom domain purchased for it. Included with every founding package." },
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
  { slug: "netherfiend", title: BRAND_NAME, author: "Izno", genre: "Grimdark dark fantasy", note: "Free EPUB and PDF. No address required.", href: BOOK_HREF, wash: "crimson" },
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
  { href: "/library", label: "Library" },
  { href: "/tiers", label: "Tiers" },
  { href: "/modules", label: "Modules" },
  { href: "/catalog", label: "Catalog" },
  { href: "/netherfiend/halloween", label: "Halloween" },
  { href: `${BOOK_HREF}/how-it-works`, label: "How it works" },
  { href: BOOK_HREF, label: BRAND_NAME },
] as const;

export const PIPELINE_LINE = "Your marketing runs itself while you write.";

export const TIMELINE = [
  { name: "Apply", detail: "You tell the house about the book. A strategist names the seat, or the modules, that fit." },
  { name: "Build the list", detail: "Corvinus researches readers and authors. Thessaly drafts the letters. You approve the voice." },
  { name: "Reader magnet", detail: "Fennick sets the reader magnet in the BookFunnel style. Nyxa opens the welcome on your MailerLite account." },
  { name: "ARC team", detail: "Ottoline seats the advance team and the street team. Reviews stay honest. No one is paid for a star." },
  { name: "Launch week", detail: "Bramwell runs the Amazon and KDP campaign and opens the Telegram hall for readers who want in." },
  { name: "Report", detail: "The inbox is tended, deliverability is watched, and the numbers come back to you on a schedule." },
] as const;

export const EXTRAS = [
  { name: "Reader magnets", detail: "BookFunnel-style delivery of the free file to the reader who asked. Included in the pipeline.", status: "Included" },
  { name: "ARC and street teams", detail: "Advance readers and a street team. A review is never bought.", status: "Included" },
  { name: "Merchandise", detail: "Physical goods for a later season. Not for sale on this desk.", status: "Future add-on" },
] as const;

export const WEBSITE_INCLUDED =
  "Every package includes an author website hosted on loyalties.space, and a custom domain purchased for that site. The domain is registered as part of the package. It is not a free host subdomain.";

export const FOUNDING_NOTE =
  "The founding cohort is limited to 10 authors. This page does not guess how many seats remain. The live count is on the Halloween vigil, and only when the ledger can be read.";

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
    a: "Every package includes an author website hosted on loyalties.space, and a custom domain purchased for that site. It is not a free host subdomain. A site on its own starts at $299.",
  },
  {
    q: "Will you buy reviews?",
    a: "No. ARC readers may review honestly. A promised star is refused.",
  },
  {
    q: "How do I pay?",
    a: "Razorpay takes US dollars or Indian rupees. Checkout stays dark until that desk is switched on. Nothing is charged before then.",
  },
  {
    q: "What if I only need one piece?",
    a: "Take a module. Each one starts between $49 and $299. A strategy call can widen the scope before you pay.",
  },
] as const;

export const PRICE_NOTICE =
  "Founding seats are Initiate $199, Ascendant $999, and Sovereign $1,999. India pays the listed rupee amount. Razorpay opens checkout when it is connected. The founding cohort is limited to 10 authors.";
