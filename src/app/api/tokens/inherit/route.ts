import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';

export const dynamic = 'force-dynamic';

/**
 * Organization Token Inheritance for Owner (iznoatwork@gmail.com)
 * POST /api/tokens/inherit
 * Copies tokens from Amber (Shining Tarot) to iznoatwork@gmail.com
 */
export async function POST(request: NextRequest) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      body = {};
    }

    const email = body.email || 'iznoatwork@gmail.com';
    const firebaseUid = body.firebaseUid || 'fb_usr_amber_owner';
    const role = body.role || 'owner';

    // Role validation
    if (role === 'creator') {
      return NextResponse.json(
        {
          success: false,
          error: 'Creators CANNOT inherit — must connect their own IG.',
        },
        { status: 403 }
      );
    }

    const result = await userTokenBridge.inheritOrgTokens(firebaseUid, email, role);

    return NextResponse.json({
      success: true,
      message: 'Organization tokens (Shining Tarot) successfully inherited.',
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to inherit organization tokens',
      },
      { status: 400 }
    );
  }
}
