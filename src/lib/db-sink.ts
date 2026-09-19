import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export type ProcessedDataInput = Prisma.ProcessedDataCreateManyInput;

/**
 * Bulk inserts a batch of parsed DeepSeek entities into PostgreSQL.
 */
export async function sinkProcessedData(dataBatch: ProcessedDataInput[]) {
  if (!dataBatch || dataBatch.length === 0) return;

  try {
    const result = await prisma.processedData.createMany({
      data: dataBatch,
      skipDuplicates: true, // Prevents failure if duplicates sneak in
    });
    console.log(`[DB Sink] Successfully sank ${result.count} processed records.`);
    return result;
  } catch (error) {
    console.error('[DB Sink Error] Failed to bulk insert data:', error);
    throw error;
  }
}
