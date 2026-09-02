import { NextRequest, NextResponse } from 'next/server';
import { aiGuard, AI_APPROVAL_QUEUE } from '@/lib/ai-guard';

export async function GET() {
  return NextResponse.json({
    success: true,
    queue: AI_APPROVAL_QUEUE,
    pendingCount: aiGuard.getPendingQueue().length,
  });
}

export async function POST(req: NextRequest) {
  try {
    const { action, id, editedReply } = await req.json();

    if (action === 'approve') {
      const ok = aiGuard.approveQueueItem(id);
      return NextResponse.json({ success: ok, message: ok ? 'Item approved for dispatch' : 'Item not found' });
    }

    if (action === 'reject') {
      const ok = aiGuard.rejectQueueItem(id);
      return NextResponse.json({ success: ok, message: ok ? 'Item rejected' : 'Item not found' });
    }

    if (action === 'edit_and_approve') {
      const item = AI_APPROVAL_QUEUE.find((q) => q.id === id);
      if (item) {
        item.aiReply = editedReply;
        item.status = 'APPROVED';
        return NextResponse.json({ success: true, item });
      }
      return NextResponse.json({ success: false, error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
