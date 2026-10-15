import { absoluteUrl } from "./site";

export interface TelegramReply {
  method: "sendMessage";
  chatId: number | string;
  text: string;
  buttons?: { text: string; url: string }[][];
}

export function telegramDeepLink(start: string, bot = process.env.NZ_TELEGRAM_BOT_USERNAME): string | null {
  if (!bot) return null;
  return `https://t.me/${bot}?start=${encodeURIComponent(start)}`;
}

export function parseCommand(text: string): { command: string; arg: string } {
  const trimmed = text.trim();
  const match = trimmed.match(/^\/([a-zA-Z0-9_]+)(?:@\w+)?(?:\s+([\s\S]+))?$/);
  if (!match) return { command: "", arg: trimmed };
  return { command: match[1].toLowerCase(), arg: (match[2] ?? "").trim() };
}

export function handleTelegramText(input: {
  chatId: number | string;
  text: string;
  startParam?: string;
  penName?: string;
  bookTitle?: string;
  bookSlug?: string;
}): TelegramReply {
  const parsed = parseCommand(input.text);
  const command = parsed.command || (input.startParam ? "start" : "");
  const arg = parsed.arg || input.startParam || "";
  const slug = input.bookSlug || arg.split("_")[0] || "";
  const title = input.bookTitle || "this book";
  const pen = input.penName || "the author";
  const landing = slug ? absoluteUrl(`/nazarick/read/${slug}`) : absoluteUrl("/nazarick");
  const arc = slug ? absoluteUrl(`/nazarick/arc/${slug}`) : absoluteUrl("/nazarick");

  if (command === "start" || command === "chapter") {
    return {
      method: "sendMessage",
      chatId: input.chatId,
      text: `The chapter of ${title} is not sent as a file in chat. Claim a watermarked copy on the web, after you confirm your email.\n\n${pen}`,
      buttons: [[{ text: "Open the chapter page", url: landing }]],
    };
  }

  if (command === "join" || command === "subscribe") {
    return {
      method: "sendMessage",
      chatId: input.chatId,
      text: `Send me your email, and I'll point you at a confirmation link for ${title}. You can unsubscribe anytime.\n\nJust type your email. Nothing is delivered before you confirm.`,
    };
  }

  if (command === "arc") {
    return {
      method: "sendMessage",
      chatId: input.chatId,
      text: `ARC reads are voluntary and honest. Nothing is offered in exchange for a review.\n\nApply here: ${arc}`,
      buttons: [[{ text: "ARC application", url: arc }]],
    };
  }

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.text.trim())) {
    return {
      method: "sendMessage",
      chatId: input.chatId,
      text: `I can't confirm ${input.text.trim()} inside Telegram. Open the chapter page and use the form so the double opt-in is recorded: ${landing}`,
      buttons: [[{ text: "Confirm on the web", url: landing }]],
    };
  }

  return {
    method: "sendMessage",
    chatId: input.chatId,
    text: "Commands: /chapter, /join, /subscribe, /arc. Files are not sent in chat.",
  };
}
