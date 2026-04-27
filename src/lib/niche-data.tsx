import { 
  Megaphone, TrendingUp, Search, Rocket, MessageCircle, 
  Film, Building2, Sofa, Home, Scissors, Sparkles, 
  UtensilsCrossed, Coffee, BookOpen, Globe, Dumbbell, 
  Stethoscope, Car, Wrench, Shirt, Gem, Leaf, 
  Factory, Calculator, Plane 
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
  retention_loyalty: {
    label: "WhatsApp & Retention",
    category: "Customer Loyalty",
    imageSrc: "/images/marketing/retention.jpg", 
    icon: MessageCircle,
    textColor: "text-green-600",
    glowColor: "bg-green-600",
    description: "Ek baar aaye customer ko baar-baar wapas laayein. loyalties.space powered automated follow-ups.",
    features: ["WhatsApp Bulk Broadcasts", "Automated Review Requests", "Monthly Offers Blast", "FREE Custom Website"],
    price: 5999,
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

// --- 20 HIGH-TICKET INDIAN SMB NICHES ---
export const NICHE_DATA: Record<string, any> = {
  
  // 1. WEDDING & EVENTS (The Anchor Niche)
  film_camera: { 
    label: "Wedding & Event Photographers", 
    category: "Photography / Videography",
    imageSrc: "/images/sectors/camera.png",
    icon: Film, 
    textColor: "text-amber-700",
    description: "Premium gallery aapke pre-wedding shoots aur cinematic videos client ko dikhane ke liye.",
    features: ["Cinematic Video Hero", "Premium Gallery", "Package Pricing", "Booking Form"],
    basePrice: 5999,
    addons: [
      { id: "restock_sms", name: "Client SMS Reminders", price: 999 },
      { id: "preset_delivery", name: "Auto Preset/LUT Delivery", price: 1499 }
    ]
  },
  event_planner: { 
    label: "Wedding & Event Planners", 
    category: "Events / Management",
    imageSrc: "/images/sectors/events.png",
    icon: Building2, 
    textColor: "text-fuchsia-600",
    description: "Premium digital brochure badhe budget wali weddings aur corporate events close karne ke liye.",
    features: ["Vendor Partnerships", "Venue Galleries", "Custom Quote Form", "Video Testimonials"],
    basePrice: 8999,
    addons: [
      { id: "budget_calculator", name: "Interactive Budget Estimator", price: 2999 },
      { id: "pdf_generator", name: "Auto Itinerary PDF Gen", price: 1999 }
    ]
  },

  // 2. REAL ESTATE & DECOR
  interior_design: { 
    label: "Interior Designers", 
    category: "Real Estate / Decor",
    imageSrc: "/images/sectors/interior.png",
    icon: Sofa, 
    textColor: "text-slate-800",
    description: "High-end portfolio website aapke 3D renders aur luxury projects showcase karne ke liye.",
    features: ["Before/After Sliders", "Project Case Studies", "Consultation Booking", "Material Catalog"],
    basePrice: 12999,
    addons: [
      { id: "vr_tour", name: "360° Virtual Tour Embeds", price: 4999 },
      { id: "lead_crm", name: "High-Ticket Lead CRM", price: 3999 }
    ]
  },
  real_estate_broker: { 
    label: "Real Estate Brokers", 
    category: "Property / Real Estate",
    imageSrc: "/images/sectors/realestate.png",
    icon: Home, 
    textColor: "text-blue-800",
    description: "Apni property listings aur new commercial projects ko professionally display karein.",
    features: ["Property Listings", "Area Guides", "Direct WhatsApp Inquiry", "EMI Calculator"],
    basePrice: 11999,
    addons: [
      { id: "map_integration", name: "Interactive Map Search", price: 2999 },
      { id: "auto_brochure", name: "Auto WhatsApp Brochure", price: 1999 }
    ]
  },

  // 3. BEAUTY & WELLNESS
  salon_spa: { 
    label: "Salons & Spas", 
    category: "Beauty / Wellness",
    imageSrc: "/images/sectors/salon.png",
    icon: Scissors, 
    textColor: "text-rose-500",
    description: "Aesthetic website aapki skin treatments aur salon appointments ke liye.",
    features: ["Service Menu", "Stylist Profiles", "Automated Booking", "Client Reviews"],
    basePrice: 4999,
    addons: [
      { id: "calendar_sync", name: "Staff Calendar Sync", price: 1499 },
      { id: "deposit_system", name: "Advance Deposit Gateway", price: 1999 }
    ]
  },
  makeup_artist: { 
    label: "Bridal Makeup Artists", 
    category: "Beauty / Bridal",
    imageSrc: "/images/sectors/makeup.png",
    icon: Sparkles, 
    textColor: "text-pink-600",
    description: "Stunning visual portfolio high-paying bridal bookings secure karne ke liye.",
    features: ["HD Bridal Gallery", "Package Breakdowns", "Trial Booking Form", "Insta Sync"],
    basePrice: 3999,
    addons: [
      { id: "travel_calc", name: "Outstation Travel Calculator", price: 999 },
      { id: "contract_sign", name: "Digital Contract Signing", price: 1499 }
    ]
  },

  // 4. FOOD & HOSPITALITY
  cloud_kitchen: { 
    label: "Cloud Kitchens", 
    category: "Food / F&B",
    imageSrc: "/images/sectors/kitchen.png",
    icon: UtensilsCrossed, 
    textColor: "text-orange-600",
    description: "Zomato/Swiggy ke commission se bachein. Direct online orders aur UPI payments.",
    features: ["Digital Menu Builder", "Direct UPI Checkout", "WhatsApp Order Sync", "Delivery App Links"],
    basePrice: 4999,
    addons: [
      { id: "live_tracking", name: "Live Order Tracking", price: 2999 },
      { id: "loyalty_points", name: "Customer Loyalty Program", price: 1999 }
    ]
  },
  cafe_bakery: { 
    label: "Cafes & Home Bakers", 
    category: "Food / Dessert",
    imageSrc: "/images/sectors/bakery.png",
    icon: Coffee, 
    textColor: "text-amber-900",
    description: "Custom cakes aur cafe menu display karne ke liye ek warm, inviting website.",
    features: ["Custom Cake Form", "Aesthetic Menu", "Table Reservations", "Photo Gallery"],
    basePrice: 3999,
    addons: [
      { id: "custom_builder", name: "Visual Cake Builder UI", price: 3999 },
      { id: "pos_sync", name: "Local POS Sync API", price: 2499 }
    ]
  },

  // 5. EDUCATION & CONSULTING
  coaching_edtech: { 
    label: "Coaching Classes", 
    category: "Education / EdTech",
    imageSrc: "/images/sectors/education.png",
    icon: BookOpen, 
    textColor: "text-indigo-600",
    description: "Apne local institute ko online brand banayein. Sell recorded courses aur live batch bookings.",
    features: ["Student Testimonials", "Course Syllabus", "Fee Payment Gateway", "Batch Timings"],
    basePrice: 7999,
    addons: [
      { id: "lms_lite", name: "Video Lecture Portal", price: 4999 },
      { id: "lead_magnet", name: "Free Mock Test Lead Gen", price: 1499 }
    ]
  },
  study_abroad: { 
    label: "Visa & Study Abroad", 
    category: "Consulting / Immigration",
    imageSrc: "/images/sectors/visa.png",
    icon: Globe, 
    textColor: "text-sky-700",
    description: "Trust-building website students ko attract karne aur counseling sessions book karne ke liye.",
    features: ["Country Guides", "Success Stories", "Eligibility Checker Form", "Counselor Profiles"],
    basePrice: 8999,
    addons: [
      { id: "document_portal", name: "Secure Doc Upload Portal", price: 2999 },
      { id: "crs_calc", name: "Interactive CRS Calculator", price: 1999 }
    ]
  },

  // 6. HEALTH & FITNESS
  fitness_gym: { 
    label: "Gyms & Yoga Studios", 
    category: "Fitness / Health",
    imageSrc: "/images/sectors/gym.png",
    icon: Dumbbell, 
    textColor: "text-zinc-800",
    description: "High-energy website memberships bechne aur personal training sessions book karne ke liye.",
    features: ["Class Schedules", "Trainer Portfolios", "Membership Subscriptions", "Transformation Gallery"],
    basePrice: 5999,
    addons: [
      { id: "diet_gen", name: "Automated Diet Plan PDF", price: 1499 },
      { id: "attendance_tracker", name: "Member Check-in Portal", price: 2499 }
    ]
  },
  clinic_doctor: { 
    label: "Dental & Private Clinics", 
    category: "Healthcare / Medical",
    imageSrc: "/images/sectors/clinic.png",
    icon: Stethoscope, 
    textColor: "text-teal-600",
    description: "Professional medical website patients ka trust jeetne aur OPD appointments manage karne ke liye.",
    features: ["Doctor Credentials", "Treatment List", "OPD Booking System", "Patient FAQs"],
    basePrice: 7999,
    addons: [
      { id: "teleconsult", name: "Video Consult Gateway", price: 3999 },
      { id: "prescription_upload", name: "Secure Report Upload", price: 1999 }
    ]
  },

  // 7. AUTO & LOCAL SERVICES
  auto_detailing: { 
    label: "Car Detailing & PPF", 
    category: "Automotive / Services",
    imageSrc: "/images/sectors/car.png",
    icon: Car, 
    textColor: "text-red-600",
    description: "Premium dark-mode website high-ticket ceramic coating aur PPF services bechne ke liye.",
    features: ["Before/After Sliders", "Service Packages", "Workshop Location", "Quick Quote Form"],
    basePrice: 6999,
    addons: [
      { id: "booking_calendar", name: "Bay Booking Calendar", price: 1999 },
      { id: "warranty_tracker", name: "Digital Warranty Portal", price: 2499 }
    ]
  },
  home_services: { 
    label: "Home Services (AC/Plumbing)", 
    category: "Local Agencies",
    imageSrc: "/images/sectors/repair.png",
    icon: Wrench, 
    textColor: "text-blue-600",
    description: "High-converting landing page taaki local Google searches se aapko direct calls aayein.",
    features: ["Click-to-Call Buttons", "Service Areas Map", "Trust Badges", "Emergency Service Form"],
    basePrice: 2999,
    addons: [
      { id: "gmb_api", name: "Google Reviews Sync", price: 999 },
      { id: "whatsapp_bot", name: "Automated WhatsApp Triage", price: 1499 }
    ]
  },

  // 8. RETAIL & D2C
  boutique_fashion: { 
    label: "Ethnic Wear Boutiques", 
    category: "Fashion / Retail",
    imageSrc: "/images/sectors/boutique.png",
    icon: Shirt, 
    textColor: "text-purple-700",
    description: "Elegant online store aapke custom designs aur designer suits ko all-India bechne ke liye.",
    features: ["Lookbook Layout", "Size Customization Form", "UPI Checkout", "New Arrivals Section"],
    basePrice: 8999,
    addons: [
      { id: "measurement_ui", name: "Interactive Measurement Guide", price: 2999 },
      { id: "video_shopping", name: "Video Call Shopping Setup", price: 1999 }
    ]
  },
  jewelry_store: { 
    label: "Custom Jewelry Brands", 
    category: "Luxury / Retail",
    imageSrc: "/images/sectors/jewelry.png",
    icon: Gem, 
    textColor: "text-yellow-600",
    description: "Trust-focused luxury e-commerce experience gold, silver aur artificial jewelry ke liye.",
    features: ["High-Res Zoom Galleries", "Purity Certificates", "Gift Packaging Ops", "Secure Checkout"],
    basePrice: 13999,
    addons: [
      { id: "gold_rate_api", name: "Live Gold Rate Calculator", price: 3999 },
      { id: "virtual_tryon", name: "AR Virtual Try-on (Basic)", price: 4999 }
    ]
  },
  organic_d2c: { 
    label: "Organic & Ayurveda D2C", 
    category: "E-commerce / Health",
    imageSrc: "/images/sectors/organic.png",
    icon: Leaf, 
    textColor: "text-emerald-600",
    description: "Clean, trust-building e-commerce store aapke natural skincare aur wellness products ke liye.",
    features: ["Ingredient Highlights", "Fast Checkout", "Subscription Models", "Insta Feed Sync"],
    basePrice: 9999,
    addons: [
      { id: "shiprocket_sync", name: "Shiprocket Auto-Dispatch", price: 2499 },
      { id: "abandoned_cart", name: "WhatsApp Cart Recovery", price: 1999 }
    ]
  },

  // 9. B2B & PROFESSIONAL SERVICES
  b2b_manufacturer: { 
    label: "Manufacturers & Wholesalers", 
    category: "B2B / Industrial",
    imageSrc: "/images/sectors/factory.png",
    icon: Factory, 
    textColor: "text-slate-600",
    description: "Corporate website bulk orders lene aur factory infrastructure ko showcase karne ke liye.",
    features: ["Product Catalogs", "Bulk Inquiry Forms", "Certifications Badges", "Export Details"],
    basePrice: 14999,
    addons: [
      { id: "rfq_system", name: "Automated RFQ System", price: 3999 },
      { id: "distributor_portal", name: "Private Distributor Login", price: 4999 }
    ]
  },
  ca_finance: { 
    label: "CAs & Tax Consultants", 
    category: "Finance / Legal",
    imageSrc: "/images/sectors/finance.png",
    icon: Calculator, 
    textColor: "text-cyan-700",
    description: "Professional firm website taaki aap corporate clients aur ITR filings easily attract kar sakein.",
    features: ["Service Breakdowns", "Important Deadlines", "Client Document Portal", "Consult Booking"],
    basePrice: 6999,
    addons: [
      { id: "tax_calc", name: "Income Tax Calculator UI", price: 1999 },
      { id: "secure_vault", name: "Encrypted File Vault", price: 3999 }
    ]
  },
  
  // 10. TRAVEL
  travel_agency: { 
    label: "Tour & Travel Agencies", 
    category: "Travel / Tourism",
    imageSrc: "/images/sectors/travel.png",
    icon: Plane, 
    textColor: "text-blue-500",
    description: "Visual-heavy website custom tour packages aur holiday itineraries sell karne ke liye.",
    features: ["Destination Galleries", "Detailed Itineraries", "Inquiry Forms", "Customer Reviews"],
    basePrice: 8999,
    addons: [
      { id: "dynamic_pricing", name: "Date-Based Pricing Engine", price: 3999 },
      { id: "whatsapp_itinerary", name: "Auto WhatsApp Itinerary", price: 1999 }
    ]
  }
};