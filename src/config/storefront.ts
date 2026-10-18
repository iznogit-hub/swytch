/**
 * Public copy for loyalties.space.
 * Rename mascots, guardians, prices, and blurbs here.
 * Prices are placeholders and are not an offer of sale.
 */

export const HOUSE_NAME = "loyalties.space";
export const PRESENTED_BY = "Swytch";

/** Placeholder. Replace with the sovereign's public name. */
export const MASCOT_SOVEREIGN_NAME = "Vesryn";

/** Placeholder. Replace with the servant's public name. */
export const MASCOT_SERVANT_NAME = "Ilyra";

/** Placeholder. Confirm the public address before a campaign uses it. */
export const SHINING_TAROT_NAME = "Shining Tarot";
export const SHINING_TAROT_URL = "https://shiningtarot.com";

export const FLAGSHIP = {
  title: "Nazarick",
  author: "Izno",
  genres: ["Fantasy", "RPG", "Thriller / suspense"],
  summary:
    "A tarot-world of courts and campaigns. Suits are strategy, alliances are political, and the suspense is who plays the next card.",
  pitch: [
    "Nazarick is a war told through a deck. Thrones bargain in suits. Armies move when a card is played, and the quieter fight is who is allowed to draw.",
    "It is fantasy with the manners of a court, the tactics of a long campaign, and the pressure of a thriller: one seat, many claimants, and a city that keeps its own counsel.",
    "The book is free. The house asks only for a name and a post where a letter may go, and it does not write until you confirm.",
  ],
  blurbNote: "Izno's blurb has not been set. The summary above stands in until that text arrives.",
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
    name: "Scribe",
    office: "Words",
    duty: "Blurbs, series copy, and the letters a launch is allowed to send.",
  },
  {
    key: "strategist",
    name: "Strategist",
    office: "Campaigns",
    duty: "The order of a launch, from the first quiet letter to release week.",
  },
  {
    key: "inbox",
    name: "Inbox Warden",
    office: "MailerLite",
    duty: "Funnels, double opt-in, and the list the author owns.",
  },
  {
    key: "courier",
    name: "Courier",
    office: "BookFunnel",
    duty: "The handoff of a free book or an advance file to the reader who asked.",
  },
  {
    key: "analyst",
    name: "Analyst",
    office: "ARC teams",
    duty: "Applications and reminders. Reviews stay honest, and unbought.",
  },
  {
    key: "herald",
    name: "Telegram Herald",
    office: "Community",
    duty: "The reader hall on Telegram. The door opens only for those who enter.",
  },
];

export type RoomStatus = "coming-soon" | "by-request";

export interface HouseService {
  key: string;
  name: string;
  status: RoomStatus;
  summary: string;
  detail: string;
}

export const SERVICES: HouseService[] = [
  {
    key: "mailerlite",
    name: "MailerLite funnels",
    status: "coming-soon",
    summary: "Welcome letters, a monthly note, and a list that confirms before it grows.",
    detail:
      "The house prepares groups, tags, and a double opt-in on the author's own MailerLite account. The author keeps the list. No letter goes out unapproved.",
  },
  {
    key: "bookfunnel",
    name: "BookFunnel",
    status: "coming-soon",
    summary: "A clean handoff of the free book, the sample, or the advance file.",
    detail:
      "Readers who ask receive the file they were promised, and no one else. Delivery stays with BookFunnel when that desk opens.",
  },
  {
    key: "kdp",
    name: "Kindle and Amazon KDP",
    status: "coming-soon",
    summary: "The retail page: categories, keywords, and the words beside the cover.",
    detail:
      "The house prepares the listing an author can stand behind on Kindle and KDP. The retailer account remains the author's.",
  },
  {
    key: "telegram",
    name: "Telegram community",
    status: "coming-soon",
    summary: "A reader hall with a door, a host, and a way to leave.",
    detail:
      "The Telegram room is for readers who choose to enter. Broadcasts wait for approval. Nothing in the room is tied to a review.",
  },
  {
    key: "arc",
    name: "ARC teams",
    status: "coming-soon",
    summary: "Advance readers, a short list of reminders, and reviews that are not bought.",
    detail:
      "Applications are read. Reminders go out on a calm schedule. An honest review is welcome. A promised star is not.",
  },
  {
    key: "launch",
    name: "Launch campaigns",
    status: "coming-soon",
    summary: "The week itself: letters, the retail page, the circle, and the day of publication.",
    detail:
      "A launch is a calendar, not a shout. The house sets the order of letters, pages, and the reader hall so the book arrives once, and clearly.",
  },
];

export interface TierOffer {
  id: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  includes: string[];
}

