-- Kazua opt-in list. Additive. One row per Telegram chat id.
CREATE TABLE "NzTelegramSubscriber" (
    "id" TEXT NOT NULL,
    "chatId" TEXT NOT NULL,
    "username" TEXT,
    "role" TEXT NOT NULL DEFAULT 'reader',
    "startParam" TEXT,
    "leadRef" TEXT,
    "payload" JSONB,
    "optedInAt" TIMESTAMP(3),
    "stoppedAt" TIMESTAMP(3),
    "blockedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NzTelegramSubscriber_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "NzTelegramSubscriber_chatId_key" ON "NzTelegramSubscriber"("chatId");

CREATE INDEX "NzTelegramSubscriber_optedInAt_stoppedAt_blockedAt_idx" ON "NzTelegramSubscriber"("optedInAt", "stoppedAt", "blockedAt");
