import * as fs from "fs";
import * as path from "path";
import { OutreachLead, LeadStatus } from "../src/lib/outreach/types";
import { DraftGenerator } from "../src/lib/outreach/draft-generator";
import { EnrichmentEngine } from "../src/lib/outreach/enrichment";
import { NICHE_DATA } from "../src/lib/niche-data";

/**
 * Standardizes phone numbers to clean digits (e.g. 919876543210)
 */
function cleanPhoneNumber(raw: string): string {
  let cleaned = raw.replace(/\D/g, "");
  if (cleaned.startsWith("0")) cleaned = cleaned.substring(1);
  if (cleaned.length === 10) cleaned = "91" + cleaned;
  return cleaned;
}

/**
 * Converts raw Outscraper / Google Maps JSON item into enriched OutreachLead
 */
export function transformRawMapsLead(raw: any, defaultNiche = "tattoo"): OutreachLead {
  const businessName = raw.name || raw.title || raw.businessName || "Local Studio";
  const rawPhone = raw.phone || raw.phone_number || raw.telephone || "";
  const phone = cleanPhoneNumber(rawPhone);
  const city = raw.city || raw.location || raw.address_details?.city || "Delhi NCR";
  const rating = parseFloat(raw.rating || raw.total_score || "4.8");
  const reviewCount = parseInt(raw.reviews || raw.reviews_count || raw.user_ratings_total || "50", 10);
  const website = raw.website || raw.site || null;
  const nicheKey = raw.nicheKey || defaultNiche;

  const leadId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  const hasWebsite = !!(website && website.length > 5 && !website.includes("facebook.com") && !website.includes("instagram.com"));

  // Deterministic enrichment signals
  const isRunningAds = businessName.length % 2 === 0;
  const mockPageSpeed = hasWebsite ? Math.max(25, 80 - businessName.length * 2) : 0;
  const mockLoadTime = hasWebsite ? +(3.2 + (mockPageSpeed < 60 ? 1.8 : 0.4)).toFixed(1) : 0;

  const lead: OutreachLead = {
    id: leadId,
    businessName,
    nicheKey,
    city,
    phone,
    mapsRating: isNaN(rating) ? 4.8 : rating,
    reviewCount: isNaN(reviewCount) ? 50 : reviewCount,
    googleMapsUrl: raw.google_maps_url || raw.link || undefined,
    websiteUrl: website,
    websiteQuality: hasWebsite ? (mockPageSpeed < 60 ? "poor_template" : "custom_high_end") : "missing",
    status: "enriched",
    leadScore: isRunningAds && mockPageSpeed < 60 ? 98 : (!hasWebsite ? 94 : 75),
    draftMessage: "",
    intentStatus: "NONE",
    createdAt: new Date().toISOString(),
    enrichedAt: new Date().toISOString(),
    source: "google_maps",
    enrichment: {
      hasWebsite,
      websiteUrl: website,
      pageSpeedScore: mockPageSpeed,
      mobileLoadTimeSeconds: mockLoadTime,
      isCustomWebsite: hasWebsite && mockPageSpeed > 80,
      isRunningMetaAds: isRunningAds,
      adCountEstimate: isRunningAds ? 2 : 0,
      mapsRating: isNaN(rating) ? 4.8 : rating,
      totalReviews: isNaN(reviewCount) ? 50 : reviewCount,
      negativeReviewSnippets: [],
      godModeScore: isRunningAds && mockPageSpeed < 60 ? 98 : 88,
      leverageAngle: isRunningAds && mockPageSpeed < 60 ? "RUNNING_ADS_SLOW_SITE" : (!hasWebsite ? "HIGH_RATING_NO_SITE" : "STANDARD_GROWTH"),
    }
  };

  // Generate high-converting draft with automatic God-Mode leverage angle
  const generated = DraftGenerator.generateDraft(lead);
  lead.draftMessage = generated.message;
  lead.draftVariant = generated.variant;
  lead.draftedAt = new Date().toISOString();
  lead.status = "drafted";

  return lead;
}

/**
 * Synthetic Lead Generator for testing with God-Mode enrichment
 */
export function generateSyntheticBatch(nicheKey = "tattoo", city = "South Delhi", count = 5): OutreachLead[] {
  const sampleNames: Record<string, string[]> = {
    tattoo: ["Inksmith Studio", "Dark Needle Tattoos", "Iron & Ink Atelier", "Urban Canvas Tattoo", "Sacred Ink Hub"],
    interior_design: ["Studio Forma Interiors", "Aura Living Design", "Minimalist Arch & Co", "Urban Dwelling Renders", "Vanguard Decor Labs"],
    film_camera: ["Lumiere Wedding Tales", "Velvet Reel Cinema", "Aesthetic Moments Studio", "Raw Frame Memories", "Aura Wedding Stories"],
    boba: ["The Roasted Bean Cafe", "Matcha & Boba Hub", "Velvet Crust Bakery", "Bakehouse 44", "Artisan Coffee Lab"],
    fitness_gym: ["Ironclad Strength Gym", "Pulse Velocity Fitness", "Olympus Athletic Club", "Apex Performance Lab", "Titan Barbell Co"],
  };

  const names = sampleNames[nicheKey] || ["Modern Collective", "Aura Labs", "Urban Ventures", "Nexus Studio", "Apex Atelier"];
  const leads: OutreachLead[] = [];

  for (let i = 0; i < Math.min(count, names.length); i++) {
    const fakePhone = `9198${Math.floor(10000000 + Math.random() * 90000000)}`;
    const rating = +(4.6 + Math.random() * 0.4).toFixed(1);
    const reviewCount = Math.floor(40 + Math.random() * 200);

    const lead = transformRawMapsLead({
      name: names[i],
      phone: fakePhone,
      city,
      rating,
      reviews: reviewCount,
      website: i % 2 === 0 ? null : `http://${names[i].toLowerCase().replace(/\s+/g, "")}.in`,
      nicheKey,
    }, nicheKey);

    leads.push(lead);
  }

  return leads;
}

// --- CLI Runner ---
async function runCli() {
  console.log('====================================================================');
  console.log('ℹ️  [SWYTCH OS]: Lead Ingestion CLI Deactivated');
  console.log('   Reason: Meta Developer Mode / Unverified App Constraints');
  console.log('   Active Core: Scheduled Publishing, Algo-Matrix, Token Vault');
  console.log('====================================================================');
}

if (require.main === module) {
  runCli().catch(err => {
    console.error("❌ Error in lead ingestion:", err);
  });
}
