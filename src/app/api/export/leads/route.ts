import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        // Enqueue CSV Headers
        const headers = 'ID,Date,Source,Status,Topic,IntentScore,Phone,Telegram\n';
        controller.enqueue(encoder.encode(headers));

        let cursor: string | undefined = undefined;
        let hasMore = true;
        const BATCH_SIZE = 500;

        while (hasMore) {
          const leads: any[] = await prisma.liveIntentLead.findMany({
            take: BATCH_SIZE,
            skip: cursor ? 1 : 0, // Skip the cursor itself
            cursor: cursor ? { id: cursor } : undefined,
            orderBy: { id: 'asc' },
          });

          if (leads.length === 0) {
            hasMore = false;
            break;
          }

          // Escape string helper function for CSV
          const escapeCsvString = (value: string | null | undefined): string => {
            if (value == null) return '""';
            const str = String(value);
            return `"${str.replace(/"/g, '""')}"`;
          };

          const chunkRows = leads.map((lead) => {
            return [
              escapeCsvString(lead.id),
              escapeCsvString(new Date(lead.createdAt).toISOString()),
              escapeCsvString(lead.source),
              escapeCsvString(lead.status),
              escapeCsvString(lead.topic),
              escapeCsvString(lead.intentScore.toString()),
              escapeCsvString(lead.phoneNumber),
              escapeCsvString(lead.telegramId),
            ].join(',');
          }).join('\n') + '\n';

          // Stream the chunk to the client
          controller.enqueue(encoder.encode(chunkRows));

          // Update cursor for next batch
          cursor = leads[leads.length - 1].id;
        }
      } catch (error) {
        console.error('[CSV Stream Error]', error);
        controller.error(error);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Transfer-Encoding': 'chunked',
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="swytch_leads_export.csv"',
    },
  });
}
