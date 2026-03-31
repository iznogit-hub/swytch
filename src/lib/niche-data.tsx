import { 
  Bot, Box, Camera, CloudLightning, Coffee, Droplets, Film, Gamepad2, 
  Gem, Keyboard, LayoutTemplate, MonitorPlay, Moon, Music, PenTool, 
  Recycle, Shirt, Smile, Sparkles, Users, 
  Megaphone, TrendingUp, Search, Rocket
} from "lucide-react";

// --- MARKETING PACKAGES ---
export const MARKETING_PACKAGES: Record<string, any> = {
  starter_social: {
    label: "Starter Social",
    category: "Social Media Management",
    imageSrc: "/images/marketing/social.jpg", 
    icon: Megaphone,
    textColor: "text-indigo-600",
    glowColor: "bg-indigo-600",
    description: "Apne brand ki online presence banayein. Instagram aur Facebook par consistent growth.",
    features: ["8 High-Quality Posts/mo", "Profile Optimization", "Story Updates", "FREE Custom Website"],
    price: 3999,
  },
  growth_ads: {
    label: "Growth & Leads",
    category: "Performance Marketing",
    imageSrc: "/images/marketing/ads.jpg", 
    icon: TrendingUp,
    textColor: "text-orange-600",
    glowColor: "bg-orange-600",
    description: "Meta (FB/Insta) aur Google Ads ke through apne business ke liye direct leads aur sales laayein.",
    features: ["Ad Campaign Setup", "Lead Generation Funnel", "Weekly Performance Report", "FREE Custom Website"],
    price: 7999,
  },
  local_seo: {
    label: "Local Dominance",
    category: "SEO & Google Ranking",
    imageSrc: "/images/marketing/seo.jpg", 
    icon: Search,
    textColor: "text-emerald-600",
    glowColor: "bg-emerald-600",
    description: "Google search mein No. 1 par aayein. Local customers ko attract karne ka best tareeqa.",
    features: ["Google My Business Setup", "Local Keyword Ranking", "Review Management", "FREE Custom Website"],
    price: 9999,
  },
  ultimate_scale: {
    label: "Ultimate Scale",
    category: "Full Stack Marketing",
    imageSrc: "/images/marketing/scale.jpg", 
    icon: Rocket,
    textColor: "text-slate-900",
    glowColor: "bg-slate-900",
    description: "Complete agency experience. Social media, ads, aur SEO sab kuch ek hi powerful package mein.",
    features: ["Full Social Media Handing", "Unlimited Ad Campaigns", "Advanced SEO", "FREE Premium Website + Addons"],
    price: 14999,
  }
};

