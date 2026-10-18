import { absoluteUrl, NAZARICK_ORIGIN } from "./site";

export interface TelegramButton {
  text: string;
  url?: string;
  callbackData?: string;
}

export interface TelegramReply {
  method: "sendMessage";
  chatId: number | string;
  text: string;
  buttons?: TelegramButton[][];
}

export type SubscriberRole = "author" | "reader";

export interface SubscriberChange {
  chatId: string;
  username?: string | null;
  role?: SubscriberRole;
  startParam?: string | null;
  leadRef?: string | null;
  payload?: Record<string, unknown>;
  optIn?: boolean;
  stop?: boolean;
  blocked?: boolean;
  unblocked?: boolean;
}

export interface CallbackAck {
  callbackQueryId: string;
}

export interface TelegramPlan {
  changes: SubscriberChange[];
  replies: TelegramReply[];
  acks: CallbackAck[];
}

export interface TelegramApiResult {
  ok: boolean;
  status?: number;
  retryAfter?: number;
  description?: string;
  skipped?: string;
}

interface TgUser {
  id?: number;
  username?: string;
  first_name?: string;
}

interface TgChat {
  id?: number;
  type?: string;
}

export interface TelegramUpdate {
  message?: {
    chat?: TgChat;
    from?: TgUser;
    text?: string;
  };
  callback_query?: {
    id?: string;
    from?: TgUser;
    data?: string;
    message?: { chat?: TgChat };
  };
  my_chat_member?: {
    chat?: TgChat;
    from?: TgUser;
    new_chat_member?: { status?: string };
  };
}

export const STOP_FOOTER = "/stop to unsubscribe";
export const BROADCAST_PER_SECOND = 25;
export const BROADCAST_BATCH = 50;
const SITE_STARTS = new Set(["visit", "site", "hello"]);

export const KAZUA_COMMANDS = [
  { command: "start", description: "Open Kazua" },
  { command: "chapter", description: "Claim a chapter on the web" },
  { command: "join", description: "How to confirm your email" },
  { command: "subscribe", description: "How to confirm your email" },
  { command: "arc", description: "Advance reader application" },
  { command: "help", description: "What Kazua can do" },
  { command: "stop", description: "Stop messages from Kazua" },
] as const;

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

/** Telegram start payloads allow 64 characters of A-Z, a-z, 0-9, _ and -. */
export function sanitizeLeadRef(value: string): string {
  return value.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 57);
}

export function classifyStart(start: string): { role: SubscriberRole; leadRef: string | null; bookSlug: string } {
  const trimmed = start.trim();
  if (trimmed.startsWith("author_")) {
    const leadRef = sanitizeLeadRef(trimmed.slice("author_".length));
    return { role: "author", leadRef: leadRef || null, bookSlug: "" };
  }
  const bookSlug = trimmed.split("_")[0] || "";
  return { role: "reader", leadRef: null, bookSlug };
}

export function isSiteStart(start: string): boolean {
  return SITE_STARTS.has(start.trim());
}

export function readerBookSlug(start: string): string | null {
  if (!start.trim() || isSiteStart(start)) return null;
  const classified = classifyStart(start);
  if (classified.role !== "reader") return null;
  return classified.bookSlug || null;
}

export function authorApplyUrl(input: { offer: "blurb" | "seo"; ref?: string | null }): string {
  const params = new URLSearchParams({ src: "tg", offer: input.offer });
  if (input.ref) params.set("ref", input.ref);
  return absoluteUrl(`/netherfiend/authors/apply?${params.toString()}`);
}

export function channelJoinUrl(channelId = process.env.NZ_TELEGRAM_CHANNEL_ID): string | null {
  const trimmed = channelId?.trim() ?? "";
  if (!trimmed) return null;
  if (trimmed.startsWith("@")) return `https://t.me/${trimmed.slice(1)}`;
  if (/^-100\d+$/.test(trimmed)) return `https://t.me/c/${trimmed.slice(4)}`;
  if (/^-?\d+$/.test(trimmed)) return null;
  return `https://t.me/${trimmed.replace(/^https:\/\/t\.me\//, "")}`;
}

export function trackedTelegramGoUrl(
  start: string,
  origin = NAZARICK_ORIGIN,
  bot = process.env.NZ_TELEGRAM_BOT_USERNAME,
): string | null {
  const deep = telegramDeepLink(start, bot);
  if (!deep) return null;
  const params = new URLSearchParams({ url: deep });
  return `${origin}/api/nazarick/go/telegram?${params.toString()}`;
}

export function foundingAuthorLandingUrl(leadRef?: string): string {
  const params = new URLSearchParams({
    utm_source: "email",
    utm_medium: "cold",
    utm_campaign: "founding_authors",
  });
  if (leadRef) {
    const safe = sanitizeLeadRef(leadRef);
    if (safe) params.set("ref", safe);
  }
  return absoluteUrl(`/netherfiend/authors/apply?${params.toString()}`);
}

