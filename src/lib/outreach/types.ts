export type LeadStatus = 
  | "scraped" 
  | "enriched"
  | "drafted" 
  | "approved" 
  | "queued" 
  | "sent" 
  | "delivered" 
  | "replied" 
  | "rejected" 
  | "failed";

export type InboundIntent = 
  | "NONE" 
  | "DEMO_REQUESTED" 
  | "PRICING_INQUIRY" 
  | "NEEDS_HUMAN" 
  | "NOT_INTERESTED" 
  | "CONVERTED"
  | "PAYMENT_INITIATED";

export type LeverageAngle = 
  | "RUNNING_ADS_SLOW_SITE" 
  | "HIGH_RATING_NO_SITE" 
  | "REPUTATION_RISK" 
  | "STANDARD_GROWTH";

export interface EnrichedSignals {
  // Website & Performance Signals
  hasWebsite: boolean;
  websiteUrl: string | null;
  pageSpeedScore?: number; // 0 - 100
  mobileLoadTimeSeconds?: number;
  isCustomWebsite: boolean;
  techStackDetected?: string[];

  // Meta Ads Signals
  isRunningMetaAds: boolean;
  adCountEstimate?: number;
  adPlatforms?: string[]; // ["instagram", "facebook"]

  // Google Maps Reputation & Pain Points
  mapsRating: number;
  totalReviews: number;
  negativeReviewSnippets: string[];
  extractedPainPoint?: string;

  // Composite God-Mode Score (0 - 100)
  godModeScore: number;
  leverageAngle: LeverageAngle;
}

export interface OutreachLead {
  id: string;
  tenantId?: string;          // Multi-tenant SaaS isolation key
  businessName: string;
  nicheKey: string;           // Corresponds to NICHE_DATA keys (e.g. "tattoo", "interior_design", "boba")
  categoryLabel?: string;     // Friendly category name
  city: string;               // e.g. "South Delhi", "Bandra, Mumbai", "Koramangala, Bengaluru"
  phone: string;              // Standardized phone e.g. "+919876543210" or "919876543210"
  igHandle?: string;          // Optional IG handle e.g. "@inkcraft.delhi"
  mapsRating?: number;        // e.g. 4.9
  reviewCount?: number;       // e.g. 142
  googleMapsUrl?: string;     // URL on Google Maps
  websiteUrl?: string | null; // Existing website if any
  websiteQuality?: "missing" | "poor_template" | "custom_high_end";
  
  // God-Mode Enrichment Signals
  enrichment?: EnrichedSignals;

  // Pipeline & Lifecycle
  status: LeadStatus;
  leadScore: number;          // 0 - 100 prioritization score
  draftMessage: string;
  draftVariant?: "direct_hook" | "growth_pack" | "conversational" | "god_mode_ads" | "god_mode_speed";
  
  // Dispatch & Timestamps
  createdAt: string;
  enrichedAt?: string;
  draftedAt?: string;
  approvedAt?: string;
  scheduledSendAt?: string;
  sentAt?: string;
  lastReplyAt?: string;
  
  // Inbound Intent & Autonomous LLM State
  intentStatus: InboundIntent;
  lastReplyText?: string;
  conversationHistory?: Array<{
    sender: "bot" | "lead" | "human_admin" | "llm_closer";
    text: string;
    timestamp: string;
  }>;

  // Metadata
  tags?: string[];
  notes?: string;
  source: "google_maps" | "instagram" | "manual_csv" | "synthetic" | "community_radar";
}

export interface NicheOutreachConfig {
  key: string;
  label: string;
  painPoints: string[];
  growthPackFeatures: string[];
  socialProofSnippet: string;
  offerAngle: string;
  demoPath: string; // e.g. "/niche/tattoo"
}

// ─── MULTI-TENANT SAAS SCHEMAS ───
export type SaaSTier = "starter_trial" | "growth_saas_2999" | "scale_agency_9999" | "founder_override";

export interface TenantOrganization {
  id: string;
  name: string;
  ownerEmail: string;
  phone: string;
  tier: SaaSTier;
  status: "active" | "past_due" | "cancelled";
  monthlyQuota: number;       // e.g. 1000 messages / mo
  usedQuotaThisMonth: number;
  whatsappSession: {
    status: "DISCONNECTED" | "SCAN_QR" | "ONLINE" | "RESTRICTED";
    connectedPhone?: string;
    lastPing?: string;
    proxyEndpoint?: string;
  };
  createdAt: string;
}
