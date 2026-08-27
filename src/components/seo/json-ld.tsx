import React from "react";

export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Exorrhiza by Loyalties Space",
    url: "https://loyalties.space",
    logo: "https://loyalties.space/favicon.ico",
    description:
      "Autonomous Local Business Intelligence OS and Growth Engines for High-Growth Local Businesses.",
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