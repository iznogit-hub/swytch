import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { nazarickPrisma?: PrismaClient };

export function nazarickDb(): PrismaClient {
  if (!globalForPrisma.nazarickPrisma) {
    globalForPrisma.nazarickPrisma = new PrismaClient();
  }
  return globalForPrisma.nazarickPrisma;
}
