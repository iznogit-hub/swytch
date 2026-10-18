import { describe, expect, it } from "vitest";
import { foundingAuthorMailerLiteBody, mailerLitePayload } from "./mailerlite";
import { FOUNDING_CONSENT_TEXT, foundingAuthorSchema } from "./schemas";
import { isFoundingAuthorLanding } from "./founding";
import {
  activeSubscriberFilter,
  authorApplyUrl,
  authorColdEmailLink,
  broadcastIntervalMs,
  channelJoinUrl,
  classifyStart,
  dailyAuthorEmailLinks,
  handleTelegramText,
  planTelegramUpdate,
  sanitizeLeadRef,
  sendBroadcastMessages,
  setWebhookBody,
  withStopFooter,
} from "./telegram";

describe("founding author opt-in", () => {
  it("lands cold email and telegram clicks on the apply form", () => {
    expect(isFoundingAuthorLanding({ utm_campaign: "founding_authors" })).toBe(true);
    expect(isFoundingAuthorLanding({ src: "tg" })).toBe(true);
    expect(isFoundingAuthorLanding({ offer: "seo" })).toBe(true);
    expect(isFoundingAuthorLanding({})).toBe(false);
  });

  it("requires consent and an offer", () => {
    const parsed = foundingAuthorSchema.safeParse({
      name: "Ada",
      email: "ada@example.com",
      bookTitle: "The Gate",
      genre: "Fantasy",
      offer: "blurb",
      consent: true,
      consentText: FOUNDING_CONSENT_TEXT,
      src: "tg",
      ref: "lead1",
      utm: { utm_campaign: "founding_authors" },
      formStartedAt: Date.now(),
      companyWebsite: "",
    });
    expect(parsed.success).toBe(true);
    expect(foundingAuthorSchema.safeParse({ consent: false, offer: "blurb" }).success).toBe(false);
  });

  it("creates an unconfirmed MailerLite subscriber in the founding group", () => {
    const body = foundingAuthorMailerLiteBody({
      groupId: "group-1",
      email: "Ada@Example.com",
      name: "Ada",
      bookTitle: "The Gate",
      genre: "Fantasy",
      offer: "seo",
      src: "tg",
      leadRef: "lead1",
      utm: { utm_campaign: "founding_authors", utm_source: "email" },
    });
    expect(body.status).toBe("unconfirmed");
    expect(body.groups).toEqual(["group-1"]);
    expect(body.email).toBe("ada@example.com");
    expect(body.fields.offer).toBe("seo");
    expect(body.fields.src).toBe("tg");
    expect(body.fields.utm_campaign).toBe("founding_authors");
    expect(mailerLitePayload({ email: "a@b.co", groupId: "g", fields: {} }).status).toBe("active");
  });
});