/** Tracked t.me link for the daily cold emails. Clicks hit /api/nazarick/go/telegram first. */
export function authorColdEmailLink(
  leadRef: string,
  origin = NAZARICK_ORIGIN,
  bot = process.env.NZ_TELEGRAM_BOT_USERNAME,
): string | null {
  const safe = sanitizeLeadRef(leadRef);
  if (!safe) return null;
  const deep = telegramDeepLink(`author_${safe}`, bot);
  if (!deep) return null;
  const params = new URLSearchParams({ url: deep, ref: safe });
  return `${origin}/api/nazarick/go/telegram?${params.toString()}`;
}

export function dailyAuthorEmailLinks(
  leadRef: string,
  origin = NAZARICK_ORIGIN,
  bot = process.env.NZ_TELEGRAM_BOT_USERNAME,
): { landing: string; telegram: string | null } {
  return {
    landing: foundingAuthorLandingUrl(leadRef),
    telegram: authorColdEmailLink(leadRef, origin, bot),
  };
}

export function broadcastIntervalMs(perSecond = BROADCAST_PER_SECOND): number {
  return Math.ceil(1000 / perSecond);
}

export function withStopFooter(text: string): string {
  if (text.includes("/stop")) return text;
  return `${text.trim()}\n\n${STOP_FOOTER}`;
}

export function activeSubscriberFilter(cursor?: string) {
  return {
    optedInAt: { not: null },
    stoppedAt: null,
    blockedAt: null,
    ...(cursor ? { chatId: { gt: cursor } } : {}),
  };
}

export function setWebhookBody(secret: string, origin = NAZARICK_ORIGIN) {
  return {
    url: `${origin}/api/nazarick/telegram/webhook`,
    secret_token: secret,
    allowed_updates: ["message", "callback_query", "my_chat_member"] as const,
    drop_pending_updates: false,
  };
}

export function replyMarkup(buttons?: TelegramButton[][]) {
  if (!buttons?.length) return undefined;
  return {
    inline_keyboard: buttons.map((row) =>
      row.map((button) =>
        button.url
          ? { text: button.text, url: button.url }
          : { text: button.text, callback_data: button.callbackData ?? "help" },
      ),
    ),
  };
}

function helpReply(chatId: number | string): TelegramReply {
  return {
    method: "sendMessage",
    chatId,
    text: [
      "Kazua is opt-in. Files are not sent in this chat.",
      "",
      "/chapter — the sample stays on the web, after you confirm",
      "/join or /subscribe — confirmation happens on the web",
      "/arc — advance reading. No gifts for reviews",
      "/stop — stop messages",
      "",
      "Authors who arrived from a cold email can ask for a free blurb polish or a free SEO page. Both wait for an email confirmation.",
    ].join("\n"),
  };
}

function introReply(chatId: number | string): TelegramReply {
  return {
    method: "sendMessage",
    chatId,
    text: [
      "Kazua here. This chat is opt-in.",
      "",
      "Readers: open the chapter link from your book and confirm your email on the web. Files are not sent in chat.",
      "",
      "Authors: the free blurb polish and the free SEO page are confirmed on the web.",
      "",
      "/help lists commands. /stop ends messages.",
    ].join("\n"),
    buttons: [
      [{ text: "Free author offer", url: absoluteUrl("/netherfiend/authors/apply?utm_campaign=founding_authors&src=tg") }],
      [{ text: "Netherfiend", url: absoluteUrl("/netherfiend") }],
    ],
  };
}

function authorWelcome(chatId: number | string, leadRef: string | null): TelegramReply {
  const blurb = authorApplyUrl({ offer: "blurb", ref: leadRef });
  const seo = authorApplyUrl({ offer: "seo", ref: leadRef });
  const channel = channelJoinUrl();
  const buttons: TelegramButton[][] = [
    [{ text: "Free blurb polish", url: blurb }],
    [{ text: "Free SEO page", url: seo }],
  ];
  if (channel) buttons.push([{ text: "Join channel", url: channel }]);
  else buttons.push([{ text: "Join channel", callbackData: "join" }]);
  return {
    method: "sendMessage",
    chatId,
    text: "Kazua here. You asked about a free offer for your book. Nothing is delivered in this chat, and nothing is emailed until you confirm on the web.\n\nPick one.",
    buttons,
  };
}

function stopReply(chatId: number | string): TelegramReply {
  return {
    method: "sendMessage",
    chatId,
    text: "Kazua will stop. Send /start if you want messages again. You can leave any time.",
  };
}

