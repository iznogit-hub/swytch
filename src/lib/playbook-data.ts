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
  badgeLabel?: string;
}

// --- 3. ALL 20 METADATA PLAYBOOKS ---
export const ALL_PLAYBOOKS: PlaybookMeta[] = [
  // ─── SOCIAL GROWTH & CREATOR ───
  {
    id: "instagram-algorithm-hacker",
    title: "Instagram Algorithm Secrets",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (1).jpg",
    description: "Learn how the Instagram algorithm works. Viral Reel hooks, audio trends, and how to reach 100k followers fast.",
    accent: "text-rose-400"
  },
  {
    id: "youtube-shorts-domination",
    title: "YouTube Shorts Growth",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (2).jpg",
    description: "Grow faceless YouTube Shorts channels with viral scripts, fast editing tricks, and earn monthly income.",
    accent: "text-red-400"
  },
  {
    id: "meme-marketing-agency",
    title: "Meme Page Business",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (3).jpg",
    description: "Earn money from meme pages. Build high-engagement theme pages and get paid brand sponsorships.",
    accent: "text-amber-400"
  },
  {
    id: "micro-influencer-blueprint",
    title: "Micro-Influencer Brand Deals",
    category: "Social Growth",
    price: 49,
    imageSrc: "/images/playbooks/thumb (4).jpg",
    description: "How creators with under 10k followers can get paid ₹10,000–₹50,000 brand sponsorships without any agency.",
    accent: "text-purple-400"
  },

  // ─── LOCAL BUSINESS B2B & RETAINERS ───
  {
    id: "local-cafe-loyalties",
    title: "Cafe WhatsApp Loyalty Program",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (5).jpg",
    description: "Set up WhatsApp digital loyalty cards for local cafes and restaurants, and charge ₹5,000–₹15,000 every month.",
    accent: "text-emerald-400"
  },
  {
    id: "google-maps-dominator",
    title: "Google Maps #1 Ranking",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (6).jpg",
    description: "Rank local shops #1 on Google Maps in 14 days and charge ₹15,000+ per business.",
    accent: "text-blue-400"
  },
  {
    id: "swiggy-zomato-optimizer",
    title: "Swiggy & Zomato Ranking Booster",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (7).jpg",
    description: "Audit and improve restaurant listings on Swiggy & Zomato to get more orders with less ad spend.",
    accent: "text-orange-400"
  },
  {
    id: "whatsapp-broadcast-marketing",
    title: "WhatsApp Marketing for Shops",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (8).jpg",
    description: "Build 98% open-rate WhatsApp broadcast lists for retail shops, salons, and gym studios.",
    accent: "text-teal-400"
  },
  {
    id: "qr-code-promo-hustle",
    title: "Smart Table QR Codes for Restaurants",
    category: "Local Business",
    price: 49,
    imageSrc: "/images/playbooks/thumb (9).jpg",
    description: "Design and install digital QR menus on cafe tables to collect customer numbers and earn quick upfront money.",
    accent: "text-cyan-400"
  },

  // ─── AFFILIATE & ARBITRAGE ───
  {
    id: "app-review-hacker",
    title: "App Review & Affiliate Videos",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (10).jpg",
    description: "Earn ₹30,000–₹50,000/month by posting short app review videos with your referral / affiliate links.",
    accent: "text-indigo-400"
  },
  {
    id: "stealth-affiliate-marketing",
    title: "Software Affiliate Commissions",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (11).jpg",
    description: "Get steady passive income in dollars by recommending international business software with zero ad spend.",
    accent: "text-emerald-400"
  },
  {
    id: "telegram-deals-empire",
    title: "Telegram Shopping Deals Channel",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (12).jpg",
    description: "Automate Amazon & Flipkart flash sale channels that bring you 24/7 passive affiliate earnings on every order.",
    accent: "text-sky-400"
  },
  {
    id: "theme-page-flipper",
    title: "Instagram Page Flipping",
    category: "Affiliate & Arbitrage",
    price: 49,
    imageSrc: "/images/playbooks/thumb (13).jpg",
    description: "Buy small social media pages, grow them quickly using viral techniques, and resell them for 3x profit in 60 days.",
    accent: "text-amber-400"
  },

  // ─── FREELANCE, COPYWRITING & OUTREACH ───
  {
    id: "cold-dm-lead-gen",
    title: "Cold DM Client Closer",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (14).jpg",
    description: "Proven message scripts to reach out and close international clients for video editing, design, and web development.",
    accent: "text-blue-400",
    badgeLabel: "Developer Sandbox (Internal Mode)"
  },
  {
    id: "influencer-dm-closer",
    title: "Creator DM Outreach",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (15).jpg",
    description: "How to message top creators directly and get hired as their personal video editor or thumbnail designer.",
    accent: "text-purple-400",
    badgeLabel: "Developer Sandbox (Internal Mode)"
  },
  {
    id: "viral-linkedin-storytelling",
    title: "LinkedIn Storytelling for Freelancers",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (16).jpg",
    description: "Write engaging personal stories on LinkedIn to get high-paying corporate consulting and freelance clients.",
    accent: "text-indigo-400"
  },
  {
    id: "ghostwriter-for-founders",
    title: "Ghostwriting for CEOs & Founders",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (17).jpg",
    description: "Write posts and articles for startup founders on Twitter (X) and LinkedIn for ₹50,000+ monthly retainers.",
    accent: "text-rose-400"
  },
  {
    id: "resume-portfolio-glowup",
    title: "Portfolio & Resume Makeover",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (18).jpg",
    description: "Build a high-converting digital portfolio with real case studies to stand out and charge higher freelance rates.",
    accent: "text-emerald-400"
  },
  {
    id: "event-promo-agent",
    title: "Event & College Fest Marketer",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (19).jpg",
    description: "Partner with local clubs, colleges, and festivals to sell tickets through online marketing and take a 20% commission.",
    accent: "text-amber-400"
  },
  {
    id: "discord-launch-marketer",
    title: "Community Growth Specialist",
    category: "Freelance & Outreach",
    price: 49,
    imageSrc: "/images/playbooks/thumb (20).jpg",
    description: "Build, manage, and engage active online communities from zero to 10,000+ active members.",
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