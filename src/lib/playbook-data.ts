// --- 1. IMPORT ALL 20 INDIVIDUAL PLAYBOOKS ---
import { igBlueprintModules } from "./playbooks/ig-blueprint";
import { mapsDominatorModules } from "./playbooks/google-maps-dominator";
import { telegramDealsModules } from "./playbooks/telegram-deals-empire";
import { microInfluencerModules } from "./playbooks/micro-influencer-blueprint";
import { ghostwriterModules } from "./playbooks/ghostwriter-for-founders";
import { resumeGlowupModules } from "./playbooks/resume-portfolio-glowup";
import { coldDMModules } from "./playbooks/cold-dm-lead-gen";
import { eventPromoModules } from "./playbooks/event-promo-agent";
import { discordLaunchModules } from "./playbooks/discord-launch-marketer";
import { youtubeShortsDominationModules } from "./playbooks/youtube-shorts-domination";
import { memeMarketingAgencyModules } from "./playbooks/meme-marketing-agency";
import { cafeLoyaltiesModules } from "./playbooks/local-cafe-loyalties";
import { swiggyZomatoOptimizerModules } from "./playbooks/swiggy-zomato-optimizer";
import { whatsappBroadcastMarketingModules } from "./playbooks/whatsapp-broadcast-marketing";
import { qrCodePromoHustleModules } from "./playbooks/qr-code-promo-hustle";
import { stealthAffiliateModules } from "./playbooks/stealth-affiliate-marketing";
import { themePageFlipperModules } from "./playbooks/theme-page-flipper";
import { appReviewHackerModules } from "./playbooks/app-review-hacker";
import { influencerDmCloserModules } from "./playbooks/influencer-dm-closer";
import { viralLinkedInStorytellingModules } from "./playbooks/viral-linkedin-storytelling";

// --- 2. DEFINE CORE TYPES ---
export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  correctAnswer: "A" | "B" | "C";
  points: number;
  reveal: string;
}

export type ExecutionActionType = 
  | "LAUNCH_SPINTAX_OUTREACH"
  | "TRIGGER_GOOGLE_MAPS_SCRAPER"
  | "DEPLOY_LOYALTY_PROGRAM"
  | "GENERATE_REVIEW_SHIELD"
  | "LAUNCH_COMMUNITY_RADAR"
  | "DISPATCH_INFLUENCER_DM"
  | "AUDIT_PAGESPEED_LEAD";

export interface PlaybookExecutionAction {
  id: string;
  actionType: ExecutionActionType;
  title: string;
  description: string;
  buttonLabel: string;
  badgeLabel?: string;
  targetNiche?: string;
  targetCity?: string;
  targetRoute?: string; // e.g. "/overseer" or "/niche/tattoo/demo"
  actionPayload: {
    spintaxTemplate?: string;
    prefilledQuery?: string;
    targetTier?: "starter_pack" | "growth_pack" | "scale_pack";
    growthEngineKey?: "review_shield" | "missed_call" | "loyalty_card" | "referral_engine" | "reactivator";
    defaultTokens?: Record<string, string>;
  };
}

export interface PlaybookModule {
  id: string;
  title: string;
  level: number;
  questions: QuizQuestion[];
  executionAction?: PlaybookExecutionAction; // 🚀 Live Execution Action Hook
}

export interface PlaybookMeta {
  id: string;
  title: string;
  category: "Social Growth" | "Local Business" | "Affiliate & Arbitrage" | "Freelance & Outreach";
  price: number;
  imageSrc: string;
  description: string;
  accent: string;
}