export function handleTelegramText(input: {
  chatId: number | string;
  text: string;
  startParam?: string;
  penName?: string;
  bookTitle?: string;
  bookSlug?: string;
  bookFound?: boolean;
}): TelegramReply {
  const parsed = parseCommand(input.text);
  const command = parsed.command || (input.startParam ? "start" : "");
  const arg = parsed.arg || input.startParam || "";
  const classified = classifyStart(arg);

  if (command === "stop") return stopReply(input.chatId);
  if (command === "help") return helpReply(input.chatId);
  if (command === "start" && classified.role === "author") return authorWelcome(input.chatId, classified.leadRef);

  const slug = input.bookSlug || (classified.role === "reader" ? classified.bookSlug : "") || "";
  const knownBook = input.bookFound ?? Boolean(input.bookTitle || input.bookSlug);
  const title = input.bookTitle || "this book";
  const pen = input.penName || "the author";
  const landing = slug && knownBook ? absoluteUrl(`/netherfiend/read/${slug}`) : absoluteUrl("/netherfiend");
  const arc = slug && knownBook ? absoluteUrl(`/netherfiend/arc/${slug}`) : absoluteUrl("/netherfiend");

  if (command === "start" && !knownBook) {
    if (!arg || isSiteStart(arg)) return introReply(input.chatId);
    return {
      method: "sendMessage",
      chatId: input.chatId,
      text: "Kazua doesn't have a chapter for that code. Readers should use the link on their book page. Authors can ask for a free blurb polish or SEO page on the web.",
      buttons: [[{ text: "Free author offer", url: absoluteUrl("/netherfiend/authors/apply?utm_campaign=founding_authors&src=tg") }]],
    };
  }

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
    text: "Commands: /chapter, /join, /subscribe, /arc, /help, /stop. Files are not sent in chat.",
  };
}

function privateChat(chat?: TgChat): boolean {
  return !chat?.type || chat.type === "private";
}

export function planTelegramUpdate(input: {
  update: TelegramUpdate;
  book?: { title?: string; penName?: string; slug?: string } | null;
}): TelegramPlan {
  const update = input.update;
  if (update.my_chat_member) return planMembership(update.my_chat_member);
  if (update.callback_query) return planCallback(update.callback_query);
  if (update.message?.text && update.message.chat?.id != null) return planMessage(update.message, input.book);
  return { changes: [], replies: [], acks: [] };
}

function planMessage(
  message: NonNullable<TelegramUpdate["message"]>,
  book?: { title?: string; penName?: string; slug?: string } | null,
): TelegramPlan {
  const chatId = message.chat?.id;
  if (chatId == null || !message.text) return { changes: [], replies: [], acks: [] };
  const parsed = parseCommand(message.text);
  const startParam = parsed.command === "start" ? parsed.arg : "";
  const classified = classifyStart(startParam);
  const username = message.from?.username ?? null;
  const isPrivate = privateChat(message.chat);
  const payload = {
    startParam,
    username,
    firstName: message.from?.first_name ?? null,
    chatType: message.chat?.type ?? "private",
  };

  if (parsed.command === "stop") {
    return {
      changes: isPrivate ? [{ chatId: String(chatId), username, stop: true, payload }] : [],
      replies: [stopReply(chatId)],
      acks: [],
    };
  }

  if (parsed.command === "help") {
    return { changes: [], replies: [helpReply(chatId)], acks: [] };
  }

  if (parsed.command === "start" && isPrivate) {
    const author = classified.role === "author";
    const change: SubscriberChange = {
      chatId: String(chatId),
      username,
      role: author ? "author" : "reader",
      startParam: startParam || null,
      leadRef: classified.leadRef,
      payload,
      optIn: true,
    };
    if (author) {
      return { changes: [change], replies: [authorWelcome(chatId, classified.leadRef)], acks: [] };
    }
  }

  const reply = handleTelegramText({
    chatId,
    text: message.text,
    startParam,
    penName: book?.penName,
    bookTitle: book?.title,
    bookSlug: book?.slug,
    bookFound: Boolean(book?.slug),
  });
  const optedIn = parsed.command === "start" && isPrivate;
  return {
    changes: optedIn
      ? [
          {
            chatId: String(chatId),
            username,
            role: "reader",
            startParam: startParam || null,
            leadRef: null,
            payload,
            optIn: true,
          },
        ]
      : [],
    replies: [reply],
    acks: [],
  };
}

