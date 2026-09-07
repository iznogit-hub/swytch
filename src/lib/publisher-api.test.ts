import { describe, it, expect, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as uploadPost, GET as uploadGet } from '@/app/api/upload/route';
import { POST as publishPost, GET as publishGet } from '@/app/api/publish/route';
import { GET as connectionsGet, POST as connectionsPost } from '@/app/api/connections/route';
import { userTokenBridge } from '@/lib/user-token-bridge';
import { firestoreLogs } from '@/lib/firestore-logs';

describe('Live Media Upload & Meta Graph Publishing Suite', () => {
  beforeEach(() => {
    userTokenBridge.resetStore();
  });

  // =========================================================================
  // 1. Direct Multipart Form Media Upload (/api/upload)
  // =========================================================================
  describe('Direct Multipart Media Upload (/api/upload)', () => {
    it('returns 200 and storage configuration details on GET', async () => {
      const res = await uploadGet();
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.status).toBe('READY');
      expect(data.maxFileSizeMb).toBe(200);
      expect(data.allowedFormats).toContain('mp4');
      expect(data.directUploadSupported).toBe(true);
    });

    function createRawMultipartRequest(params: {
      filename?: string;
      contentType?: string;
      content?: Buffer;
      extraFields?: Record<string, string>;
    }): NextRequest {
      const boundary = '----WebKitFormBoundaryUnitTest123456';
      const parts: Buffer[] = [];

      if (params.extraFields) {
        for (const [key, val] of Object.entries(params.extraFields)) {
          parts.push(
            Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="${key}"\r\n\r\n${val}\r\n`)
          );
        }
      }

      if (params.content) {
        const fn = params.filename || 'test.mp4';
        const ct = params.contentType || 'video/mp4';
        parts.push(
          Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${fn}"\r\nContent-Type: ${ct}\r\n\r\n`),
          params.content,
          Buffer.from('\r\n')
        );
      }

      parts.push(Buffer.from(`--${boundary}--\r\n`));
      const fullBody = Buffer.concat(parts);

      return new NextRequest('http://localhost:3000/api/upload', {
        method: 'POST',
        headers: {
          'content-type': `multipart/form-data; boundary=${boundary}`,
          'content-length': String(fullBody.length),
        },
        body: fullBody,
      });
    }

    it('rejects uploads with no file provided', async () => {
      const req = createRawMultipartRequest({});

      const res = await uploadPost(req);
      expect(res.status).toBe(400);

      const data = await res.json();
      expect(data.success).toBe(false);
      expect(data.error).toContain('No file provided');
    });

    it('rejects uploads with disallowed file types (e.g., .exe or .txt)', async () => {
      const req = createRawMultipartRequest({
        filename: 'script.exe',
        contentType: 'text/plain',
        content: Buffer.from('malicious payload'),
      });

      const res = await uploadPost(req);
      const data = await res.json();
      expect(res.status).toBe(400);
      expect(data.success).toBe(false);
      expect(data.error).toContain('Invalid file type');
    });

    it('successfully stages valid MP4 video upload to /uploads/reels/', async () => {
      const validMp4Content = Buffer.from([0x00, 0x00, 0x00, 0x1c, 0x66, 0x74, 0x79, 0x70]); // MP4 magic bytes
      const req = createRawMultipartRequest({
        filename: 'test_reel.mp4',
        contentType: 'video/mp4',
        content: validMp4Content,
        extraFields: { filename: 'test_reel.mp4' },
      });

      const res = await uploadPost(req);
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.url).toMatch(/^\/uploads\/reels\/\d+_test_reel\.mp4$/);
      expect(data.publicUrl).toBeDefined();
      expect(data.size).toBe(validMp4Content.length);
    });
  });

  // =========================================================================
  // 2. Real Meta Graph Publishing Dispatcher (/api/publish)
  // =========================================================================
  describe('Real Meta Graph Publishing Dispatcher (/api/publish)', () => {
    it('strictly rejects requests missing a videoUrl', async () => {
      const req = new NextRequest('http://localhost:3000/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: '',
          caption: 'Test without video',
          targetAmber: true,
        }),
      });

      const res = await publishPost(req);
      expect(res.status).toBe(400);

      const data = await res.json();
      expect(data.success).toBe(false);
      expect(data.error).toContain('No video asset staged');
    });

    it('strictly rejects requests with no target destinations selected', async () => {
      const req = new NextRequest('http://localhost:3000/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: 'https://shiningtarot.com/media/reel.mp4',
          caption: 'No target selected',
          targetAmber: false,
          targetamber: false,
          targetFbPage: false,
        }),
      });

      const res = await publishPost(req);
      expect(res.status).toBe(400);

      const data = await res.json();
      expect(data.success).toBe(false);
      expect(data.error).toContain('At least one target destination');
    });

    it('successfully dispatches publish to selected targets and logs to Firestore', async () => {
      const testCaption = `Testing distribution engine ${Date.now()}`;
      const req = new NextRequest('http://localhost:3000/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: '/uploads/reels/test_reel.mp4',
          caption: testCaption,
          targetAmber: true,
          targetamber: false,
          targetFbPage: false,
          productTag: '78-Card Luxury Tarot Deck',
        }),
      });

      const res = await publishPost(req);
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.status).toBe('PUBLISHED');
      expect(data.mediaId).toBeDefined();
      expect(data.destinations).toContain('Amber (@st33ngy_n33ga)');

      // Verify Firestore logs
      const logs = firestoreLogs.getPublishing('owner');
      const found = logs.find((l) => l.caption === testCaption);
      expect(found).toBeDefined();
      expect(found?.status).toBe('PUBLISHED');
    });

    it('returns publishing limits and recent logs on GET /api/publish', async () => {
      const req = new NextRequest('http://localhost:3000/api/publish', {
        method: 'GET',
      });

      const res = await publishGet(req);
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.quotaTotal).toBe(25);
      expect(data.quotaRemaining).toBeGreaterThanOrEqual(0);
      expect(Array.isArray(data.recentLogs)).toBe(true);
    });
  });

  // =========================================================================
  // 3. Facebook Page Management & Manual Configuration (/api/connections)
  // =========================================================================
  describe('Facebook Page Selection & Configuration (/api/connections)', () => {
    it('allows setting active Facebook Page manually via select_facebook_page action', async () => {
      const req = new NextRequest('http://localhost:3000/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'select_facebook_page',
          pageName: 'My Custom Brand Page',
          pageId: '987654321012345',
          userId: 'fb_usr_amber_owner',
        }),
      });

      const res = await connectionsPost(req);
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.pageName).toBe('My Custom Brand Page');

      // Verify it reflects in GET /api/connections
      const getReq = new NextRequest('http://localhost:3000/api/connections', {
        method: 'GET',
      });
      const getRes = await connectionsGet(getReq);
      const getData = await getRes.json();
      expect(getData.connections.facebook.pageName).toBe('My Custom Brand Page');
      expect(getData.connections.facebook.id).toBe('987654321012345');
    });

    it('returns user Facebook pages when requested with ?action=facebook_pages', async () => {
      const req = new NextRequest('http://localhost:3000/api/connections?action=facebook_pages', {
        method: 'GET',
      });

      const res = await connectionsGet(req);
      expect(res.status).toBe(200);

      const data = await res.json();
      expect(data.success).toBe(true);
      expect(Array.isArray(data.pages)).toBe(true);
    });
  });
});
