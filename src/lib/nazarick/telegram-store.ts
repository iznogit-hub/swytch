import type { Prisma } from "@prisma/client";
import { nazarickDb } from "./db";
import type { SubscriberChange } from "./telegram";

function jsonPayload(payload: Record<string, unknown> | undefined): Prisma.InputJsonValue | undefined {
  if (!payload) return undefined;
  return payload as Prisma.InputJsonValue;
}

/** Upsert by chat id. /start opts in and clears stop or block. /stop and a block do not create a second row. */
export async function applySubscriberChange(change: SubscriberChange) {
  const db = nazarickDb();
  const now = new Date();
  const username = change.username ?? undefined;

  if (change.stop) {
    await db.nzTelegramSubscriber.upsert({
      where: { chatId: change.chatId },
      create: {
        chatId: change.chatId,
        username,
        role: change.role ?? "reader",
        stoppedAt: now,
        payload: jsonPayload(change.payload),
      },
      update: { username, stoppedAt: now },
    });
    return;
  }

  if (change.blocked) {
    await db.nzTelegramSubscriber.upsert({
      where: { chatId: change.chatId },
      create: {
        chatId: change.chatId,
        username,
        role: "reader",
        blockedAt: now,
        payload: jsonPayload(change.payload),
      },
      update: { username, blockedAt: now },
    });
    return;
  }

  if (change.unblocked) {
    await db.nzTelegramSubscriber.updateMany({
      where: { chatId: change.chatId },
      data: { username, blockedAt: null },
    });
    return;
  }

  if (change.optIn) {
    await db.nzTelegramSubscriber.upsert({
      where: { chatId: change.chatId },
      create: {
        chatId: change.chatId,
        username,
        role: change.role ?? "reader",
        startParam: change.startParam ?? undefined,
        leadRef: change.leadRef ?? undefined,
        payload: jsonPayload(change.payload),
        optedInAt: now,
      },
      update: {
        username,
        role: change.role ?? "reader",
        startParam: change.startParam ?? undefined,
        leadRef: change.leadRef ?? undefined,
        payload: jsonPayload(change.payload),
        optedInAt: now,
        stoppedAt: null,
        blockedAt: null,
      },
    });
  }
}

/** One attribution row per chat and start payload. Repeat /start does not insert another. */
export async function recordTelegramLink(input: { chatId: string; startParam: string; bookId?: string | null }) {
  if (!input.startParam) return null;
  const db = nazarickDb();
  const existing = await db.nzTelegramLink.findFirst({
    where: { telegramUserId: input.chatId, startParam: input.startParam },
  });
  if (existing) return existing;
  return db.nzTelegramLink.create({
    data: {
      telegramUserId: input.chatId,
      bookId: input.bookId ?? undefined,
      startParam: input.startParam,
    },
  });
}