function planCallback(query: NonNullable<TelegramUpdate["callback_query"]>): TelegramPlan {
  const chatId = query.message?.chat?.id ?? query.from?.id;
  const acks: CallbackAck[] = query.id ? [{ callbackQueryId: query.id }] : [];
  if (chatId == null) return { changes: [], replies: [], acks };
  const data = query.data ?? "";
  const username = query.from?.username ?? null;
  const isPrivate = privateChat(query.message?.chat);

  if (data === "stop") {
    return {
      changes: isPrivate ? [{ chatId: String(chatId), username, stop: true, payload: { callback: "stop" } }] : [],
      replies: [stopReply(chatId)],
      acks,
    };
  }
  if (data === "help") return { changes: [], replies: [helpReply(chatId)], acks };

  if (data === "offer:blurb" || data === "offer:seo") {
    const offer = data === "offer:seo" ? "seo" : "blurb";
    const url = authorApplyUrl({ offer });
    return {
      changes: [],
      replies: [
        {
          method: "sendMessage",
          chatId,
          text: `Open the form and confirm your email. Nothing is sent until you confirm.\n\n${url}`,
          buttons: [[{ text: offer === "blurb" ? "Free blurb polish" : "Free SEO page", url }]],
        },
      ],
      acks,
    };
  }

  if (data === "join") {
    const channel = channelJoinUrl();
    return {
      changes: [],
      replies: [
        {
          method: "sendMessage",
          chatId,
          text: channel ? `The channel is opt-in. Join here: ${channel}` : "The channel link is not published yet.",
          buttons: channel ? [[{ text: "Join channel", url: channel }]] : undefined,
        },
      ],
      acks,
    };
  }

  return { changes: [], replies: [helpReply(chatId)], acks };
}

function planMembership(member: NonNullable<TelegramUpdate["my_chat_member"]>): TelegramPlan {
  const chat = member.chat;
  if (chat?.id == null || !privateChat(chat)) return { changes: [], replies: [], acks: [] };
  const status = member.new_chat_member?.status;
  const username = member.from?.username ?? null;
  if (status === "kicked" || status === "left") {
    return {
      changes: [{ chatId: String(chat.id), username, blocked: true, payload: { status: status ?? "" } }],
      replies: [],
      acks: [],
    };
  }
  if (status === "member") {
    return {
      changes: [{ chatId: String(chat.id), username, unblocked: true, payload: { status } }],
      replies: [],
      acks: [],
    };
  }
  return { changes: [], replies: [], acks: [] };
}

export async function callTelegram(
  method: string,
  body: Record<string, unknown>,
  token = process.env.NZ_TELEGRAM_BOT_TOKEN,
): Promise<TelegramApiResult> {
  if (!token) return { ok: false, skipped: "NZ_TELEGRAM_BOT_TOKEN is not set" };
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await response.json().catch(() => null)) as {
      ok?: boolean;
      description?: string;
      parameters?: { retry_after?: number };
    } | null;
    const retryAfter = json?.parameters?.retry_after;
    return {
      ok: response.ok && json?.ok !== false,
      status: response.status,
      retryAfter: typeof retryAfter === "number" ? retryAfter : undefined,
      description: typeof json?.description === "string" ? json.description : undefined,
    };
  } catch {
    return { ok: false, description: "Telegram request failed" };
  }
}

/** Operator-only. Called by the setup script and the admin setup route. Never from the webhook. */
export async function registerTelegramWebhook(): Promise<{ webhook: TelegramApiResult; commands: TelegramApiResult }> {
  const secret = process.env.NZ_TELEGRAM_WEBHOOK_SECRET;
  if (!secret) {
    const skipped = { ok: false, skipped: "NZ_TELEGRAM_WEBHOOK_SECRET is not set" };
    return { webhook: skipped, commands: skipped };
  }
  const webhook = await callTelegram("setWebhook", setWebhookBody(secret));
  const commands = await callTelegram("setMyCommands", { commands: KAZUA_COMMANDS });
  return { webhook, commands };
}

export async function sendBroadcastMessages(input: {
  chatIds: string[];
  text: string;
  send: (chatId: string, text: string) => Promise<{ ok: boolean; retryAfter?: number }>;
  sleep?: (ms: number) => Promise<void>;
  perSecond?: number;
}): Promise<{ sent: string[]; failed: { chatId: string }[] }> {
  const sleep = input.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
  const gap = broadcastIntervalMs(input.perSecond ?? BROADCAST_PER_SECOND);
  const body = withStopFooter(input.text);
  const sent: string[] = [];
  const failed: { chatId: string }[] = [];
  for (let i = 0; i < input.chatIds.length; i++) {
    const chatId = input.chatIds[i];
    let result = await input.send(chatId, body);
    if (!result.ok && result.retryAfter && result.retryAfter > 0) {
      await sleep(Math.min(result.retryAfter, 60) * 1000);
      result = await input.send(chatId, body);
    }
    if (result.ok) sent.push(chatId);
    else failed.push({ chatId });
    if (i < input.chatIds.length - 1) await sleep(gap);
  }
  return { sent, failed };
}
