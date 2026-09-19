import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';
import { encode } from 'uqr';

export const runtime = 'edge';

// Pure-JS Edge-Safe QR Code Generator returning SVG string using `uqr`
function generateSvgQrCode(url: string): string {
  const code = encode(url, { ecc: 'L', border: 1 });
  const size = code.size;
  const data = code.data;
  
  let path = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (data[r * size + c]) {
        path += `M${c},${r}h1v1h-1z `;
      }
    }
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges">
      <rect width="100%" height="100%" fill="#ffffff"/>
      <path d="${path.trim()}" fill="#000000"/>
    </svg>
  `;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const archetype = searchParams.get('archetype') || 'The Fool';
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];
    const readingId = searchParams.get('readingId') || '12345';
    const sourceDomain = searchParams.get('sourceDomain') || 'shiningtarot.com';

    const targetUrl = `https://${sourceDomain}/explore/${readingId}?ref=viral_card`;
    
    // Generate inline SVG for the QR Code
    const qrSvg = generateSvgQrCode(targetUrl);
    
    // Encode the raw SVG string to a Data URL so ImageResponse can render it as an <img>
    const qrDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(qrSvg)}`;

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#0a0a0a',
            backgroundImage: 'radial-gradient(circle at 50% 0%, #2e1065 0%, #0a0a0a 70%)',
            color: 'white',
            padding: '80px 40px',
            fontFamily: 'sans-serif',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: '0.2em', color: '#c4b5fd', textTransform: 'uppercase' }}>
              {sourceDomain}
            </span>
            <div style={{ height: 1, width: '40%', backgroundColor: '#4c1d95', margin: '20px 0' }} />
            <span style={{ fontSize: 24, color: '#a1a1aa' }}>Soul Receipt // {date}</span>
          </div>

          {/* Center Content */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
            <span style={{ fontSize: 36, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Diagnosed Archetype
            </span>
            <span style={{ fontSize: 110, fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              {archetype}
            </span>
            
            <div style={{ display: 'flex', width: '100%', justifyContent: 'center', gap: '40px', marginTop: '60px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '24px' }}>
                <span style={{ fontSize: 24, color: '#a1a1aa', textTransform: 'uppercase' }}>Clarity</span>
                <span style={{ fontSize: 56, fontWeight: 800, color: '#a78bfa' }}>94%</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: '30px', borderRadius: '24px' }}>
                <span style={{ fontSize: 24, color: '#a1a1aa', textTransform: 'uppercase' }}>Momentum</span>
                <span style={{ fontSize: 56, fontWeight: 800, color: '#38bdf8' }}>High</span>
              </div>
            </div>
          </div>

          {/* Footer & QR */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '30px' }}>
            <span style={{ fontSize: 28, color: '#a1a1aa' }}>Scan to reveal your full reading</span>
            
            <div style={{ display: 'flex', padding: '20px', backgroundColor: 'white', borderRadius: '24px' }}>
              {/* Using the data URL encoded SVG */}
              <img src={qrDataUrl} width={250} height={250} style={{ display: 'flex' }} />
            </div>
          </div>
        </div>
      ),
      {
        width: 1080,
        height: 1920,
      }
    );
  } catch (error: any) {
    console.error('Failed to generate OG image:', error);
    return new Response('Failed to generate image', { status: 500 });
  }
}
