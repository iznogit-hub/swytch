import { 
    Cpu, Briefcase, Camera, Dumbbell, 
    Globe, Music, Gamepad2, Plane,
    Share2, Radio, Target, Megaphone, Video
} from "lucide-react";

// --- 1. SECTOR DEFINITIONS (B2B Niches) ---
export const NICHE_DATA: Record<string, any> = {
    tech: { 
        label: "Tech & SaaS", 
        category: "Software / AI / Startups",
        imageSrc: "/images/sectors/tech.jpg",
        icon: Cpu, 
        textColor: "text-cyan-500",
        borderColor: "border-cyan-500/50",
        tagColor: "bg-cyan-950 text-cyan-400 border border-cyan-800",
        glowColor: "bg-cyan-600"
    },
    finance: { 
        label: "Fintech & Wealth", 
        category: "Crypto / Trading / Banking",
        imageSrc: "/images/sectors/finance.jpg",
        icon: Briefcase, 
        textColor: "text-yellow-500",
        borderColor: "border-yellow-500/50",
        tagColor: "bg-yellow-950 text-yellow-400 border border-yellow-800",
        glowColor: "bg-yellow-600"
    },
    ecommerce: { 
        label: "E-Commerce", 
        category: "Retail / DTC / Fashion",
        imageSrc: "/images/sectors/fashion.jpg",
        icon: Target, 
        textColor: "text-pink-500",
        borderColor: "border-pink-500/50",
        tagColor: "bg-pink-950 text-pink-400 border border-pink-800",
        glowColor: "bg-pink-600"
    },
    health: { 
        label: "Health & Fitness", 
        category: "Wellness / Biohacking / Gyms",
        imageSrc: "/images/sectors/fitness.jpg",
        icon: Dumbbell, 
        textColor: "text-green-500",
        borderColor: "border-green-500/50",
        tagColor: "bg-green-950 text-green-400 border border-green-800",
        glowColor: "bg-green-600"
    },
    web3: { 
        label: "Web3 & Gaming", 
        category: "Blockchain / Esports / VR",
        imageSrc: "/images/sectors/gaming.jpg",
        icon: Gamepad2, 
        textColor: "text-purple-500",
        borderColor: "border-purple-500/50",
        tagColor: "bg-purple-950 text-purple-400 border border-purple-800",
        glowColor: "bg-purple-600"
    }
};

// --- 2. MARKETING PACKAGES (Cost = Credits. 1 CR = ₹1,000 INR) ---
export const CAMPAIGN_PACKAGES = [
    {
        id: "camp_micro_surge",
        title: "Micro-Influencer Surge",
        desc: "Targeted blasts via niche-specific Instagram and X accounts. Perfect for product launches.",
        icon: Share2,
        costCR: 15, // equivalent to ₹15,000
        reach: "10K - 25K",
        eta: "48 Hours"
    },
    {
        id: "camp_pr_standard",
        title: "Standard PR Syndication",
        desc: "Professionally written article published across 50+ mid-tier news and industry sites. High SEO value.",
        icon: Megaphone,
        costCR: 35, // equivalent to ₹35,000
        reach: "50+ Backlinks",
        eta: "3-5 Days"
    },
    {
        id: "camp_yt_blitz",
        title: "YouTube Review Blitz",
        desc: "Dedicated video reviews from 3 mid-tier creators in your specific sector. Long-tail traffic generation.",
        icon: Video,
        costCR: 80, // equivalent to ₹80,000
        reach: "50K+ Views",
        eta: "14 Days"
    },
    {
        id: "camp_pr_premium",
        title: "Global Financial Wire",
        desc: "Top-tier press release. Live on AccessWire UK, syndicated to Bloomberg, Yahoo Finance, and MarketWatch.",
        icon: Radio,
        costCR: 150, // equivalent to ₹1,50,000
        reach: "Global Investors",
        eta: "7 Days"
    },
    {
        id: "camp_takeover",
        title: "Omnichannel Takeover",
        desc: "Full spectrum dominance. Ads, Premium PR, and Top-Tier Influencer alignment all executing simultaneously.",
        icon: Globe,
        costCR: 400, // equivalent to ₹4,00,000
        reach: "Mass Market",
        eta: "30 Days"
    }
];