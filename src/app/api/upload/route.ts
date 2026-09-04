import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const ALLOWED_CONTENT_TYPES = [
  'video/mp4',
  'video/quicktime',
  'image/jpeg',
  'image/png',
  'image/webp',
];
const MAX_FILE_SIZE_BYTES = 200 * 1024 * 1024; // 200MB

/**
 * POST /api/upload
 * Unified Media Upload Endpoint:
 * 1. Direct Multipart Form Upload (staged to public/uploads/reels/)
 * 2. Vercel Blob Client Token Generator (when BLOB_READ_WRITE_TOKEN is present)
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  const contentType = request.headers.get('content-type') || '';

  // 1. Direct Multipart Form Upload
  if (contentType.includes('multipart/form-data')) {
    try {
      let file: {
        name: string;
        size: number;
        type: string;
        arrayBuffer: () => Promise<ArrayBuffer>;
      } | null = null;
      let explicitFilename: string | null = request.headers.get('x-filename') || null;

      const clonedRequest = request.clone();
      try {
        const formData = await request.formData();
        const rawFilename = formData.get('filename');
        if (typeof rawFilename === 'string' && rawFilename.trim()) {
          explicitFilename = rawFilename.trim();
        }
        const rawFile = formData.get('file');
        if (rawFile && typeof rawFile === 'object' && 'name' in rawFile) {
          file = rawFile as any;
        }
      } catch (err: any) {
        // Handled by !file fallback below
      }

      // Fallback for environments (like Node jsdom) where webidl File assertion fails or stringifies in undici
      if (!file) {
        try {
          const rawBuffer = Buffer.from(await clonedRequest.arrayBuffer());
          const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;\s]+))/i);
          if (boundaryMatch) {
            const boundary = (boundaryMatch[1] || boundaryMatch[2] || '').trim();
            const rawStr = rawBuffer.toString('binary');
            const parts = rawStr.split(`--${boundary}`);
            for (const part of parts) {
              if (part.includes('name="filename"')) {
                const headerEnd = part.indexOf('\r\n\r\n');
                if (headerEnd !== -1) {
                  const val = part.slice(headerEnd + 4).replace(/\r\n$/, '').trim();
                  if (val) explicitFilename = val;
                }
              }
              if (part.includes('name="file"')) {
                const filenameMatch = part.match(/filename="([^"]+)"/);
                const typeMatch = part.match(/Content-Type:\s*([^\r\n;]+)/i);
                const headerEnd = part.indexOf('\r\n\r\n');
                if (headerEnd !== -1) {
                  const contentBinary = part.slice(headerEnd + 4).replace(/\r\n$/, '');
                  const partBuf = Buffer.from(contentBinary, 'binary');
                  file = {
                    name: filenameMatch ? filenameMatch[1] : 'uploaded_file.mp4',
                    size: partBuf.length,
                    type: typeMatch ? typeMatch[1].trim() : 'video/mp4',
                    arrayBuffer: async () =>
                      partBuf.buffer.slice(partBuf.byteOffset, partBuf.byteOffset + partBuf.byteLength),
                  };
                }
              }
            }
          }
        } catch (bufErr: any) {
          console.warn('[Upload API] Buffer parse warning:', bufErr.message);
        }
      }

      if (!file) {
        return NextResponse.json(
          { success: false, error: 'No file provided in form data with key "file".' },
          { status: 400 }
        );
      }

      if (explicitFilename) {
        file.name = explicitFilename;
      } else if (file.name === 'blob' || !file.name.includes('.')) {
        if (ALLOWED_CONTENT_TYPES.includes(file.type)) {
          const ext = file.type.includes('quicktime')
            ? '.mov'
            : file.type.includes('png')
            ? '.png'
            : file.type.includes('jpeg') || file.type.includes('jpg')
            ? '.jpg'
            : file.type.includes('webp')
            ? '.webp'
            : '.mp4';
          file.name = `media_${Date.now()}${ext}`;
        }
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          {
            success: false,
            error: `File size ${(file.size / (1024 * 1024)).toFixed(1)}MB exceeds maximum limit of 200MB.`,
          },
          { status: 400 }
        );
      }

      const isAllowedType =
        ALLOWED_CONTENT_TYPES.includes(file.type) ||
        file.name.endsWith('.mp4') ||
        file.name.endsWith('.mov') ||
        file.name.endsWith('.jpg') ||
        file.name.endsWith('.png') ||
        file.name.endsWith('.webp');

      if (!isAllowedType) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid file type "${file.type}". Allowed formats: MP4, MOV, JPEG, PNG, WEBP.`,
          },
          { status: 400 }
        );
      }

      // Ensure storage directory exists
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'reels');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const sanitizedOriginal = file.name.replace(/[^a-zA-Z0-9_.-]/g, '_');
      const uniqueFilename = `${Date.now()}_${sanitizedOriginal}`;
      const destPath = path.join(uploadDir, uniqueFilename);

      const arrayBuffer = await file.arrayBuffer();
      await fs.promises.writeFile(destPath, Buffer.from(arrayBuffer));

      const relativeUrl = `/uploads/reels/${uniqueFilename}`;
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
      const publicUrl = `${appUrl.replace(/\/$/, '')}${relativeUrl}`;

      return NextResponse.json({
        success: true,
        url: relativeUrl,
        publicUrl,
        filename: uniqueFilename,
        originalName: file.name,
        size: file.size,
        contentType: file.type || 'video/mp4',
        stagedAt: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error('[Upload API - Multipart] Error:', err);
      return NextResponse.json(
        { success: false, error: err.message || 'Direct upload processing failed' },
        { status: 500 }
      );
    }
  }

  // 2. Direct JSON Base64 or Vercel Blob Client Token Generator
  try {
    const rawBody = await request.json();

    // 2a. Direct JSON Base64 Upload
    if (rawBody.fileBase64 && rawBody.filename) {
      const sanitized = rawBody.filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
      const isAllowed =
        ALLOWED_CONTENT_TYPES.includes(rawBody.contentType) ||
        sanitized.endsWith('.mp4') ||
        sanitized.endsWith('.mov') ||
        sanitized.endsWith('.jpg') ||
        sanitized.endsWith('.png') ||
        sanitized.endsWith('.webp');

      if (!isAllowed) {
        return NextResponse.json(
          { success: false, error: `Invalid file type. Allowed formats: MP4, MOV, JPEG, PNG, WEBP.` },
          { status: 400 }
        );
      }

      const fileBuf = Buffer.from(rawBody.fileBase64, 'base64');
      if (fileBuf.length > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { success: false, error: `File size exceeds 200MB limit.` },
          { status: 400 }
        );
      }

      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'reels');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const uniqueFilename = `${Date.now()}_${sanitized}`;
      const destPath = path.join(uploadDir, uniqueFilename);
      await fs.promises.writeFile(destPath, fileBuf);

      const relativeUrl = `/uploads/reels/${uniqueFilename}`;
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
      return NextResponse.json({
        success: true,
        url: relativeUrl,
        publicUrl: `${appUrl.replace(/\/$/, '')}${relativeUrl}`,
        filename: uniqueFilename,
        size: fileBuf.length,
        contentType: rawBody.contentType || 'video/mp4',
      });
    }

    // 2b. Vercel Blob Client Token Generator
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        {
          error:
            'Vercel Blob token (BLOB_READ_WRITE_TOKEN) is not configured. Please use direct multipart upload to /api/upload.',
        },
        { status: 400 }
      );
    }

    const body = (await request.json()) as HandleUploadBody;
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname: string) => {
        return {
          allowedContentTypes: ALLOWED_CONTENT_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE_BYTES,
          tokenPayload: JSON.stringify({
            appId: '861417216100392',
            pathname,
          }),
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        console.log('[Vercel Blob] Staged successfully:', blob.url, tokenPayload);
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error: any) {
    console.error('[Upload API - Vercel Blob] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate Vercel Blob client upload token' },
      { status: 400 }
    );
  }
}

/**
 * GET /api/upload
 * Storage provider health check and configuration status
 */
export async function GET() {
  const hasVercelBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  return NextResponse.json({
    status: 'READY',
    provider: hasVercelBlob ? 'VERCEL_BLOB_AND_LOCAL_STAGING' : 'LOCAL_PUBLIC_STAGING',
    maxFileSizeMb: 200,
    allowedFormats: ['mp4', 'mov', 'jpg', 'png', 'webp'],
    directUploadSupported: true,
    vercelBlobConfigured: hasVercelBlob,
  });
}
