import React from "react";

export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Swytch OS by Loyalties Space",
    url: "https://loyalties.space",
    logo: "https://loyalties.space/favicon.ico",
    description:
      "Enterprise Distribution OS: Unified Collab Reels, Automated Comment-to-DM, Meta AI Brain, and WhatsApp UPI Commerce.",
    sameAs: [
      "https://twitter.com/loyalties_space",
    ],
    founders: [
      {
        "@type": "Person",
        name: "Amber",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}