describe("Kazua", () => {
  it("classifies author payloads and keeps reader book slugs", () => {
    expect(classifyStart("author_lead_1")).toEqual({ role: "author", leadRef: "lead_1", bookSlug: "" });
    expect(classifyStart("example_join")).toEqual({ role: "reader", leadRef: null, bookSlug: "example" });
    expect(sanitizeLeadRef("lead/../x")).toBe("leadx");
  });

  it("welcomes authors with the opt-in form and a channel button", () => {
    const previous = process.env.NZ_TELEGRAM_CHANNEL_ID;
    delete process.env.NZ_TELEGRAM_CHANNEL_ID;
    const plan = planTelegramUpdate({
      update: {
        message: { chat: { id: 42, type: "private" }, from: { username: "ada" }, text: "/start author_lead1" },
      },
    });
    if (previous === undefined) delete process.env.NZ_TELEGRAM_CHANNEL_ID;
    else process.env.NZ_TELEGRAM_CHANNEL_ID = previous;

    expect(plan.changes).toHaveLength(1);
    expect(plan.changes[0]).toMatchObject({ chatId: "42", role: "author", leadRef: "lead1", optIn: true });
    expect(plan.replies[0].text).toContain("Kazua");
    expect(plan.replies[0].text).not.toContain("this book");
    const buttons = plan.replies[0].buttons ?? [];
    expect(buttons[0][0]).toMatchObject({ text: "Free blurb polish" });
    expect(buttons[0][0].url).toBe(authorApplyUrl({ offer: "blurb", ref: "lead1" }));
    expect(buttons[0][0].url).toContain("src=tg");
    expect(buttons[1][0].url).toContain("offer=seo");
    expect(buttons[2][0]).toMatchObject({ text: "Join channel", callbackData: "join" });
  });

  it("keeps the reader chapter reply when the book is known", () => {
    const reply = handleTelegramText({
      chatId: 7,
      text: "/start example_join",
      bookTitle: "Example",
      penName: "Iz",
      bookSlug: "example",
      bookFound: true,
    });
    expect(reply.text).toContain("The chapter of Example is not sent as a file in chat");
    expect(reply.text).toContain("Iz");
    expect(reply.buttons?.[0][0].url).toContain("/netherfiend/read/example");
  });

  it("does not call an unknown start this book", () => {
    const reply = handleTelegramText({ chatId: 7, text: "/start missing_code", bookFound: false });
    expect(reply.text).not.toContain("this book");
    expect(reply.text).toContain("doesn't have a chapter");
  });

  it("stops, helps, and marks a blocked private chat", () => {
    const stopped = planTelegramUpdate({
      update: { message: { chat: { id: 9, type: "private" }, text: "/stop" } },
    });
    expect(stopped.changes[0]).toMatchObject({ chatId: "9", stop: true });
    expect(stopped.replies[0].text).toContain("will stop");

    const help = planTelegramUpdate({
      update: { message: { chat: { id: 9, type: "private" }, text: "/help" } },
    });
    expect(help.changes).toHaveLength(0);
    expect(help.replies[0].text).toContain("/arc");

    const blocked = planTelegramUpdate({
      update: {
        my_chat_member: {
          chat: { id: 9, type: "private" },
          from: { username: "ada" },
          new_chat_member: { status: "kicked" },
        },
      },
    });
    expect(blocked.changes[0]).toMatchObject({ chatId: "9", blocked: true });
    expect(blocked.replies).toHaveLength(0);

    const group = planTelegramUpdate({
      update: {
        my_chat_member: { chat: { id: -100, type: "channel" }, new_chat_member: { status: "kicked" } },
      },
    });
    expect(group.changes).toHaveLength(0);

    const unblocked = planTelegramUpdate({
      update: {
        my_chat_member: { chat: { id: 9, type: "private" }, new_chat_member: { status: "member" } },
      },
    });
    expect(unblocked.changes[0]).toMatchObject({ unblocked: true });
    expect(unblocked.changes[0].optIn).toBeUndefined();
  });

  it("answers offer and stop callbacks", () => {
    const offer = planTelegramUpdate({
      update: { callback_query: { id: "cb1", data: "offer:blurb", message: { chat: { id: 3, type: "private" } } } },
    });
    expect(offer.acks).toEqual([{ callbackQueryId: "cb1" }]);
    expect(offer.replies[0].buttons?.[0][0].url).toContain("offer=blurb");

    const stop = planTelegramUpdate({
      update: { callback_query: { id: "cb2", data: "stop", message: { chat: { id: 3, type: "private" } } } },
    });
    expect(stop.changes[0]).toMatchObject({ stop: true, chatId: "3" });
  });

  it("builds a tracked cold-email deep link and the channel url", () => {
    const link = authorColdEmailLink("lead 1", "https://loyalties.space", "KazuaBot");
    expect(link).toContain("https://loyalties.space/api/nazarick/go/telegram?");
    expect(link).toContain(encodeURIComponent("https://t.me/KazuaBot?start=author_lead1"));
    expect(link).toContain("ref=lead1");
    expect(dailyAuthorEmailLinks("lead1", "https://loyalties.space", "KazuaBot").landing).toContain("utm_campaign=founding_authors");
    expect(channelJoinUrl("@nazarick")).toBe("https://t.me/nazarick");
    expect(channelJoinUrl("-10012345")).toBe("https://t.me/c/12345");
    expect(authorColdEmailLink("", "https://loyalties.space", "KazuaBot")).toBeNull();
  });

  it("registers the webhook with the secret and the update types Kazua handles", () => {
    expect(setWebhookBody("s3cret", "https://loyalties.space")).toEqual({
      url: "https://loyalties.space/api/nazarick/telegram/webhook",
      secret_token: "s3cret",
      allowed_updates: ["message", "callback_query", "my_chat_member"],
      drop_pending_updates: false,
    });
  });

  it("broadcasts only to active chats, adds the stop footer, and honors retry_after", async () => {
    expect(activeSubscriberFilter("10")).toEqual({
      optedInAt: { not: null },
      stoppedAt: null,
      blockedAt: null,
      chatId: { gt: "10" },
    });
    expect(broadcastIntervalMs()).toBe(40);
    expect(withStopFooter("Hello")).toBe("Hello\n\n/stop to unsubscribe");
    expect(withStopFooter("Already has /stop")).toBe("Already has /stop");

    const sleeps: number[] = [];
    const seen: string[] = [];
    const result = await sendBroadcastMessages({
      chatIds: ["1", "2"],
      text: "Hello",
      sleep: async (ms) => {
        sleeps.push(ms);
      },
      send: async (chatId, text) => {
        seen.push(`${chatId}:${text.includes("/stop")}`);
        if (chatId === "1" && seen.length === 1) return { ok: false, retryAfter: 2 };
        return { ok: true };
      },
    });
    expect(result.sent).toEqual(["1", "2"]);
    expect(result.failed).toEqual([]);
    expect(sleeps).toContain(2000);
    expect(sleeps).toContain(40);
  });
});
