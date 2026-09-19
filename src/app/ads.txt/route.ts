import { NextResponse } from 'next/server';

export const runtime = 'edge';

const ADS_TXT_CONFIG: Record<string, string> = {
  'shiningtarot.com': `google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
google.com, pub-9876543210987654, RESELLER, f08c47fec0942fa0`,
  'swytchos.com': `google.com, pub-1111222233334444, DIRECT, f08c47fec0942fa0`,
  'default': `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`
};

export async function GET(request: Request) {
  // Extract host from headers to serve correct multi-domain ads.txt
  const host = request.headers.get('host') || 'default';
  
  // Normalize host (strip port if present in local dev)
  const normalizedHost = host.split(':')[0].replace('www.', '');

  const payload = ADS_TXT_CONFIG[normalizedHost] || ADS_TXT_CONFIG['default'];

  return new NextResponse(payload, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 's-maxage=86400, stale-while-revalidate',
    },
  });
}
