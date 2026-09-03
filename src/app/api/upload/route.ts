import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * POST /api/upload
 * Client-Side Upload Token Generator for Vercel Blob
 * Bypasses Vercel Serverless 4.5MB request body limit by streaming video
 * files directly from the browser to Vercel's global Edge Network.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname: string) => {
        return {
          allowedContentTypes: [
            'video/mp4',
            'video/quicktime',
            'image/jpeg',
            'image/png',
            'image/webp',
          ],
          maximumSizeInBytes: 200 * 1024 * 1024, // 200MB Limit
          tokenPayload: JSON.stringify({
            appId: '861417216100392',
            pathname,
          }),
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // Logged upon completion across Vercel edge
        console.log('[Vercel Blob] Staged successfully:', blob.url, tokenPayload);
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error: any) {
    console.error('[Upload API - Vercel Blob] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate Vercel Blob client upload token' },
      { status: 400 } // Vercel Blob client uploader expects status 400 on error
    );
  }
}

/**
 * GET /api/upload
 * Storage provider health check and configuration status
 */
export async function GET() {
  return NextResponse.json({
    status: 'READY',
    provider: 'VERCEL_BLOB',
    maxFileSizeMb: 200,
    allowedFormats: ['mp4', 'mov', 'jpg', 'png', 'webp'],
    clientUpload: true,
  });
}
