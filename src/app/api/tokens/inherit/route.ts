import { NextRequest, NextResponse } from 'next/server';
import { userTokenBridge } from '@/lib/user-token-bridge';

export const dynamic = 'force-dynamic';

/**
 * Organization Token Inheritance for Owner (iznoatwork@gmail.com)
 * POST /api/tokens/inherit
 * Copies tokens from Amber (Shining Tarot) to iznoatwork@gmail.com
 * Creator Naina 850k CANNOT inherit - must connect own @naina_850k IG.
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

    // Creator Naina 850k CANNOT inherit
    if (role === 'creator' || email.toLowerCase().includes('naina')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Creator Naina 850k CANNOT inherit — must connect own @naina_850k IG.',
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
