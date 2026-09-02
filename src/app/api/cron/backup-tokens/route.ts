import { NextRequest, NextResponse } from 'next/server';
import { createEncryptedTokenBackup } from '@/lib/crypto';

export async function GET() {
  try {
    const backup = createEncryptedTokenBackup([
      { id: 'tok_amber', keyVersion: 1 },
      { id: 'tok_naina', keyVersion: 1 },
    ]);

    return NextResponse.json({
      success: true,
      backup,
      keyringStatus: 'v1 (active), v0 (fallback until 2026-09-09)',
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
