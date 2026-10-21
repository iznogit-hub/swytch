export interface WelcomeEmail {
  day: number;
  delayFromPrevious: string;
  subject: string;
  preheader: string;
  body: string;
  cta: { text: string; url: string | null };
}

/**
 * Four-email welcome. Delivers the chapter, tells a short author note from the
 * author's own logline, asks a question, then a soft "be first to know".
 * No review request and no invented praise.
 */
export function buildWelcomeSequence(input: {
  penName: string;
  title: string;
  logline: string;
  chapterUrl: string;
  telegramUrl: string | null;
}): WelcomeEmail[] {
  const chapter = input.chapterUrl;
  const telegramLine = input.telegramUrl
    ? `\n\nPrefer Telegram? ${input.telegramUrl}`
    : "";
  return [
    {
      day: 0,
      delayFromPrevious: "0",
      subject: `Your chapter of ${input.title} is ready`,
      preheader: "Watermarked. Yours alone.",
      body: `Your copy of the opening of ${input.title} is ready. It is watermarked to you.\n\nOpen it here: ${chapter}\n\nOver the next week I'll send a short note about the book, a question, and what comes next. You can unsubscribe anytime.\n\n${input.penName}`,
      cta: { text: "Open your chapter", url: chapter },
    },
    {
      day: 2,
      delayFromPrevious: "2 days",
      subject: `Why ${input.title} exists`,
      preheader: input.logline.slice(0, 90),
      body: `${input.logline}\n\nThat is the spine of ${input.title}. If you haven't opened the chapter yet, it is still here: ${chapter}\n\n${input.penName}`,
      cta: { text: "Open your chapter", url: chapter },
    },
    {
      day: 4,
      delayFromPrevious: "2 days",
      subject: `A question about ${input.title}`,
      preheader: "Hit reply. I read every one.",
      body: `One question. What stayed with you from the opening of ${input.title}?\n\nJust hit reply.${telegramLine}\n\n${input.penName}`,
      cta: { text: "Reply to this email", url: null },
    },
    {
      day: 7,
      delayFromPrevious: "3 days",
      subject: `Be first to know about ${input.title}`,
      preheader: "No review asked. Unsubscribe anytime.",
      body: `You're already on the list for ${input.title}, so you'll hear when there is something new to read.\n\nAuthors: any of the three packages, Initiate, Ascendant, and Sovereign, includes an author website hosted on loyalties.space and a custom domain purchased for that site. It is not a free host subdomain.\n\nIf it's not for you, unsubscribe anytime.\n\n${input.penName}`,
      cta: { text: "Be first to know", url: input.telegramUrl },
    },
  ];
}

export const WELCOME_AUTOMATION_NOTE =
  "MailerLite Connect can create an empty disabled automation. Triggers, delays, and email steps are built in the MailerLite editor after an approval record exists. This app stores the blueprint and does not send it on its own.";
