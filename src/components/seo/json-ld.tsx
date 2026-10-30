import React from "react";

export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Loyalties Space",
    url: "https://www.loyalties.space",
    logo: "https://www.loyalties.space/favicon.ico",
    description:
      "The marketing agency and comic universe for book authors. Letters, the retail desk, and the launch.",
    sameAs: [
      "https://twitter.com/loyaltiesspace",
    ],
    founders: [
      {
        "@type": "Person",
        name: "Izno",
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