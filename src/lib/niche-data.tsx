import { Bot, Box, Camera, CloudLightning, Coffee, Droplets, Film, Gamepad2, Gem, Keyboard, LayoutTemplate, MonitorPlay, Moon, Music, PenTool, Recycle, Shirt, Smile, Sparkles, Users } from "lucide-react";

export const NICHE_DATA: Record<string, any> = {
  // --- THE HIGH-TICKET TECH CORE ---
  tech: { 
    label: "Indie SaaS & Tools", 
    category: "Software / AI / Startups",
    imageSrc: "/images/sectors/tech.jpg",
    icon: CloudLightning, 
    textColor: "text-cyan-500",
    borderColor: "border-cyan-500/50",
    glowColor: "bg-cyan-600",
    description: "High-performance infrastructure optimized for recurring revenue and software subscriptions.",
    features: ["Waitlist Capture", "Pricing Tiers UI", "Terminal Aesthetics", "Feature Matrices"],
    basePrice: 19999,
    addons: [
      { id: "stripe_billing", name: "Stripe/Razorpay Subscription API", price: 4999 },
      { id: "firebase_auth", name: "User Auth & Database Setup", price: 6999 }
    ]
  },
  ai_agency: { 
    label: "AI Automation Agency", 
    category: "B2B / Consulting / Tech",
    imageSrc: "/images/sectors/coding.jpg",
    icon: Bot, 
    textColor: "text-emerald-500",
    borderColor: "border-emerald-500/50",
    glowColor: "bg-emerald-600",
    description: "Command center for prompt engineers selling high-ticket AI workflow integrations.",
    features: ["ROI Calculators", "Zapier/Make Embeds", "Matrix Green Styling", "Case Study Layouts"],
    basePrice: 19999,
    addons: [
      { id: "zapier_crm", name: "Zapier/Make CRM Automation", price: 3499 },
      { id: "custom_bot", name: "Custom Trained AI Chatbot Widget", price: 7999 }
    ]
  },
  unreal_artist: { 
    label: "3D & Unreal Engine", 
    category: "Freelance / Metaverse / Design",
    imageSrc: "/images/sectors/gaming.jpg",
    icon: Box, 
    textColor: "text-blue-500",
    borderColor: "border-blue-500/50",
    glowColor: "bg-blue-600",
    description: "Flawless, invisible UI designed to let heavy 3D renders and MP4 turntables dominate the screen.",
    features: ["Heavy Media Optimization", "Pure Black Backgrounds", "Commission Status UI", "Client Rosters"],
    basePrice: 17999,
    addons: [
      { id: "webgl_viewer", name: "Interactive WebGL 3D Viewer", price: 12999 },
      { id: "web3_gallery", name: "Web3 NFT Token-Gated VIP Gallery", price: 8999 }
    ]
  },

  // --- THE CREATOR & INFLUENCER ECONOMY ---
  ugc: { 
    label: "UGC Creators", 
    category: "Media Kits / TikTok / Reels",
    imageSrc: "/images/sectors/fashion.jpg",
    icon: Camera, 
    textColor: "text-rose-500",
    borderColor: "border-rose-500/50",
    glowColor: "bg-rose-600",
    description: "Dynamic digital portfolios designed to secure high-paying brand sponsorships effortlessly.",
    features: ["Live Social Feeds", "Follower Demographics", "Rate Card Modules", "Brand Trust Badges"],
    basePrice: 7999,
    addons: [
      { id: "auto_booking", name: "Automated Calendly Routing", price: 2499 },
      { id: "brand_crm", name: "Brand Inquiry CRM Dashboard", price: 3999 }
    ]
  },
  vtuber: { 
    label: "VTubers & Streamers", 
    category: "Twitch / Anime / Lore",
    imageSrc: "/images/sectors/crypto.jpg",
    icon: MonitorPlay, 
    textColor: "text-fuchsia-500",
    borderColor: "border-fuchsia-500/50",
    glowColor: "bg-fuchsia-600",
    description: "Centralized lore hubs with neon-drenched layouts for the next generation of live streamers.",
    features: ["Schedule Embeds", "Donation Routing", "Character Lore Cards", "Twitch Integrations"],
    basePrice: 8999,
    addons: [
      { id: "twitch_api", name: "Live Twitch Status Sync API", price: 2999 },
      { id: "mini_game", name: "Browser-based Lore Mini-Game", price: 8999 }
    ]
  },
  notion_creator: { 
    label: "Notion & Digital Products", 
    category: "Productivity / Gumroad / Assets",
    imageSrc: "/images/sectors/business.jpg",
    icon: LayoutTemplate, 
    textColor: "text-zinc-300",
    borderColor: "border-zinc-500/50",
    glowColor: "bg-zinc-600",
    description: "Ultra-minimalist storefronts for creators selling digital workspaces, planners, and templates.",
    features: ["Gumroad Integration", "Bento Box Grids", "Soft Shadow Styling", "FAQ Accordions"],
    basePrice: 8999,
    addons: [
      { id: "gumroad_sync", name: "Gumroad API Inventory Sync", price: 1999 },
      { id: "email_auto", name: "Automated Email Drip Sequence Link", price: 2499 }
    ]
  },
  meme_merch: { 
    label: "Meme Brand Merch", 
    category: "Theme Pages / Drops / Hype",
    imageSrc: "/images/sectors/tokyo.jpg",
    icon: Smile, 
    textColor: "text-yellow-400",
    borderColor: "border-yellow-400/50",
    glowColor: "bg-yellow-500",
    description: "High-chaos, high-conversion drop sites for massive Instagram and X theme pages.",
    features: ["Drop Countdowns", "Sold-Out Overlays", "Internet-Core Fonts", "Fast UPI Checkouts"],
    basePrice: 14999,
    addons: [
      { id: "shopify_headless", name: "Shopify Headless Backend Sync", price: 8999 },
      { id: "dropship_api", name: "Print-on-Demand API Routing", price: 4999 }
    ]
  },

  // --- THE AESTHETIC COMMERCE & FASHION ---
  streetwear: { 
    label: "Streetwear Drops", 
    category: "Apparel / Bootleg / Hype",
    imageSrc: "/images/sectors/fashion.jpg",
    icon: Shirt, 
    textColor: "text-zinc-500",
    borderColor: "border-zinc-500/50",
    glowColor: "bg-zinc-600",
    description: "Brutalist e-commerce structures built to handle massive traffic spikes during limited drops.",
    features: ["Anti-Design UI", "Lookbook Galleries", "Password Protected Presales", "Size Guides"],
    basePrice: 19999,
    addons: [
      { id: "sms_alerts", name: "SMS Drop Countdown Integrations", price: 3999 },
      { id: "password_gate", name: "VIP Password-Protected Presale Auth", price: 4999 }
    ]
  },
  y2k_thrift: { 
    label: "Upcycled & Y2K Thrift", 
    category: "Vintage / 1-of-1 / Fashion",
    imageSrc: "/images/sectors/tokyo.jpg",
    icon: Recycle, 
    textColor: "text-lime-400",
    borderColor: "border-lime-400/50",
    glowColor: "bg-lime-500",
    description: "Nostalgic, highly visual grids optimized for selling 1-of-1 reworked vintage pieces.",
    features: ["Chrome 3D Accents", "Measurements UI", "Instagram Sync", "Bratz-Core Colors"],
    basePrice: 14999,
    addons: [
      { id: "ig_shop_sync", name: "Instagram Shop Feed Sync", price: 2999 },
      { id: "upi_direct", name: "Custom Direct UPI Payment Flow", price: 3499 }
    ]
  },
  sneaker_custom: { 
    label: "Sneaker Customizers", 
    category: "Art / Rugs / Hypebeast",
    imageSrc: "/images/sectors/tech.jpg",
    icon: Sparkles, 
    textColor: "text-orange-500",
    borderColor: "border-orange-500/50",
    glowColor: "bg-orange-600",
    description: "Sleek gallery layouts to showcase intricate commission work and capture high-end client requests.",
    features: ["Before/After Sliders", "Commission Intake Forms", "High-Res Zoom", "Hype Gallery Styling"],
    basePrice: 14999,
    addons: [
      { id: "3d_configurator", name: "3D Sneaker Color Configurator", price: 14999 },
      { id: "vip_request", name: "Multi-Step High-Ticket Quote Form", price: 1999 }
    ]
  },
  sneaker_restore: { 
    label: "Sneaker Restoration", 
    category: "Local / Cleaning / Streetwear",
    imageSrc: "/images/sectors/fitness.jpg",
    icon: Droplets, 
    textColor: "text-cyan-400",
    borderColor: "border-cyan-400/50",
    glowColor: "bg-cyan-500",
    description: "Trust-building service pages routing local clients to drop off premium footwear.",
    features: ["Service Tiers", "Proof of Work Sliders", "WhatsApp Routing", "Location Drops"],
    basePrice: 11999,
    addons: [
      { id: "whatsapp_bot", name: "Automated WhatsApp Intake Bot", price: 2999 },
      { id: "shipping_label", name: "Auto-Generate Shipping Labels API", price: 5999 }
    ]
  },

  // --- SUBCULTURE & ART ---
  tattoo: { 
    label: "Cybersigil Tattoos", 
    category: "Ink / Fine Line / Studio",
    imageSrc: "/images/sectors/coding.jpg",
    icon: PenTool, 
    textColor: "text-red-500",
    borderColor: "border-red-500/50",
    glowColor: "bg-red-600",
    description: "Edgy, underground digital booking systems for private studio artists.",
    features: ["Flash Claim Grids", "Waiver Integrations", "Deposit Lock-ins", "Gothic Typography"],
    basePrice: 11999,
    addons: [
      { id: "acuity_sync", name: "Acuity/Square Calendar API Sync", price: 2499 },
      { id: "deposit_gateway", name: "Non-Refundable Deposit Gateway", price: 3999 }
    ]
  },
  tooth_gem: { 
    label: "Tooth Gems & Jewelry", 
    category: "Pop-ups / Beauty / Techs",
    imageSrc: "/images/sectors/finance.jpg",
    icon: Gem, 
    textColor: "text-sky-400",
    borderColor: "border-sky-400/50",
    glowColor: "bg-sky-500",
    description: "Clinical yet highly aesthetic booking funnels for pop-up beauty services.",
    features: ["Aftercare Downloads", "Pop-up Schedules", "Liquid Chrome UI", "Hygiene Badges"],
    basePrice: 9999,
    addons: [
      { id: "popup_map", name: "Dynamic Pop-Up Location Map", price: 2499 },
      { id: "digital_waiver", name: "E-Signature Digital Waiver Flow", price: 1999 }
    ]
  },
  tarot: { 
    label: "Tarot & Crystals", 
    category: "WitchTok / Astrology / Healing",
    imageSrc: "/images/profile-bg.jpg",
    icon: Moon, 
    textColor: "text-violet-500",
    borderColor: "border-violet-500/50",
    glowColor: "bg-violet-600",
    description: "Ethereal, high-trust platforms for booking spiritual consultations and selling physical goods.",
    features: ["Booking Calendars", "Whimsigoth Styling", "Testimonial Carousels", "Digital Delivery"],
    basePrice: 9999,
    addons: [
      { id: "horoscope_api", name: "Daily Horoscope API Integration", price: 3499 },
      { id: "zoom_auto", name: "Auto-generate Zoom Meeting Links", price: 2999 }
    ]
  },

  // --- LOCAL POP-UPS & HARDWARE ---
  boba: { 
    label: "Matcha & Boba Pop-ups", 
    category: "Food / Trucks / Cafes",
    imageSrc: "/images/sectors/business.jpg",
    icon: Coffee, 
    textColor: "text-green-400",
    borderColor: "border-green-400/50",
    glowColor: "bg-green-500",
    description: "Appetite-inducing, mobile-first menus designed to drive immediate foot traffic.",
    features: ["Live Location Tracking", "Menu Categorization", "Kawaii Animations", "Delivery Links"],
    basePrice: 12999,
    addons: [
      { id: "live_gps", name: "Live GPS Truck Tracker Map", price: 4999 },
      { id: "pre_order", name: "Skip-the-line Online Ordering System", price: 5999 }
    ]
  },
  mech_keyboard: { 
    label: "Custom Keyboards", 
    category: "Hardware / Switches / DeskSetups",
    imageSrc: "/images/sectors/tech.jpg",
    icon: Keyboard, 
    textColor: "text-teal-400",
    borderColor: "border-teal-400/50",
    glowColor: "bg-teal-500",
    description: "Niche enthusiast hubs featuring deep-dive component specs and sound test embeddings.",
    features: ["Audio Embeds", "Part Lists", "Synthwave Styling", "Group Buy Trackers"],
    basePrice: 14999,
    addons: [
      { id: "typing_game", name: "Custom Typing Test Web Game", price: 3999 },
      { id: "group_buy_api", name: "Live Group Buy Progress Bar", price: 2499 }
    ]
  },
  film_camera: { 
    label: "Vintage Film Shops", 
    category: "Photography / Analog / Retail",
    imageSrc: "/images/sectors/fashion.jpg",
    icon: Film, 
    textColor: "text-amber-600",
    borderColor: "border-amber-600/50",
    glowColor: "bg-amber-700",
    description: "Warm, nostalgic e-commerce grids for selling refurbished point-and-shoots and 35mm rolls.",
    features: ["Condition Ratings", "Analog Color Grading", "Film Stock Guides", "Restock Alerts"],
    basePrice: 12999,
    addons: [
      { id: "restock_sms", name: "SMS Restock Alert System", price: 2499 },
      { id: "preset_delivery", name: "Digital Preset Auto-Delivery Auth", price: 1999 }
    ]
  },

  // --- ENTERTAINMENT & TEAMS ---
  musician: { 
    label: "Indie Musicians", 
    category: "Spotify / Soundcloud / Gigs",
    imageSrc: "/images/hero-bg.jpg",
    icon: Music, 
    textColor: "text-indigo-500",
    borderColor: "border-indigo-500/50",
    glowColor: "bg-indigo-600",
    description: "Centralized routing hubs to push pre-saves, sell tour tickets, and distribute merch.",
    features: ["Spotify/Apple Embeds", "Tour Date Maps", "Music Video Hero", "Pre-save Funnels"],
    basePrice: 7999,
    addons: [
      { id: "spotify_playback", name: "Spotify Web Playback SDK Sync", price: 2999 },
      { id: "web3_fanclub", name: "Web3 NFT-Gated Secret Fanclub", price: 8999 }
    ]
  },
  esports: { 
    label: "Esports Clans", 
    category: "Valorant / BGMI / Orgs",
    imageSrc: "/images/sectors/gaming.jpg",
    icon: Gamepad2, 
    textColor: "text-red-600",
    borderColor: "border-red-600/50",
    glowColor: "bg-red-700",
    description: "Aggressive, stat-heavy portals to secure energy drink sponsorships and manage team rosters.",
    features: ["Roster Profiles", "Tournament Trophies", "Sponsor Marquees", "Tryout Forms"],
    basePrice: 14999,
    addons: [
      { id: "match_ticker", name: "Live Match API Ticker", price: 3999 },
      { id: "scrim_routing", name: "Automated Scrim Tryout Routing", price: 1999 }
    ]
  },
  kpop_dance: { 
    label: "K-Pop Dance Crews", 
    category: "YouTube / Choreography / Events",
    imageSrc: "/images/inner-circle-bg.jpg",
    icon: Users, 
    textColor: "text-pink-400",
    borderColor: "border-pink-400/50",
    glowColor: "bg-pink-500",
    description: "High-energy portfolios built to land corporate bookings and college fest performances.",
    features: ["YouTube Integration", "Member Bios", "Class Schedules", "Neon Stage Aesthetics"],
    basePrice: 7999,
    addons: [
      { id: "youtube_sync", name: "YouTube API Auto-Updating Feed", price: 1999 },
      { id: "class_gateway", name: "Dance Class Registration Gateway", price: 3499 }
    ]
  }
};