/** Original hall guardians. Not copied from any series. */
export interface Guardian {
  name: string;
  craft: string;
  line: string;
  seal: string;
  /** Plain sentence for the tome. */
  plain: string;
  soon: boolean;
}

export const GUARDIANS: Guardian[] = [
  {
    name: "Marrow",
    craft: "Copy",
    seal: "I",
    line: "Writes the blurb, the welcome, and the caption. Nothing ships until the author claims the words.",
    plain: "Marrow polishes the words on the back of your book.",
    soon: false,
  },
  {
    name: "Index",
    craft: "Research",
    seal: "II",
    line: "Maps the shelf, the comparable titles, and the single page a reader should find.",
    plain: "Index keeps the one page a reader can find for your book.",
    soon: false,
  },
  {
    name: "Regent",
    craft: "Strategy",
    seal: "III",
    line: "Chooses the tier, the sequence, and what waits until the next moon.",
    plain: "Regent helps you choose a plan and what to do first.",
    soon: false,
  },
  {
    name: "Grog",
    craft: "MailerLite",
    seal: "IV",
    line: "Builds the list on the author's own account. Double opt-in. The author's plan is never paid in credits.",
    plain: "Grog sets up email on the MailerLite account you already own.",
    soon: false,
  },
  {
    name: "Oath",
    craft: "Reviews",
    seal: "V",
    line: "Keeps advance reading honest. No gifts, no star quotas, reminders only.",
    plain: "Oath will run the advance-reader team. No gifts and no star quotas.",
    soon: true,
  },
  {
    name: "Lumen",
    craft: "Chapter gate",
    seal: "VI",
    line: "Holds the sample until the reader confirms. Watermark and expiry belong to the hall, not a scrape.",
    plain: "Lumen will keep the free chapter behind a confirmation.",
    soon: true,
  },
  {
    name: "Kite",
    craft: "Telegram",
    seal: "VII",
    line: "Opens the reader room. Opt-in only. Broadcasts wait for a recorded approval.",
    plain: "Kite will open a Telegram room for readers who ask to join.",
    soon: true,
  },
  {
    name: "Moth",
    craft: "Inbox",
    seal: "VIII",
    line: "Catches replies, unsubscribes, and the quiet readers who should be released.",
    plain: "Moth will watch the inbox for replies and people who want to leave.",
    soon: true,
  },
];