export const TIERS: TierOffer[] = [
  {
    id: "gate",
    name: "Gate",
    price: "0",
    cadence: "no charge",
    summary: "A place on the shelf and word when a room opens.",
    includes: ["One book profile", "A line in the catalog", "News of rooms as they open"],
  },
  {
    id: "house",
    name: "House",
    price: "29",
    cadence: "per month",
    summary: "A working desk for one author with a book in motion.",
    includes: ["MailerLite welcome path", "One public book page", "A reader circle, when that room opens"],
  },
  {
    id: "throne",
    name: "Throne",
    price: "99",
    cadence: "per month",
    summary: "The full pipeline, kept through a launch.",
    includes: ["Funnels, delivery, and the retail desk", "An ARC office for one title", "The launch calendar"],
  },
];

export interface ModuleOffer {
  id: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
}

export const MODULES: ModuleOffer[] = [
  { id: "blurb", name: "Blurb", price: "39", cadence: "one sitting", summary: "Three ways to say the book, and one revision. You approve the final line." },
  { id: "page", name: "Book page", price: "29", cadence: "one page", summary: "A single public page for one book. Not a drift of hundreds." },
  { id: "welcome", name: "Welcome sequence", price: "99", cadence: "four letters", summary: "Deliver, tell the story, ask a question, and leave a quiet next step." },
  { id: "list", name: "MailerLite preparation", price: "79", cadence: "one account", summary: "Groups, tags, and double opt-in on the account you already own." },
  { id: "letter", name: "Monthly letter", price: "39", cadence: "each month", summary: "A draft and a date. Nothing sends until you say so." },
  { id: "arc", name: "ARC campaign", price: "99", cadence: "one book", summary: "Applications, a screening queue, and reminders. No incentive for a review." },
  { id: "hall", name: "Telegram hall", price: "79", cadence: "opening", summary: "A reader room with a door. People enter by choice." },
  { id: "captions", name: "Caption pack", price: "29", cadence: "one pack", summary: "Thirty captions for the author's own accounts, with disclosure where it is due." },
  { id: "trailer", name: "Book trailer", price: "99", cadence: "one cut", summary: "A short film from assets you supply. Music and images must be licensed." },
  { id: "press", name: "Press note", price: "99", cadence: "writing only", summary: "The announcement, written. Distribution, if any, is at cost and labelled." },
];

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
  href: string | null;
  wash: "crimson" | "gold" | "violet" | "pine";
}

export const CATALOG: CatalogBook[] = [
  { slug: "nazarick", title: "Nazarick", author: "Izno", genre: "Fantasy", note: "Free book. A tarot-world war of courts and campaigns.", href: "/nazarick", wash: "crimson" },
  { slug: "salt-vow", title: "The Salt Vow", author: "Author to be named", genre: "Romance", note: "Blurb and cover to come.", href: null, wash: "crimson" },
  { slug: "glass-alibi", title: "Glass Alibi", author: "Author to be named", genre: "Thriller", note: "Blurb and cover to come.", href: null, wash: "violet" },
  { slug: "quiet-houses", title: "A Map of Quiet Houses", author: "Author to be named", genre: "Mystery", note: "Blurb and cover to come.", href: null, wash: "pine" },
  { slug: "last-meridian", title: "The Last Meridian", author: "Author to be named", genre: "Science fiction", note: "Blurb and cover to come.", href: null, wash: "violet" },
  { slug: "red-winter", title: "Hymns for a Red Winter", author: "Author to be named", genre: "Horror", note: "Blurb and cover to come.", href: null, wash: "crimson" },
  { slug: "copper-ledger", title: "The Copper Ledger", author: "Author to be named", genre: "Historical", note: "Blurb and cover to come.", href: null, wash: "gold" },
  { slug: "ordinary-saints", title: "Ordinary Saints", author: "Author to be named", genre: "Literary", note: "Blurb and cover to come.", href: null, wash: "gold" },
  { slug: "river-kept", title: "What the River Kept", author: "Author to be named", genre: "Memoir", note: "Blurb and cover to come.", href: null, wash: "pine" },
  { slug: "banner-bone", title: "Banner and Bone", author: "Author to be named", genre: "War", note: "Blurb and cover to come.", href: null, wash: "gold" },
  { slug: "pale-court", title: "Dice of the Pale Court", author: "Author to be named", genre: "RPG", note: "Blurb and cover to come.", href: null, wash: "violet" },
  { slug: "second-crown", title: "Second Crown", author: "Author to be named", genre: "Romance", note: "Blurb and cover to come.", href: null, wash: "crimson" },
];

export const NAV = [
  { href: "/", label: "House" },
  { href: "/services", label: "Services" },
  { href: "/tiers", label: "Tiers" },
  { href: "/modules", label: "Modules" },
  { href: "/catalog", label: "Catalog" },
  { href: "/nazarick", label: "Nazarick" },
] as const;

export const PRICE_NOTICE =
  "These figures are placeholders. Billing is not connected, and nothing on this page is an offer of sale until the house publishes a final price.";
