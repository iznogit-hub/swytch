import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';

export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE = 200 * 1024 * 1024; // 200MB Limit

const ALLOWED_MIME_TYPES = new Set([
  'video/mp4',
  'video/quicktime',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const EXTENSION_MAP: Record<string, string> = {
  'video/mp4': 'mp4',
  'video/quicktime': 'mov',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/**
 * POST /api/upload
 * Accepts multipart/form-data upload, streams directly to Firebase Storage under reels/,
 * and returns a public URL suitable for Meta Graph API container ingestion.
 * Compatible with Vercel serverless functions (zero local filesystem dependencies).
 */
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided in form data. Field "file" is required.' },
        { status: 400 }
      );
    }

    // 1. Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds 200MB limit.` },
        { status: 413 }
      );
    }

    // 2. Validate MIME type
    const mimeType = file.type || 'video/mp4';
    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return NextResponse.json(
        { error: `Unsupported MIME type "${mimeType}". Allowed types: mp4, mov, jpg, png, webp.` },
        { status: 415 }
      );
    }

    // 3. Generate unique, clean filename
    const ext = EXTENSION_MAP[mimeType] || file.name.split('.').pop() || 'mp4';
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const filename = `reel-${uniqueSuffix}.${ext}`;
    const storagePath = `reels/${filename}`;

    // 4. Convert file to Uint8Array buffer
    const arrayBuffer = await file.arrayBuffer();
    const fileBuffer = new Uint8Array(arrayBuffer);

    // 5. Stream directly to Firebase Storage
    const storageRef = ref(storage, storagePath);
    const metadata = {
      contentType: mimeType,
      customMetadata: {
        originalName: file.name,
        uploadedAt: new Date().toISOString(),
        appId: '861417216100392',
      },
    };

    const snapshot = await uploadBytes(storageRef, fileBuffer, metadata);
    const downloadUrl = await getDownloadURL(snapshot.ref);

    return NextResponse.json(
      {
        success: true,
        url: downloadUrl,
        filename,
        originalName: file.name,
        size: file.size,
        mimeType,
        stagedPath: storagePath,
        provider: 'FIREBASE_STORAGE',
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('[Upload API - Firebase Storage] Error:', err);
    return NextResponse.json(
      { error: err.message || 'Internal server error while uploading to Firebase Storage' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/upload
 * Storage provider health check and configuration status
 */
export async function GET() {
  const bucket =
    process.env.FIREBASE_STORAGE_BUCKET ||
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    'bubblepops-39e96.firebasestorage.app';

  return NextResponse.json({
    status: 'READY',
    provider: 'FIREBASE_STORAGE',
    bucket,
    storageDirectory: 'reels/',
    maxFileSizeMb: 200,
    allowedFormats: ['mp4', 'mov', 'jpg', 'png', 'webp'],
  });
}