// --- 3. ALL 20 METADATA PLAYBOOKS ---
export const ALL_PLAYBOOKS: PlaybookMeta[] = [
  // ─── SOCIAL GROWTH & CREATOR ───
  {
    id: "instagram-algorithm-hacker",
    title: "Instagram Algorithm Hacker",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (1).jpg",
    description: "Crack the latest Instagram algorithm. Reels retention secrets, hashtag hacks, and 100k follower growth blueprint.",
    accent: "text-rose-400"
  },
  {
    id: "youtube-shorts-domination",
    title: "YouTube Shorts Domination",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (2).jpg",
    description: "Rapidly scale faceless YouTube Shorts channels with viral hooks, scripting frameworks, and monetization loops.",
    accent: "text-red-400"
  },
  {
    id: "meme-marketing-agency",
    title: "Meme Marketing Agency",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (3).jpg",
    description: "Turn meme culture into cash. Build high-engagement niche pages and close brand sponsorships.",
    accent: "text-amber-400"
  },
  {
    id: "micro-influencer-blueprint",
    title: "Micro-Influencer Blueprint",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (4).jpg",
    description: "How creators with under 10k followers sign 4-figure brand partnerships without an agency.",
    accent: "text-purple-400"
  },

  // ─── LOCAL BUSINESS B2B & RETAINERS ───
  {
    id: "local-cafe-loyalties",
    title: "Local Cafe SaaS Setup",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (5).jpg",
    description: "Set up WhatsApp loyalty cards for local cafes and restaurants, securing recurring monthly retainers.",
    accent: "text-emerald-400"
  },
  {
    id: "google-maps-dominator",
    title: "Google Maps Dominator",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (6).jpg",
    description: "Rank local businesses #1 on Google Maps in 14 days and charge ₹15,000+ per client.",
    accent: "text-blue-400"
  },
  {
    id: "swiggy-zomato-optimizer",
    title: "Swiggy & Zomato Optimizer",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (7).jpg",
    description: "Audit and optimize cloud kitchen listings for higher CTR, lower ad-spend, and more orders.",
    accent: "text-orange-400"
  },
  {
    id: "whatsapp-broadcast-marketing",
    title: "WhatsApp Broadcast Engine",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (8).jpg",
    description: "Build 98% open-rate WhatsApp marketing pipelines for retail stores and gym studios.",
    accent: "text-teal-400"
  },
  {
    id: "qr-code-promo-hustle",
    title: "QR Code Promo Hustle",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (9).jpg",
    description: "Design and install trackable smart QR tables for restaurants and salons for easy upfront cash.",
    accent: "text-cyan-400"
  },

  // ─── AFFILIATE & ARBITRAGE ───
  {
    id: "app-review-hacker",
    title: "App Review Hacker",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (10).jpg",
    description: "Generate ₹30,000–₹50,000/month by publishing short-form app breakdown videos with affiliate links.",
    accent: "text-indigo-400"
  },
  {
    id: "stealth-affiliate-marketing",
    title: "Stealth Affiliate Systems",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (11).jpg",
    description: "Drive high-converting buyer traffic to international SaaS affiliate programs with zero ad spend.",
    accent: "text-emerald-400"
  },
  {
    id: "telegram-deals-empire",
    title: "Telegram Deals Empire",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (12).jpg",
    description: "Automate Amazon and Flipkart flash sale channels that churn out 24/7 passive affiliate payouts.",
    accent: "text-sky-400"
  },
  {
    id: "theme-page-flipper",
    title: "Theme Page Flipper",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (13).jpg",
    description: "Buy undervalued social pages, apply growth protocols, and flip them for 3x profit in 60 days.",
    accent: "text-amber-400"
  },

  // ─── FREELANCE, COPYWRITING & OUTREACH ───
  {
    id: "cold-dm-lead-gen",
    title: "Cold DM Mastery & Closer",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (14).jpg",
    description: "Proven outbound message scripts that close international high-ticket editing and design clients.",
    accent: "text-blue-400"
  },
  {
    id: "influencer-dm-closer",
    title: "Influencer DM Closer",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (15).jpg",
    description: "How to reach directly into verified creators' inboxes and close high-paying editor contracts.",
    accent: "text-purple-400"
  },
  {
    id: "viral-linkedin-storytelling",
    title: "Viral LinkedIn Storytelling",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (16).jpg",
    description: "Format high-hook personal stories on LinkedIn to land inbound B2B consulting gigs.",
    accent: "text-indigo-400"
  },
  {
    id: "ghostwriter-for-founders",
    title: "Ghostwriting for Founders",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (17).jpg",
    description: "Package your writing skills into ₹50,000/mo retainer deals writing X & LinkedIn threads for tech CEOs.",
    accent: "text-rose-400"
  },
  {
    id: "resume-portfolio-glowup",
    title: "Portfolio & Resume Glowup",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (18).jpg",
    description: "Position yourself as the top 1% talent with interactive case studies and social proof.",
    accent: "text-emerald-400"
  },
  {
    id: "event-promo-agent",
    title: "Event Promotion Agent",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (19).jpg",
    description: "Partner with local clubs, colleges, and festivals to pack crowds using digital marketing and take 20% cut.",
    accent: "text-amber-400"
  },
  {
    id: "discord-launch-marketer",
    title: "Discord Launch Marketer",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (20).jpg",
    description: "Build, moderate, and hype web3 / gaming communities from zero to 10,000 active members.",
    accent: "text-cyan-400"
  },
];

// --- 4. EXPORT CONSOLIDATED MODULES DATABASE ---
export const PLAYBOOK_DATA: Record<string, { modules: PlaybookModule[] }> = {
  "instagram-algorithm-hacker": { modules: igBlueprintModules },
  "youtube-shorts-domination": { modules: youtubeShortsDominationModules },
  "meme-marketing-agency": { modules: memeMarketingAgencyModules },
  "micro-influencer-blueprint": { modules: microInfluencerModules },
  "local-cafe-loyalties": { modules: cafeLoyaltiesModules },
  "google-maps-dominator": { modules: mapsDominatorModules },
  "swiggy-zomato-optimizer": { modules: swiggyZomatoOptimizerModules },
  "whatsapp-broadcast-marketing": { modules: whatsappBroadcastMarketingModules },
  "qr-code-promo-hustle": { modules: qrCodePromoHustleModules },
  "stealth-affiliate-marketing": { modules: stealthAffiliateModules },
  "telegram-deals-empire": { modules: telegramDealsModules },
  "theme-page-flipper": { modules: themePageFlipperModules },
  "app-review-hacker": { modules: appReviewHackerModules },
  "influencer-dm-closer": { modules: influencerDmCloserModules },
  "viral-linkedin-storytelling": { modules: viralLinkedInStorytellingModules },
  "ghostwriter-for-founders": { modules: ghostwriterModules },
  "resume-portfolio-glowup": { modules: resumeGlowupModules },
  "cold-dm-lead-gen": { modules: coldDMModules },
  "event-promo-agent": { modules: eventPromoModules },
  "discord-launch-marketer": { modules: discordLaunchModules },
};