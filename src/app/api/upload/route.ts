import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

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
 * Accepts multipart/form-data upload, stages on disk at public/uploads/reels/,
 * and returns a public URL suitable for Meta Graph API container ingestion.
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

    // 4. Ensure destination directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'reels');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // 5. Write file buffer to disk
    const targetPath = path.join(uploadDir, filename);
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(targetPath, buffer);

    // 6. Build fully qualified public HTTPS URL
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || 'loyalties.space';
    const proto = req.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
    const publicUrl = `${proto}://${host}/uploads/reels/${filename}`;

    return NextResponse.json(
      {
        success: true,
        url: publicUrl,
        filename,
        originalName: file.name,
        size: file.size,
        mimeType,
        stagedPath: `/uploads/reels/${filename}`,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('[Upload API] Error:', err);
    return NextResponse.json(
      { error: err.message || 'Internal server error while staging file' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/upload
 * Health check and directory status
 */
export async function GET() {
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'reels');
  const exists = fs.existsSync(uploadDir);
  const count = exists ? fs.readdirSync(uploadDir).length : 0;

  return NextResponse.json({
    status: 'READY',
    uploadDirectory: '/uploads/reels',
    fileCount: count,
    maxFileSizeMb: 200,
    allowedFormats: ['mp4', 'mov', 'jpg', 'png', 'webp'],
  });
}