// --- EXISTING WEBSITE TEMPLATES (UPDATED FOR INDIAN MARKET DEMAND) ---
export const NICHE_DATA: Record<string, any> = {
  // --- THE HIGH-TICKET TECH CORE ---
  film_camera: { 
    label: "Wedding & Event Photographers", 
    category: "Photography / Videography",
    imageSrc: "/images/sectors/camera.png",
    icon: Film, 
    textColor: "text-amber-700",
    description: "Premium gallery aapke pre-wedding shoots aur cinematic videos client ko dikhane ke liye.",
    features: ["Cinematic Video Hero", "Premium Gallery", "Package Pricing", "Booking Form"],
    basePrice: 12999,
    addons: [
      { id: "restock_sms", name: "Client SMS Reminders", price: 2499 },
      { id: "preset_delivery", name: "Auto Preset/LUT Delivery", price: 1999 }
    ]
  },

  // --- ENTERTAINMENT & TEAMS ---
  musician: { 
    label: "Desi Hip-Hop & Musicians", 
    category: "Music / Spotify / Gigs",
    imageSrc: "/images/sectors/music.png",
    icon: Music, 
    textColor: "text-indigo-600",
    description: "Apne underground tracks push karne aur gig bookings laane ka main hub.",
    features: ["Spotify/Apple Music Player", "Tour Dates", "Music Video Banner", "Pre-save Links"],
    basePrice: 7999,
    addons: [
      { id: "spotify_playback", name: "Live Spotify Playback", price: 2999 },
      { id: "web3_fanclub", name: "VIP Secret Fanclub", price: 8999 }
    ]
  },
  esports: { 
    label: "BGMI & Esports Clans", 
    category: "BGMI / Valorant / Tournaments",
    imageSrc: "/images/sectors/esports.png",
    icon: Gamepad2, 
    textColor: "text-red-600",
    description: "Aggressive gaming vibe wali website aapki clan dikhane aur sponsors laane ke liye.",
    features: ["Roster Profiles", "Trophies & Wins", "Sponsors Section", "Clan Tryout Form"],
    basePrice: 14999,
    addons: [
      { id: "match_ticker", name: "Live Match Updates", price: 3999 },
      { id: "scrim_routing", name: "Auto Scrim Routing", price: 1999 }
    ]
  },
  
  unreal_artist: { 
    label: "Video Editors & VFX", 
    category: "Freelance / Video Editing",
    imageSrc: "/images/sectors/coding.png",
    icon: Box, 
    textColor: "text-blue-600",
    description: "Clean portfolio aapke heavy Premiere Pro aur After Effects edits dikhane ke liye.",
    features: ["Fast Media Loading", "Pure Black Background", "Commission Status", "Client List"],
    basePrice: 17999,
    addons: [
      { id: "webgl_viewer", name: "Interactive 3D/Video Viewer", price: 12999 },
      { id: "web3_gallery", name: "VIP Client Gallery", price: 8999 }
    ]
  },

  // --- THE CREATOR & INFLUENCER ECONOMY ---
  ugc: { 
    label: "Insta Creators & Influencers", 
    category: "Media Kits / Brand Deals",
    imageSrc: "/images/sectors/general.png",
    icon: Camera, 
    textColor: "text-rose-600",
    description: "Brands ko impress karne aur high-paying sponsorships paane ke liye digital portfolio.",
    features: ["Live Insta Feed", "Follower Stats", "Apna Rate Card", "Brand Trust Badges"],
    basePrice: 7999,
    addons: [
      { id: "auto_booking", name: "Calendly Auto-Booking", price: 2499 },
      { id: "brand_crm", name: "Brand Deals CRM", price: 3999 }
    ]
  },
  vtuber: { 
    label: "Gaming YouTubers", 
    category: "BGMI / PC Gaming Streamers",
    imageSrc: "/images/sectors/gaming.png",
    icon: MonitorPlay, 
    textColor: "text-fuchsia-600",
    description: "Gaming vibe wali website aapke live streams, superchats aur gaming lore ke liye.",
    features: ["Stream Schedule", "Donation Links", "Highlight Reels", "YouTube Setup"],
    basePrice: 8999,
    addons: [
      { id: "twitch_api", name: "Live Stream Status Sync", price: 2999 },
      { id: "mini_game", name: "Website Mini-Game", price: 8999 }
    ]
  },
  notion_creator: { 
    label: "Courses & Digital Products", 
    category: "Gumroad / E-Learning",
    imageSrc: "/images/sectors/business.png",
    icon: LayoutTemplate, 
    textColor: "text-slate-700",
    description: "Simple aur clean store aapke PDFs, courses aur digital templates bechne ke liye.",
    features: ["Gumroad/Razorpay Setup", "Bento Grid Layout", "Clean Minimal Style", "FAQ Section"],
    basePrice: 8999,
    addons: [
      { id: "gumroad_sync", name: "Inventory Sync", price: 1999 },
      { id: "email_auto", name: "Auto Email Setup", price: 2499 }
    ]
  },
  meme_merch: { 
    label: "Meme Pages & Merch", 
    category: "Insta Pages / Merchandise",
    imageSrc: "/images/sectors/merch.png",
    icon: Smile, 
    textColor: "text-orange-500",
    description: "High-speed website aapke meme page ki merch drops aur hype ke liye.",
    features: ["Drop Countdown", "Sold-Out Tags", "Meme Style Fonts", "Fast UPI Checkout"],
    basePrice: 14999,
    addons: [
      { id: "shopify_headless", name: "Shopify Backend Sync", price: 8999 },
      { id: "dropship_api", name: "Print-on-Demand Setup", price: 4999 }
    ]
  },

  // --- THE AESTHETIC COMMERCE & FASHION ---
  streetwear: { 
    label: "Streetwear Brands", 
    category: "Fashion / D2C Clothing",
    imageSrc: "/images/sectors/clothing.png",
    icon: Shirt, 
    textColor: "text-slate-800",
    description: "Cool aesthetic website jo limited clothing drops ke time heavy traffic sambhal sake.",
    features: ["Edgy UI Design", "Lookbook Gallery", "Password Wali Presale", "Size Guide"],
    basePrice: 19999,
    addons: [
      { id: "sms_alerts", name: "SMS Alert System", price: 3999 },
      { id: "password_gate", name: "VIP Password Entry", price: 4999 }
    ]
  },
  y2k_thrift: { 
    label: "Insta Thrift Stores", 
    category: "Thrift / Vintage Fashion",
    imageSrc: "/images/sectors/y2k.png",
    icon: Recycle, 
    textColor: "text-lime-600",
    description: "Retro style grids aapke unique thrift aur vintage kapde fast bechne ke liye.",
    features: ["Retro 3D Look", "Size Measurements", "Insta Feed Sync", "Y2K Colors"],
    basePrice: 14999,
    addons: [
      { id: "ig_shop_sync", name: "Insta Shop Feed API", price: 2999 },
      { id: "upi_direct", name: "Direct UPI Payments", price: 3499 }
    ]
  },
  sneaker_custom: { 
    label: "Custom Sneakers & Art", 
    category: "Sneaker Art / Hype",
    imageSrc: "/images/sectors/fitness.png",
    icon: Sparkles, 
    textColor: "text-orange-600",
    description: "Premium gallery layout aapke custom sneakers dikhane aur high-end orders lene ke liye.",
    features: ["Before/After Slider", "Custom Order Forms", "High-Res Photos", "Hypebeast Style"],
    basePrice: 14999,
    addons: [
      { id: "3d_configurator", name: "3D Sneaker Color Picker", price: 14999 },
      { id: "vip_request", name: "Premium Quote Form", price: 1999 }
    ]
  },
  sneaker_restore: { 
    label: "Sneaker Laundry", 
    category: "Cleaning / Restoration",
    imageSrc: "/images/sectors/cleaning.png",
    icon: Droplets, 
    textColor: "text-cyan-600",
    description: "Professional website taaki local log aapse premium shoes clean karwayein.",
    features: ["Cleaning Packages", "Proof of Work", "Direct WhatsApp Chat", "Location Details"],
    basePrice: 11999,
    addons: [
      { id: "whatsapp_bot", name: "WhatsApp Auto-Bot", price: 2999 },
      { id: "shipping_label", name: "Auto Pickup/Drop Labels", price: 5999 }
    ]
  },

  // --- SUBCULTURE & ART ---
  tattoo: { 
    label: "Tattoo Studios & Artists", 
    category: "Tattoo / Piercing",
    imageSrc: "/images/sectors/tattoo.png",
    icon: PenTool, 
    textColor: "text-red-600",
    description: "Cool underground vibe wali website aapki tattoo bookings aur flash designs ke liye.",
    features: ["Flash Designs", "Digital Waivers", "Advance Deposit System", "Dark/Gothic Fonts"],
    basePrice: 11999,
    addons: [
      { id: "acuity_sync", name: "Calendar Sync System", price: 2499 },
      { id: "deposit_gateway", name: "Deposit Payment Gateway", price: 3999 }
    ]
  },
  tooth_gem: { 
    label: "Nail Art & Makeup Artists", 
    category: "Beauty / Bridal / Parlor",
    imageSrc: "/images/sectors/tooth-gem.png",
    icon: Gem, 
    textColor: "text-sky-500",
    description: "Aesthetic aur clean website aapki nail extensions aur bridal makeup bookings ke liye.",
    features: ["Service Menu", "Bridal Portfolio", "Liquid Chrome Design", "Client Reviews"],
    basePrice: 9999,
    addons: [
      { id: "popup_map", name: "Live Location Map", price: 2499 },
      { id: "digital_waiver", name: "Digital Signature Waiver", price: 1999 }
    ]
  },
  tarot: { 
    label: "Tarot, Vastu & Astrology", 
    category: "Astrology / Healing",
    imageSrc: "/images/sectors/crypto.png",
    icon: Moon, 
    textColor: "text-violet-600",
    description: "Trustworthy website aapki online readings book karne aur gemstones bechne ke liye.",
    features: ["Booking Calendar", "Mystical Design", "Client Reviews", "Digital Delivery"],
    basePrice: 9999,
    addons: [
      { id: "horoscope_api", name: "Daily Horoscope API", price: 3499 },
      { id: "zoom_auto", name: "Auto Zoom Links", price: 2999 }
    ]
  },

  // --- LOCAL POP-UPS & HARDWARE ---
  boba: { 
    label: "Cloud Kitchens & Cafes", 
    category: "Food / Cafe / Cloud Kitchen",
    imageSrc: "/images/sectors/travel.png",
    icon: Coffee, 
    textColor: "text-green-600",
    description: "Zomato/Swiggy ke commission se bachein. Direct orders lene ke liye apni premium website.",
    features: ["Digital Menu", "Direct Ordering", "Cute Animations", "Delivery App Links"],
    basePrice: 12999,
    addons: [
      { id: "live_gps", name: "Live Order Tracking", price: 4999 },
      { id: "pre_order", name: "Online Pre-Order System", price: 5999 }
    ]
  },
  tech: { 
    label: "SaaS & AI Startups", 
    category: "Software / AI / B2B",
    imageSrc: "/images/sectors/saas.png",
    icon: CloudLightning, 
    textColor: "text-indigo-600",
    description: "High-speed setup aapke software aur SaaS subscriptions bechne ke liye.",
    features: ["Waitlist Banao", "Pricing Plans UI", "Hacker Terminal Look", "Feature List"],
    basePrice: 19999,
    addons: [
      { id: "stripe_billing", name: "Stripe/Razorpay Payments", price: 4999 },
      { id: "firebase_auth", name: "Login & Database Setup", price: 6999 }
    ]
  },
  ai_agency: { 
    label: "AI Automation Agency", 
    category: "B2B / Tech / Consulting",
    imageSrc: "/images/sectors/tech.png",
    icon: Bot, 
    textColor: "text-emerald-600",
    description: "Apni AI automation services aur high-ticket clients manage karne ka command center.",
    features: ["ROI Calculator", "Zapier Integrations", "Matrix Green Vibe", "Case Studies"],
    basePrice: 19999,
    addons: [
      { id: "zapier_crm", name: "Zapier CRM Automation", price: 3499 },
      { id: "custom_bot", name: "Apna Custom AI Chatbot", price: 7999 }
    ]
  },
  mech_keyboard: { 
    label: "Custom PC Builds & Tech", 
    category: "Hardware / Gaming Setups",
    imageSrc: "/images/sectors/keyboard.png",
    icon: Keyboard, 
    textColor: "text-teal-600",
    description: "Gamer aesthetic wali site custom PC builds aur gaming accessories bechne ke liye.",
    features: ["Spec Sheets", "Parts List", "Synthwave Vibe", "Custom Build Tracker"],
    basePrice: 14999,
    addons: [
      { id: "typing_game", name: "FPS Aim Test Game", price: 3999 },
      { id: "group_buy_api", name: "Order Progress API", price: 2499 }
    ]
  },
  
  kpop_dance: { 
    label: "Dance Academies & Creators", 
    category: "Dance / Choreography",
    imageSrc: "/images/sectors/dance.png",
    icon: Users, 
    textColor: "text-pink-600",
    description: "High-energy portfolio taaki aapko wedding choreography aur events ki bookings milein.",
    features: ["YouTube Videos Sync", "Crew Members", "Dance Classes", "Stage Lighting Look"],
    basePrice: 7999,
    addons: [
      { id: "youtube_sync", name: "Auto YouTube Sync", price: 1999 },
      { id: "class_gateway", name: "Dance Class Booking System", price: 3499 }
    ]
  }
};