import { Bot, Box, Camera, CloudLightning, Coffee, Droplets, Film, Gamepad2, Gem, Keyboard, LayoutTemplate, MonitorPlay, Moon, Music, PenTool, Recycle, Shirt, Smile, Sparkles, Users } from "lucide-react";

export const NICHE_DATA: Record<string, any> = {
  // --- THE HIGH-TICKET TECH CORE ---
  tech: { 
    label: "SaaS & AI Tools", 
    category: "Software / AI / Startups",
    imageSrc: "/images/sectors/saas.jpg",
    icon: CloudLightning, 
    textColor: "text-cyan-500",
    borderColor: "border-cyan-500/50",
    glowColor: "bg-cyan-600",
    description: "High-speed setup aapke software aur subscriptions bechne ke liye.",
    features: ["Waitlist Banao", "Pricing Plans UI", "Hacker Terminal Look", "Feature List"],
    basePrice: 19999,
    addons: [
      { id: "stripe_billing", name: "Stripe/Razorpay Payments", price: 4999 },
      { id: "firebase_auth", name: "Login & Database Setup", price: 6999 }
    ]
  },
  ai_agency: { 
    label: "AI Agency", 
    category: "B2B / Tech / Consulting",
    imageSrc: "/images/sectors/tech.jpg",
    icon: Bot, 
    textColor: "text-emerald-500",
    borderColor: "border-emerald-500/50",
    glowColor: "bg-emerald-600",
    description: "Apni AI automation services aur high-ticket clients manage karne ka command center.",
    features: ["ROI Calculator", "Zapier Integrations", "Matrix Green Vibe", "Case Studies"],
    basePrice: 19999,
    addons: [
      { id: "zapier_crm", name: "Zapier CRM Automation", price: 3499 },
      { id: "custom_bot", name: "Apna Custom AI Chatbot", price: 7999 }
    ]
  },
  unreal_artist: { 
    label: "3D & Unreal Artists", 
    category: "Freelance / 3D Design",
    imageSrc: "/images/sectors/coding.jpg",
    icon: Box, 
    textColor: "text-blue-500",
    borderColor: "border-blue-500/50",
    glowColor: "bg-blue-600",
    description: "Clean aur invisible UI taaki aapke heavy 3D renders aur videos mast dikhein.",
    features: ["Fast Media Loading", "Pure Black Background", "Commission Status", "Client List"],
    basePrice: 17999,
    addons: [
      { id: "webgl_viewer", name: "Interactive 3D Viewer", price: 12999 },
      { id: "web3_gallery", name: "Web3 VIP Gallery", price: 8999 }
    ]
  },

  // --- THE CREATOR & INFLUENCER ECONOMY ---
  ugc: { 
    label: "Content Creators", 
    category: "Media Kits / Insta Reels",
    imageSrc: "/images/sectors/general.jpg",
    icon: Camera, 
    textColor: "text-rose-500",
    borderColor: "border-rose-500/50",
    glowColor: "bg-rose-600",
    description: "Brands ko impress karne aur high-paying sponsorships paane ke liye digital portfolio.",
    features: ["Live Insta Feed", "Follower Stats", "Apna Rate Card", "Brand Trust Badges"],
    basePrice: 7999,
    addons: [
      { id: "auto_booking", name: "Calendly Auto-Booking", price: 2499 },
      { id: "brand_crm", name: "Brand Deals CRM", price: 3999 }
    ]
  },
  vtuber: { 
    label: "Streamers & VTubers", 
    category: "Twitch / YouTube Gaming",
    imageSrc: "/images/sectors/gaming.jpg",
    icon: MonitorPlay, 
    textColor: "text-fuchsia-500",
    borderColor: "border-fuchsia-500/50",
    glowColor: "bg-fuchsia-600",
    description: "Neon style website aapke live streams aur gaming lore ke liye.",
    features: ["Stream Schedule", "Donation Links", "Character Story Cards", "Twitch Setup"],
    basePrice: 8999,
    addons: [
      { id: "twitch_api", name: "Live Twitch Status Sync", price: 2999 },
      { id: "mini_game", name: "Website Mini-Game", price: 8999 }
    ]
  },
  notion_creator: { 
    label: "Digital Products & Notion", 
    category: "Gumroad / Templates",
    imageSrc: "/images/sectors/business.jpg",
    icon: LayoutTemplate, 
    textColor: "text-zinc-300",
    borderColor: "border-zinc-500/50",
    glowColor: "bg-zinc-600",
    description: "Simple aur clean store aapke templates aur digital products bechne ke liye.",
    features: ["Gumroad Setup", "Bento Grid Layout", "Clean Minimal Style", "FAQ Section"],
    basePrice: 8999,
    addons: [
      { id: "gumroad_sync", name: "Gumroad Inventory Sync", price: 1999 },
      { id: "email_auto", name: "Auto Email Setup", price: 2499 }
    ]
  },
  meme_merch: { 
    label: "Meme Pages Merch", 
    category: "Insta Pages / Merch",
    imageSrc: "/images/sectors/pkg (1).jpg",
    icon: Smile, 
    textColor: "text-yellow-400",
    borderColor: "border-yellow-400/50",
    glowColor: "bg-yellow-500",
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
    label: "Streetwear Clothing", 
    category: "Fashion / Clothing",
    imageSrc: "/images/sectors/fashion.jpg",
    icon: Shirt, 
    textColor: "text-zinc-500",
    borderColor: "border-zinc-500/50",
    glowColor: "bg-zinc-600",
    description: "Cool aesthetic website jo limited clothing drops ke time heavy traffic sambhal sake.",
    features: ["Edgy UI Design", "Lookbook Gallery", "Password Wali Presale", "Size Guide"],
    basePrice: 19999,
    addons: [
      { id: "sms_alerts", name: "SMS Alert System", price: 3999 },
      { id: "password_gate", name: "VIP Password Entry", price: 4999 }
    ]
  },
  y2k_thrift: { 
    label: "Thrift Store (Y2K)", 
    category: "Thrift / Vintage Fashion",
    imageSrc: "/images/sectors/pkg (2).jpg",
    icon: Recycle, 
    textColor: "text-lime-400",
    borderColor: "border-lime-400/50",
    glowColor: "bg-lime-500",
    description: "Retro style grids aapke unique thrift aur vintage kapde bechne ke liye.",
    features: ["Retro 3D Look", "Size Measurements", "Insta Feed Sync", "Y2K Colors"],
    basePrice: 14999,
    addons: [
      { id: "ig_shop_sync", name: "Insta Shop Feed API", price: 2999 },
      { id: "upi_direct", name: "Direct UPI Payments", price: 3499 }
    ]
  },
  sneaker_custom: { 
    label: "Custom Sneakers", 
    category: "Sneaker Art / Hype",
    imageSrc: "/images/sectors/fitness.jpg",
    icon: Sparkles, 
    textColor: "text-orange-500",
    borderColor: "border-orange-500/50",
    glowColor: "bg-orange-600",
    description: "Premium gallery layout aapke custom sneakers dikhane aur high-end orders lene ke liye.",
    features: ["Before/After Slider", "Custom Order Forms", "High-Res Photos", "Hypebeast Style"],
    basePrice: 14999,
    addons: [
      { id: "3d_configurator", name: "3D Sneaker Color Picker", price: 14999 },
      { id: "vip_request", name: "Premium Quote Form", price: 1999 }
    ]
  },
  sneaker_restore: { 
    label: "Sneaker Cleaning", 
    category: "Cleaning Service",
    imageSrc: "/images/sectors/pkg (3).jpg",
    icon: Droplets, 
    textColor: "text-cyan-400",
    borderColor: "border-cyan-400/50",
    glowColor: "bg-cyan-500",
    description: "Professional website taaki local log aapse premium shoes clean karwayein.",
    features: ["Cleaning Packages", "Proof of Work", "Direct WhatsApp Chat", "Location Details"],
    basePrice: 11999,
    addons: [
      { id: "whatsapp_bot", name: "WhatsApp Auto-Bot", price: 2999 },
      { id: "shipping_label", name: "Auto Shipping Labels", price: 5999 }
    ]
  },

  // --- SUBCULTURE & ART ---
  tattoo: { 
    label: "Tattoo Artists", 
    category: "Tattoo / Studio",
    imageSrc: "/images/sectors/pkg (4).jpg",
    icon: PenTool, 
    textColor: "text-red-500",
    borderColor: "border-red-500/50",
    glowColor: "bg-red-600",
    description: "Cool underground vibe wali website aapki tattoo bookings manage karne ke liye.",
    features: ["Flash Designs", "Digital Waivers", "Advance Deposit System", "Dark/Gothic Fonts"],
    basePrice: 11999,
    addons: [
      { id: "acuity_sync", name: "Calendar Sync System", price: 2499 },
      { id: "deposit_gateway", name: "Deposit Payment Gateway", price: 3999 }
    ]
  },
  tooth_gem: { 
    label: "Tooth Gems & Beauty", 
    category: "Pop-ups / Beauty",
    imageSrc: "/images/sectors/pkg (5).jpg",
    icon: Gem, 
    textColor: "text-sky-400",
    borderColor: "border-sky-400/50",
    glowColor: "bg-sky-500",
    description: "Aesthetic aur clean website aapki beauty aur gem services book karne ke liye.",
    features: ["Aftercare Guide", "Pop-up Timing", "Liquid Chrome Design", "Hygiene Badges"],
    basePrice: 9999,
    addons: [
      { id: "popup_map", name: "Live Pop-Up Map", price: 2499 },
      { id: "digital_waiver", name: "Digital Signature Waiver", price: 1999 }
    ]
  },
  tarot: { 
    label: "Tarot & Astrology", 
    category: "Astrology / Healing",
    imageSrc: "/images/sectors/crypto.jpg",
    icon: Moon, 
    textColor: "text-violet-500",
    borderColor: "border-violet-500/50",
    glowColor: "bg-violet-600",
    description: "Trustworthy website aapki tarot readings book karne aur crystals bechne ke liye.",
    features: ["Booking Calendar", "Mystical Design", "Client Reviews", "Digital Delivery"],
    basePrice: 9999,
    addons: [
      { id: "horoscope_api", name: "Daily Horoscope API", price: 3499 },
      { id: "zoom_auto", name: "Auto Zoom Links", price: 2999 }
    ]
  },

  // --- LOCAL POP-UPS & HARDWARE ---
  boba: { 
    label: "Cafe & Boba Trucks", 
    category: "Food / Cafe / Pop-up",
    imageSrc: "/images/sectors/travel.jpg",
    icon: Coffee, 
    textColor: "text-green-400",
    borderColor: "border-green-400/50",
    glowColor: "bg-green-500",
    description: "Mobile-friendly menu website jo aapke cafe ya truck par aur customers laaye.",
    features: ["Live Location", "Digital Menu", "Cute Animations", "Delivery App Links"],
    basePrice: 12999,
    addons: [
      { id: "live_gps", name: "Live GPS Map", price: 4999 },
      { id: "pre_order", name: "Online Pre-Order System", price: 5999 }
    ]
  },
  mech_keyboard: { 
    label: "Mechanical Keyboards", 
    category: "Hardware / Desk Setup",
    imageSrc: "/images/sectors/qse.jpg",
    icon: Keyboard, 
    textColor: "text-teal-400",
    borderColor: "border-teal-400/50",
    glowColor: "bg-teal-500",
    description: "Keyboard fans ke liye website jismein parts aur sound tests dikha sako.",
    features: ["Typing Sound Audio", "Parts List", "Synthwave Vibe", "Group Buy Tracker"],
    basePrice: 14999,
    addons: [
      { id: "typing_game", name: "Typing Test Game", price: 3999 },
      { id: "group_buy_api", name: "Group Buy Progress API", price: 2499 }
    ]
  },
  film_camera: { 
    label: "Vintage Cameras", 
    category: "Photography / Cameras",
    imageSrc: "/images/sectors/pkg (6).jpg",
    icon: Film, 
    textColor: "text-amber-600",
    borderColor: "border-amber-600/50",
    glowColor: "bg-amber-700",
    description: "Retro e-commerce site aapke vintage cameras aur film rolls bechne ke liye.",
    features: ["Camera Condition Rating", "Vintage Design", "Film Guide", "Restock Alerts"],
    basePrice: 12999,
    addons: [
      { id: "restock_sms", name: "SMS Restock Alerts", price: 2499 },
      { id: "preset_delivery", name: "Auto Preset Delivery", price: 1999 }
    ]
  },

  // --- ENTERTAINMENT & TEAMS ---
  musician: { 
    label: "Musicians & Artists", 
    category: "Music / Spotify / Gigs",
    imageSrc: "/images/sectors/music.jpg",
    icon: Music, 
    textColor: "text-indigo-500",
    borderColor: "border-indigo-500/50",
    glowColor: "bg-indigo-600",
    description: "Aapke gaane push karne, tickets bechne aur merch dikhane ka main hub.",
    features: ["Spotify/Apple Music Player", "Tour Dates", "Music Video Banner", "Pre-save Links"],
    basePrice: 7999,
    addons: [
      { id: "spotify_playback", name: "Live Spotify Playback", price: 2999 },
      { id: "web3_fanclub", name: "VIP Secret Fanclub", price: 8999 }
    ]
  },
  esports: { 
    label: "Gaming & Esports", 
    category: "BGMI / Valorant / Teams",
    imageSrc: "/images/sectors/pkg (7).jpg",
    icon: Gamepad2, 
    textColor: "text-red-600",
    borderColor: "border-red-600/50",
    glowColor: "bg-red-700",
    description: "Gaming vibe wali website aapki team dikhane aur sponsors laane ke liye.",
    features: ["Team Profiles", "Trophies & Wins", "Sponsors Section", "Team Tryout Form"],
    basePrice: 14999,
    addons: [
      { id: "match_ticker", name: "Live Match Updates", price: 3999 },
      { id: "scrim_routing", name: "Auto Scrim Routing", price: 1999 }
    ]
  },
  kpop_dance: { 
    label: "Dance Crews & Studios", 
    category: "Dance / YouTube",
    imageSrc: "/images/sectors/pkg (8).jpg",
    icon: Users, 
    textColor: "text-pink-400",
    borderColor: "border-pink-400/50",
    glowColor: "bg-pink-500",
    description: "High-energy portfolio taaki aapko college fests aur events ki bookings milein.",
    features: ["YouTube Videos Sync", "Crew Members", "Dance Classes", "Neon Stage Look"],
    basePrice: 7999,
    addons: [
      { id: "youtube_sync", name: "Auto YouTube Sync", price: 1999 },
      { id: "class_gateway", name: "Dance Class Booking System", price: 3499 }
    ]
  }
};