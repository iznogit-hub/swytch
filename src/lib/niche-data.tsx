import { 
    PenTool, Search, Share2, Target, Mail, 
    Video, Globe, Megaphone, Activity, Zap, 
    ShieldCheck, Sparkles, FileText, CheckSquare, 
    Settings, BarChart, Link as LinkIcon, Image as ImageIcon,
    Smartphone, LayoutGrid, Radio, Cpu, Briefcase, Dumbbell, Gamepad2,
    Lock, MousePointer2, Clock, Coins, ChevronRight
} from "lucide-react";

export type TaskStatus = "pending" | "active" | "completed";

// 🛡️ Safe Task interface for Firestore (no Symbols)
export interface Task {
  id: string;
  title: string;
  description: string;
  iconId: string; // Changed from 'icon' to 'iconId' for Firestore safety
  status: TaskStatus;
  proofUrl?: string; 
}

export interface MarketingPackage {
  id: string;
  name: string;
  category: "Branding" | "SEO" | "Social Media" | "Lead Gen" | "PR & Authority";
  costCR: number;
  estimatedHours: number;
  description: string;
  features: string[];
  imageSrc: string;
  tasks: Task[];
}

// 🛡️ Helper to re-attach icons on the frontend
export const getIconById = (id: string) => {
  const icons: Record<string, any> = {
    PenTool, Search, Share2, Target, Mail, Video, Globe, Megaphone, 
    Activity, Zap, ShieldCheck, Sparkles, FileText, CheckSquare, 
    Settings, BarChart, LinkIcon, ImageIcon, Smartphone, LayoutGrid, Radio,
    Cpu, Briefcase, Dumbbell, Gamepad2, Lock, MousePointer2, Clock, Coins
  };
  return icons[id] || Activity;
};

