'use client';

import Script from 'next/script';

export function MonetagAds() {
  return (
    <>
      {/* Monetag Global Ad Script for Zone 11844323 */}
      <Script
        src="https://3nbf4.com/pfe/current/tag.min.js?z=11844323"
        data-cfasync="false"
        strategy="afterInteractive"
        async
      />
    </>
  );
}
