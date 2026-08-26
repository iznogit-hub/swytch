import { NicheOutreachConfig } from "./types";

/**
 * High-converting Niche Hooks & Value Propositions
 * Mapped to the 26 niches in `src/lib/niche-data.tsx`
 */
export const NICHE_OUTREACH_HOOKS: Record<string, NicheOutreachConfig> = {
  tattoo: {
    key: "tattoo",
    label: "Tattoo Studio & Artists",
    painPoints: [
      "losing clients who browse on Google Maps but can't see an instant flash sheet catalog",
      "answering repetitive 'rate kya hai' DMs manually instead of taking direct consultation deposits",
      "losing local footfall to studios with better Google Maps SEO and structured reviews"
    ],
    growthPackFeatures: [
      "Interactive flash sheet & artist showcase",
      "Direct Google Maps #1 Local SEO ranking",
      "0% commission consultation booking with instant UPI deposit",
      "Automated aftercare guides sent to clients on WhatsApp"
    ],
    socialProofSnippet: "studios in Delhi & Mumbai saw a 3x jump in pre-booked slots",
    offerAngle: "Google Maps #1 ranking + 0% UPI direct consultation booking",
    demoPath: "/niche/tattoo",
  },
  interior_design: {
    key: "interior_design",
    label: "Interior Designers & Architects",
    painPoints: [
      "sending 50MB PDF brochures on WhatsApp that clients never download",
      "not having an interactive Before/After slider to showcase 3D renders and site transformations",
      "losing high-budget turnkey projects because standard Instagram profiles lack luxury credibility"
    ],
    growthPackFeatures: [
      "High-impact Before/After 3D render sliders",
      "Interactive project case studies & material catalog",
      "Direct consultation booking funnel with site visit scheduler",
      "Google Maps local dominance for premium residential inquiries"
    ],
    socialProofSnippet: "top architectural studios in Delhi NCR & Bandra closed ₹15L+ turnkey projects",
    offerAngle: "Luxury Before/After project portfolio + Google Maps #1 visibility",
    demoPath: "/niche/interior_design",
  },
  film_camera: {
    key: "film_camera",
    label: "Wedding & Event Photographers",
    painPoints: [
      "sharing Google Drive links that look amateurish to luxury wedding clients",
      "spending hours manually answering package rate inquiries on Instagram",
      "losing wedding bookings because the portfolio doesn't load instantly on mobile"
    ],
    growthPackFeatures: [
      "Cinematic 4K full-bleed video hero & pre-wedding gallery",
      "Interactive package pricing calculator with instant date availability",
      "Direct WhatsApp booking with zero platform commission",
      "Client testimonial wall with integrated Google reviews"
    ],
    socialProofSnippet: "wedding cinematographers closed entire season bookings 40% faster",
    offerAngle: "Cinematic mobile-first portfolio + instant package booking",
    demoPath: "/niche/film_camera",
  },
  boba: {
    key: "boba",
    label: "Cafes & Cloud Kitchens",
    painPoints: [
      "losing 25-30% on every order to Zomato/Swiggy commissions",
      "having no direct customer database to run repeat weekend offers",
      "relying on physical paper menus that customers can't browse before visiting"
    ],
    growthPackFeatures: [
      "QR Digital Menu with instant direct UPI ordering (0% commission)",
      "Automated WhatsApp order sync straight to your kitchen counter",
      "Google Maps local SEO to capture 'cafe near me' weekend searches",
      "Direct customer remarketing setup for festive offers"
    ],
    socialProofSnippet: "local cafes saved ₹35,000+ monthly on aggregator commissions",
    offerAngle: "Direct QR digital ordering with 0% commission + WhatsApp sync",
    demoPath: "/niche/boba",
  },
  fitness_gym: {
    key: "fitness_gym",
    label: "Gyms & Fitness Studios",
    painPoints: [
      "relying only on walk-ins instead of capturing high-intent local searchers on Google",
      "manual tracking of membership renewals and PT session slots on paper registers",
      "no visual transformation gallery to convince hesitant walk-in leads"
    ],
    growthPackFeatures: [
      "Dynamic transformation sliders (Before/After client results)",
      "Direct UPI membership checkout with automatic WhatsApp receipt",
      "Local Google Maps #1 rank optimization",
      "Trainer profile highlights with personal training booking slots"
    ],
    socialProofSnippet: "fitness studios doubled their quarterly membership walk-ins",
    offerAngle: "Local SEO dominance + automated membership funnel",
    demoPath: "/niche/fitness_gym",
  },
  streetwear: {
    key: "streetwear",
    label: "Streetwear & Clothing Drops",
    painPoints: [
      "managing orders through messy Instagram DMs and payment screenshots",
      "paying 2-3% + monthly Shopify platform charges for basic clothing drops",
      "losing hype during limited drops due to slow, generic website templates"
    ],
    growthPackFeatures: [
      "Live drop countdown timer with instant password-protected presale",
      "Full-bleed lookbook carousel optimized for mobile Gen-Z buyers",
      "Direct zero-fee UPI checkout with automated order confirmation",
      "Dynamic size recommendation guide"
    ],
    socialProofSnippet: "independent clothing labels sold out 500+ unit drops in under 3 hours",
    offerAngle: "High-octane drop storefront + direct UPI checkout without Shopify fees",
    demoPath: "/niche/streetwear",
  },
  sneaker_custom: {
    key: "sneaker_custom",
    label: "Custom Sneakers & Hype Art",
    painPoints: [
      "quoting custom sneaker prices back-and-forth over 20 DM messages",
      "struggling to showcase fine hand-painted details on Instagram's compressed images",
      "losing clients who want a clear breakdown of restoration vs customization costs"
    ],
    growthPackFeatures: [
      "Ultra high-res interactive Before/After restoration & custom sliders",
      "Custom quote configurator (base shoe + design complexity selection)",
      "Direct WhatsApp lead sync with design brief attachments",
      "Google Maps local SEO for sneakerheads searching in your city"
    ],
    socialProofSnippet: "custom sneaker artists increased average order value from ₹4k to ₹11k",
    offerAngle: "Interactive Before/After showcase + custom quote generator",
    demoPath: "/niche/sneaker_custom",
  },
  tooth_gem: {
    key: "tooth_gem",
    label: "Tooth Gems & Nail Studio",
    painPoints: [
      "client no-shows because bookings are made verbally without advance token deposits",
      "no aesthetic menu showing all crystal styles, metals, and composite options",
      "competing with generic salons because your high-end niche isn't indexed on Google"
    ],
    growthPackFeatures: [
      "Liquid chrome dark-aesthetic mobile portfolio",
      "Service menu with token advance booking via direct UPI",
      "Hygiene and certification badge display",
      "Google Maps local ranking for tooth gems & luxury nail art"
    ],
    socialProofSnippet: "aesthetic studios cut appointment no-shows down to zero",
    offerAngle: "Aesthetic booking portal + token deposit gateway",
    demoPath: "/niche/tooth_gem",
  },
  travel_agency: {
    key: "travel_agency",
    label: "Travel & Tour Operators",
    painPoints: [
      "sending messy unformatted PDF itineraries that look generic",
      "missing out on travelers searching for curated customized group tours in your city",
      "handling payments across different accounts without a clean booking gateway"
    ],
    growthPackFeatures: [
      "Interactive day-wise itinerary showcase with downloadable PDF brochures",
      "Fixed group departure countdown timers & seat availability counters",
      "Direct WhatsApp inquiry funnel with lead capture",
      "Google Maps local ranking for domestic & international tour packages"
    ],
    socialProofSnippet: "tour organizers filled upcoming group trips 2x faster",
    offerAngle: "Interactive itinerary portal + direct WhatsApp booking funnel",
    demoPath: "/niche/travel_agency",
  },
  cleaning_pest: {
    key: "cleaning_pest",
    label: "Cleaning & Maintenance Services",
    painPoints: [
      "wasting 15 minutes explaining pricing per BHK on every phone call",
      "losing local apartment inquiries to Urban Company because they have instant online booking",
      "no verified review badges visible when prospective clients search on Google"
    ],
    growthPackFeatures: [
      "Instant BHK / Sqft cost calculator widget",
      "Direct slot booking with location pincode validation",
      "Google Maps #1 ranking optimization",
      "WhatsApp automated quote generator"
    ],
    socialProofSnippet: "home service companies increased their daily scheduled jobs by 45%",
    offerAngle: "Instant price calculator widget + Google Maps top ranking",
    demoPath: "/niche/cleaning_pest",
  },
  coaching_edtech: {
    key: "coaching_edtech",
    label: "Coaching Institutes & EdTech",
    painPoints: [
      "students and parents unable to find batch schedules and demo lecture videos online",
      "collecting monthly tuition fees manually through chaotic UPI screenshots",
      "losing student enrollments to national edtech brands"
    ],
    growthPackFeatures: [
      "Upcoming batch schedule with demo lecture video embeds",
      "Free downloadable mock test papers & syllabus PDFs",
      "Direct fee payment gateway with automated student fee receipts",
      "Google Maps #1 local ranking for competitive exam coaching"
    ],
    socialProofSnippet: "local institutes scaled admissions by 80+ students in one admission cycle",
    offerAngle: "Batch schedule portal + automated fee collection & demo video hub",
    demoPath: "/niche/coaching_edtech",
  },
  b2b_manufacturer: {
    key: "b2b_manufacturer",
    label: "B2B Manufacturers & Exporters",
    painPoints: [
      "relying on Indiamart leads that are shared with 10 competitors simultaneously",
      "having an outdated 2012-era website that turns away international buyers",
      "no structured RFQ (Request for Quote) system for custom specs and bulk inquiries"
    ],
    growthPackFeatures: [
      "Modern industrial product catalog with downloadable technical specs",
      "Custom RFQ specification builder with instant WhatsApp alert to your sales team",
      "ISO certification and export compliance trust badges",
      "Global search engine indexing for high-volume B2B buyer keywords"
    ],
    socialProofSnippet: "manufacturers closed direct export inquiries without intermediary commissions",
    offerAngle: "Direct B2B RFQ engine + ISO-grade international product catalog",
    demoPath: "/niche/b2b_manufacturer",
  }
};

/**
 * Fallback config for niches not explicitly defined in the map.
 */
export const DEFAULT_NICHE_HOOK: NicheOutreachConfig = {
  key: "general",
  label: "High-Growth Local Business",
  painPoints: [
    "losing high-intent customers searching on Google Maps to local competitors",
    "wasting hours manually answering repetitive inquiry messages on WhatsApp",
    "having no direct digital catalog with zero-commission UPI payments"
  ],
  growthPackFeatures: [
    "Google Maps #1 local SEO ranking",
    "High-speed modern website with product/service catalog",
    "Direct UPI checkout with 0% platform fees",
    "Automated WhatsApp inquiry and follow-up sync"
  ],
  socialProofSnippet: "businesses in your sector saw a 2.5x increase in qualified direct inquiries",
  offerAngle: "Google Maps #1 ranking + high-speed digital catalog & direct UPI",
  demoPath: "/",
};

export function getNicheHook(nicheKey: string): NicheOutreachConfig {
  return NICHE_OUTREACH_HOOKS[nicheKey] || DEFAULT_NICHE_HOOK;
}
