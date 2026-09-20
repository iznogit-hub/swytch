'use client';

import Script from 'next/script';

export function MonetagAds() {
  return (
    <>
      {/* Monetag Multi-Tag Script */}
      <Script
        src="https://quge5.com/88/tag.min.js"
        data-zone="283431"
        data-cfasync="false"
        strategy="afterInteractive"
        async
      />
    </>
  );
}
