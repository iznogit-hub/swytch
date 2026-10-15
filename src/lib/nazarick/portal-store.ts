import { z } from "zod";
import { nazarickDb } from "./db";

const bookSchema = z.object({
  externalId: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(200),
  genre: z.string().trim().max(80).optional(),
  status: z.string().trim().max(40).default("draft"),
});

const orderSchema = z.object({
  bookExternalId: z.string().trim().max(80).optional(),
  moduleId: z.string().trim().min(1).max(40),
  moduleName: z.string().trim().min(1).max(160),
  status: z.string().trim().max(40).default("queued"),
});

const eventSchema = z.object({
  bookExternalId: z.string().trim().max(80).optional(),
  kind: z.enum([
    "campaign",
    "subscribers",
    "downloads",
    "arc_readers",
    "telegram_joins",
    "guardian_task",
  ]),
  guardian: z.string().trim().max(40).optional(),
  title: z.string().trim().min(1).max(180),
  detail: z.string().trim().max(500).optional(),
  metric: z.number().int().nonnegative().max(10_000_000).optional(),
  occurredAt: z.string().datetime().optional(),
});

export const portalWriteSchema = z.object({
  firebaseUid: z.string().trim().min(4).max(128),
  email: z.string().trim().email().optional(),
  penName: z.string().trim().max(120).optional(),
  books: z.array(bookSchema).max(40).default([]),
  orders: z.array(orderSchema).max(80).default([]),
  events: z.array(eventSchema).max(200).default([]),
});

export type PortalWrite = z.infer<typeof portalWriteSchema>;

export async function writePortalSnapshot(input: PortalWrite) {
  const db = nazarickDb();
  const profile = await db.nzPortalProfile.upsert({
    where: { firebaseUid: input.firebaseUid },
    create: {
      firebaseUid: input.firebaseUid,
      email: input.email,
      penName: input.penName,
    },
    update: {
      email: input.email,
      penName: input.penName,
    },
  });

  await db.nzPortalEvent.deleteMany({ where: { profileId: profile.id } });
  await db.nzPortalOrder.deleteMany({ where: { profileId: profile.id } });
  await db.nzPortalBook.deleteMany({ where: { profileId: profile.id } });

  if (input.books.length) {
    await db.nzPortalBook.createMany({
      data: input.books.map((book) => ({
        profileId: profile.id,
        externalId: book.externalId,
        title: book.title,
        genre: book.genre,
        status: book.status,
      })),
    });
  }
  if (input.orders.length) {
    await db.nzPortalOrder.createMany({
      data: input.orders.map((order) => ({
        profileId: profile.id,
        bookExternalId: order.bookExternalId,
        moduleId: order.moduleId,
        moduleName: order.moduleName,
        status: order.status,
      })),
    });
  }
  if (input.events.length) {
    await db.nzPortalEvent.createMany({
      data: input.events.map((event) => ({
        profileId: profile.id,
        bookExternalId: event.bookExternalId,
        kind: event.kind,
        guardian: event.guardian,
        title: event.title,
        detail: event.detail,
        metric: event.metric,
        occurredAt: event.occurredAt ? new Date(event.occurredAt) : new Date(),
      })),
    });
  }

  return profile.id;
}

export async function readPortal(firebaseUid: string) {
  const db = nazarickDb();
  const profile = await db.nzPortalProfile.findUnique({
    where: { firebaseUid },
    include: {
      books: { orderBy: { title: "asc" } },
      orders: { orderBy: { moduleName: "asc" } },
      events: { orderBy: { occurredAt: "desc" } },
    },
  });
  if (!profile) {
    return { penName: null, email: null, books: [], orders: [], events: [] };
  }
  return {
    penName: profile.penName,
    email: profile.email,
    books: profile.books,
    orders: profile.orders,
    events: profile.events,
  };
}
