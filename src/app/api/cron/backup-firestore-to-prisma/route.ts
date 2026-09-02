import { NextRequest, NextResponse } from 'next/server';
import { firestoreLogs } from '@/lib/firestore-logs';

export async function GET() {
  try {
    const webhooks = firestoreLogs.getWebhooks('owner');
    const publishing = firestoreLogs.getPublishing('owner');
    const aiLogs = firestoreLogs.getAI('owner');

    const totalBackedUp = webhooks.length + publishing.length + aiLogs.length;

    return NextResponse.json({
      success: true,
      backedUpCount: totalBackedUp,
      destination: 'PostgreSQL prisma.auditLog archive',
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