// 🔴 THE ARSENAL (Marketing Payloads)
export const CAMPAIGN_PACKAGES: Record<string, MarketingPackage> = {

  "pkg-brand-kickstart": {
    id: "pkg-brand-kickstart",
    name: "Brand Identity Kickstart",
    category: "Branding",
    costCR: 30,
    estimatedHours: 2,
    description: "Establish a cohesive visual identity across all digital touchpoints instantly.",
    imageSrc: "/images/sectors/fashion.jpg",
    features: ["Custom Logo & Favicon", "Social Media Banners", "Color & Typography Profile"],
    tasks: [
      { id: "brnd_1", title: "Palette Extraction", description: "Finalize hex codes and typography based on initial intel.", iconId: "Activity", status: "pending" },
      { id: "brnd_2", title: "Logo Generation", description: "Design primary and secondary logo marks (Light/Dark mode).", iconId: "PenTool", status: "pending" },
      { id: "brnd_3", title: "Asset Formatting", description: "Export SVG, PNG, and Favicon icon sets.", iconId: "Settings", status: "pending" },
      { id: "brnd_4", title: "Banner Architecture", description: "Design and size cover headers for LinkedIn, YouTube, and X.", iconId: "ImageIcon", status: "pending" },
      { id: "brnd_5", title: "Drive Delivery", description: "Compile all assets into a secure client download folder.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-media-kit": {
    id: "pkg-media-kit",
    name: "Creator Media Kit",
    category: "Branding",
    costCR: 50,
    estimatedHours: 3,
    description: "A high-end, 3-page digital portfolio to secure sponsorships and brand deals.",
    imageSrc: "/images/profile-bg.jpg",
    features: ["3-Page PDF Design", "Audience Demographics", "Rate Card Formatting"],
    tasks: [
      { id: "mk_1", title: "Data Ingestion", description: "Gather follower stats, engagement rates, and past brand deals.", iconId: "Activity", status: "pending" },
      { id: "mk_2", title: "Cover Design", description: "Create high-impact visual cover page highlighting the creator.", iconId: "PenTool", status: "pending" },
      { id: "mk_3", title: "Demographics Layout", description: "Visualize audience age, location, and gender splits.", iconId: "BarChart", status: "pending" },
      { id: "mk_4", title: "Rate Card Engineering", description: "Structure pricing tiers for Reels, Stories, and YouTube integrations.", iconId: "FileText", status: "pending" },
      { id: "mk_5", title: "PDF Export", description: "Finalize compression and deliver interactive PDF.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-social-grid": {
    id: "pkg-social-grid",
    name: "Social Grid Architecture",
    category: "Social Media",
    costCR: 100,
    estimatedHours: 5,
    description: "Completely overhaul your Instagram/TikTok profile to look like an industry leader.",
    imageSrc: "/images/sectors/tokyo.jpg",
    features: ["Bio & Link Optimization", "Custom Highlight Covers", "9-Post Foundation Grid"],
    tasks: [
      { id: "soc_1", title: "Bio Engineering", description: "Rewrite profile bio for maximum conversion and searchability.", iconId: "PenTool", status: "pending" },
      { id: "soc_2", title: "Link Routing", description: "Connect profile link directly to the new Loyalties domain funnel.", iconId: "LinkIcon", status: "pending" },
      { id: "soc_3", title: "Highlight Generation", description: "Design 5 custom, branded covers for Instagram Story highlights.", iconId: "ImageIcon", status: "pending" },
      { id: "soc_4", title: "Grid Curation", description: "Design 9 cohesive, branded image posts to establish profile authority.", iconId: "LayoutGrid", status: "pending" },
      { id: "soc_5", title: "Caption Architecture", description: "Write SEO-optimized captions and hashtag blocks for the 9 posts.", iconId: "FileText", status: "pending" },
      { id: "soc_6", title: "Asset Delivery", description: "Deliver Grid assets and deployment instructions.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-content-matrix": {
    id: "pkg-content-matrix",
    name: "Viral Content Matrix",
    category: "Social Media",
    costCR: 150,
    estimatedHours: 4,
    description: "A 30-day playbook of proven video hooks tailored to your specific niche.",
    imageSrc: "/images/radar-bg.jpg",
    features: ["30 Custom Video Hooks", "Trend Audio Analysis", "Competitor Breakdown"],
    tasks: [
      { id: "vcm_1", title: "Sector Recon", description: "Analyze top 5 competitors in the client's specific niche.", iconId: "Search", status: "pending" },
      { id: "vcm_2", title: "Audio Trend Scraping", description: "Identify 5 currently trending audio tracks for short-form video.", iconId: "Activity", status: "pending" },
      { id: "vcm_3", title: "Hook Engineering (1-15)", description: "Draft first 15 educational/value-driven text hooks.", iconId: "PenTool", status: "pending" },
      { id: "vcm_4", title: "Hook Engineering (16-30)", description: "Draft next 15 contrarian/viral-potential text hooks.", iconId: "Megaphone", status: "pending" },
      { id: "vcm_5", title: "Matrix Compilation", description: "Format all data into a secure, accessible Google Sheet protocol.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-video-engine": {
    id: "pkg-video-engine",
    name: "Short-Form Video Engine",
    category: "Social Media",
    costCR: 250,
    estimatedHours: 10,
    description: "We take your raw speaking footage and edit it into 4 high-retention viral clips.",
    imageSrc: "/images/sectors/gaming.jpg",
    features: ["4 Professionally Edited Reels", "Hormozi-Style Captions", "B-Roll & Sound FX"],
    tasks: [
      { id: "vid_1", title: "Raw Footage Intake", description: "Receive and verify client's unedited video files.", iconId: "Smartphone", status: "pending" },
      { id: "vid_2", title: "Dead-Space Trimming", description: "Cut pauses, breaths, and mistakes to maximize retention.", iconId: "Settings", status: "pending" },
      { id: "vid_3", title: "Caption Generation", description: "Add dynamic, high-contrast subtitles to all 4 videos.", iconId: "FileText", status: "pending" },
      { id: "vid_4", title: "Sensory Injection", description: "Add relevant B-Roll, sound effects, and visual pop-ups.", iconId: "Video", status: "pending" },
      { id: "vid_5", title: "Export & Quality Check", description: "Render at 1080p 60fps and verify audio sync.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-seo-foundation": {
    id: "pkg-seo-foundation",
    name: "Local SEO Foundation",
    category: "SEO",
    costCR: 50,
    estimatedHours: 3,
    description: "Ensure your brand is discoverable and indexed by major search engines.",
    imageSrc: "/images/sectors/tech.jpg",
    features: ["GSC Domain Indexing", "Google My Business", "5 Authority Profile Links"],
    tasks: [
      { id: "seo_1", title: "Domain Verification", description: "Verify domain ownership via DNS TXT records.", iconId: "ShieldCheck", status: "pending" },
      { id: "seo_2", title: "GSC Submission", description: "Submit sitemap to Google Search Console for indexing.", iconId: "Search", status: "pending" },
      { id: "seo_3", title: "GMB Profile Creation", description: "Draft Google My Business profile with accurate sector data.", iconId: "Globe", status: "pending" },
      { id: "seo_4", title: "Directory Sourcing", description: "Identify 5 niche-specific, high Domain Authority directories.", iconId: "Target", status: "pending" },
      { id: "seo_5", title: "Backlink Injection", description: "Inject backlinks to client's domain across the 5 targets.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-seo-dominance": {
    id: "pkg-seo-dominance",
    name: "SEO Dominance Protocol",
    category: "SEO",
    costCR: 350,
    estimatedHours: 15,
    description: "Aggressive backlink building and on-page optimization for competitive markets.",
    imageSrc: "/images/sectors/coding.jpg",
    features: ["Deep Technical Audit", "15 Contextual Backlinks", "4 SEO-Optimized Articles"],
    tasks: [
      { id: "seod_1", title: "Technical Overhaul", description: "Audit schema markup, alt tags, and site speed bottlenecks.", iconId: "Settings", status: "pending" },
      { id: "seod_2", title: "Keyword Matrix", description: "Identify 10 low-competition, high-intent search terms.", iconId: "Target", status: "pending" },
      { id: "seod_3", title: "Content Injection (Pt 1)", description: "Draft and publish 2 keyword-targeted articles on the domain.", iconId: "PenTool", status: "pending" },
      { id: "seod_4", title: "Content Injection (Pt 2)", description: "Draft and publish final 2 keyword-targeted articles.", iconId: "FileText", status: "pending" },
      { id: "seod_5", title: "Link Outreach", description: "Conduct manual outreach to secure 15 contextual blog backlinks.", iconId: "Share2", status: "pending" },
      { id: "seod_6", title: "Authority Verification", description: "Compile live backlink URLs into final SEO report.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-lead-magnet": {
    id: "pkg-lead-magnet",
    name: "Lead Funnel Integration",
    category: "Lead Gen",
    costCR: 100,
    estimatedHours: 4,
    description: "Turn anonymous website traffic into an owned email list automatically.",
    imageSrc: "/images/signup-bg.jpg",
    features: ["Custom PDF Lead Magnet", "Pop-up Capture Form", "3-Part Email Welcome Sequence"],
    tasks: [
      { id: "lm_1", title: "Asset Copywriting", description: "Draft a 5-page educational PDF guide based on niche intel.", iconId: "PenTool", status: "pending" },
      { id: "lm_2", title: "PDF Generation", description: "Design and export the Lead Magnet document.", iconId: "FileText", status: "pending" },
      { id: "lm_3", title: "Capture Architecture", description: "Install pop-up form on the website to trigger on exit-intent.", iconId: "Target", status: "pending" },
      { id: "lm_4", title: "Automation Setup", description: "Draft and stage 3 automated welcome emails in sending software.", iconId: "Mail", status: "pending" },
      { id: "lm_5", title: "Live Test", description: "Run test capture to ensure email fires correctly.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-meta-injection": {
    id: "pkg-meta-injection",
    name: "Micro-Targeted Meta Injection",
    category: "Lead Gen",
    costCR: 250,
    estimatedHours: 8,
    description: "Deploy a highly targeted Meta ad campaign for guaranteed niche impressions.",
    imageSrc: "/images/sectors/crypto.jpg",
    features: ["Custom Ad Creatives (x2)", "Meta Pixel Installation", "Guaranteed 25,000+ Impressions"],
    tasks: [
      { id: "mi_1", title: "Tracking Setup", description: "Install Meta Pixel and test event firing.", iconId: "ShieldCheck", status: "pending" },
      { id: "mi_2", title: "Copy Architecture", description: "Draft Primary Text and Headlines optimized for CTR.", iconId: "PenTool", status: "pending" },
      { id: "mi_3", title: "Creative Generation", description: "Design 2 high-contrast creatives matching brand palette.", iconId: "ImageIcon", status: "pending" },
      { id: "mi_4", title: "Campaign Staging", description: "Define audience demographics and stage assets in Ads Manager.", iconId: "Settings", status: "pending" },
      { id: "mi_5", title: "Deployment", description: "Push campaign live and monitor for algorithm approval.", iconId: "Zap", status: "pending" },
      { id: "mi_6", title: "Impression Verification", description: "Capture dashboard proof of 25k+ targeted impressions reached.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-omni-retargeting": {
    id: "pkg-omni-retargeting",
    name: "Omnichannel Retargeting",
    category: "Lead Gen",
    costCR: 400,
    estimatedHours: 12,
    description: "Follow your website visitors across Google, YouTube, and Instagram.",
    imageSrc: "/images/inner-circle-bg.jpg",
    features: ["Google + Meta Tagging", "Dynamic Display Ads", "30-Day Retargeting Pool"],
    tasks: [
      { id: "omni_1", title: "Global Tagging", description: "Deploy Google Tag Manager, Meta Pixel, and Google Analytics.", iconId: "ShieldCheck", status: "pending" },
      { id: "omni_2", title: "Audience Pooling", description: "Create custom 'Website Visitors' audiences across both platforms.", iconId: "Target", status: "pending" },
      { id: "omni_3", title: "Display Asset Creation", description: "Design banner ads in 5 standard Google Display sizes.", iconId: "ImageIcon", status: "pending" },
      { id: "omni_4", title: "Meta Asset Creation", description: "Design 'Reminder' style creatives for Instagram/FB feed.", iconId: "PenTool", status: "pending" },
      { id: "omni_5", title: "Campaign Launch", description: "Set live dual-platform retargeting campaigns.", iconId: "Zap", status: "pending" },
      { id: "omni_6", title: "Traffic Verification", description: "Generate report proving ad delivery to prior visitors.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-authority-surge": {
    id: "pkg-authority-surge",
    name: "Micro-PR Authority Surge",
    category: "PR & Authority",
    costCR: 150,
    estimatedHours: 6,
    description: "Get published on real news sites to guarantee Google News indexing.",
    imageSrc: "/images/sectors/business.jpg",
    features: ["400-Word Launch Article", "Distribution to 10+ Networks", "Google News Indexing"],
    tasks: [
      { id: "pra_1", title: "Hook Engineering", description: "Formulate journalistic angles for the press release.", iconId: "Target", status: "pending" },
      { id: "pra_2", title: "Editorial Polish", description: "Draft, edit, and format the 400-word launch announcement.", iconId: "PenTool", status: "pending" },
      { id: "pra_3", title: "Wire Setup", description: "Stage article and images on the syndication network.", iconId: "Settings", status: "pending" },
      { id: "pra_4", title: "Network Broadcast", description: "Execute deployment to 10+ mid-tier news networks.", iconId: "Radio", status: "pending" },
      { id: "pra_5", title: "Dossier Compilation", description: "Harvest live URLs and compile final PR report.", iconId: "CheckSquare", status: "pending" }
    ]
  },

  "pkg-global-pr": {
    id: "pkg-global-pr",
    name: "Global Financial Wire",
    category: "PR & Authority",
    costCR: 500,
    estimatedHours: 12,
    description: "Top-tier press release syndicated to major global financial publications.",
    imageSrc: "/images/hero-bg.jpg",
    features: ["AccessWire/PR Newswire", "Yahoo Finance Features", "Massive SEO Trust Signal"],
    tasks: [
      { id: "gpr_1", title: "Executive Drafting", description: "Senior copywriter drafts investor-grade, compliance-ready release.", iconId: "PenTool", status: "pending" },
      { id: "gpr_2", title: "Client Approval", description: "Route draft to client for final factual verification.", iconId: "ShieldCheck", status: "pending" },
      { id: "gpr_3", title: "Ticker Integration", description: "Tag relevant industry market tickers to boost visibility.", iconId: "Activity", status: "pending" },
      { id: "gpr_4", title: "Global Syndication", description: "Deploy through premium US/UK financial wire networks.", iconId: "Globe", status: "pending" },
      { id: "gpr_5", title: "Impact Report", description: "Deliver comprehensive report including Yahoo Finance links.", iconId: "CheckSquare", status: "pending" }
    ]
  }
};

export const NICHE_DATA: Record<string, any> = {
  tech: { 
    label: "Tech & SaaS", 
    category: "Software / AI / Startups",
    imageSrc: "/images/sectors/tech.jpg",
    icon: Cpu, 
    textColor: "text-cyan-500",
    borderColor: "border-cyan-500/50",
    glowColor: "bg-cyan-600",
    description: "High-performance infrastructure optimized specifically for the Tech & SaaS market.",
    features: ["Next.js Architecture", "API Integration Ready", "Terminal UI Aesthetics", "SEO Payload Optimization"]
  },
  finance: { 
    label: "Fintech & Wealth", 
    category: "Crypto / Trading / Banking",
    imageSrc: "/images/sectors/finance.jpg",
    icon: Briefcase, 
    textColor: "text-yellow-500",
    borderColor: "border-yellow-500/50",
    glowColor: "bg-yellow-600",
    description: "Trust-optimized funnels designed for high-ticket financial conversion and data security.",
    features: ["Bank-Grade Security UI", "Trust Signals Injection", "Data Visualization Elements", "Compliance Ready"]
  },
  ecommerce: { 
    label: "E-Commerce", 
    category: "Retail / DTC / Fashion",
    imageSrc: "/images/sectors/fashion.jpg",
    icon: Target, 
    textColor: "text-pink-500",
    borderColor: "border-pink-500/50",
    glowColor: "bg-pink-600",
    description: "Conversion-first storefronts designed to minimize cart abandonment and maximize impulse purchases.",
    features: ["Stripe Checkout Optimization", "High-Res Image Grids", "Urgency Mechanics", "Mobile-First Shopping"]
  },
  health: { 
    label: "Health & Fitness", 
    category: "Wellness / Biohacking / Gyms",
    imageSrc: "/images/sectors/fitness.jpg",
    icon: Dumbbell, 
    textColor: "text-green-500",
    borderColor: "border-green-500/50",
    glowColor: "bg-green-600",
    description: "High-energy platforms designed to capture leads, book coaching calls, and sell digital programs.",
    features: ["Transformation Galleries", "Scheduling Integration", "Lead Magnet Funnels", "Member Portal Ready"]
  },
  web3: { 
    label: "Web3 & Gaming", 
    category: "Blockchain / Esports / VR",
    imageSrc: "/images/sectors/gaming.jpg",
    icon: Gamepad2, 
    textColor: "text-purple-500",
    borderColor: "border-purple-500/50",
    glowColor: "bg-purple-600",
    description: "Immersive digital environments built for community onboarding and decentralized identity.",
    features: ["Dark Mode Default", "Wallet Connect UI", "Discord/Twitter Integration", "High-Fidelity Animations"]
  }
};