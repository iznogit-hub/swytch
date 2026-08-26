import { 
  Globe, Radio, Target, Cpu, History, Fingerprint, 
  Crosshair, ShoppingCart, Gamepad2, Link as LinkIcon,
  UserCheck, Coins, ShieldCheck, Rocket, TrendingUp, Share2
} from "lucide-react";

export const LOYALTIES_CORE_TECH = [
  { title: "Super Fast Website (Under 1s)", detail: "Instant page loading on any mobile phone. Your site loads in less than 1 second, ranks higher on Google, and gets you more customers.", icon: Cpu },
  { title: "Transparent Wallet & Tracking", detail: "Every rupee and credit you spend is clearly tracked. See your live project status, marketing results, and progress in your dashboard.", icon: History },
  { title: "Modern Premium Design", detail: "Clean, stylish layouts designed for mobile screens. Looks professional, builds instant trust, and turns visitors into paying customers.", icon: Fingerprint }
];

export const THE_UPGRADES = [
  { id: "01", title: "FREE CUSTOM WEBSITE", subtitle: "Your Digital Foundation", desc: "We build a fast, 1-3 page informational website completely for free. Just answer 3 simple questions in your dashboard to get started.", icon: Globe, credits: "0 CREDITS", timeline: "48 Hours", avgResults: "A clean online presence", details: ["Answer 3 simple questions", "We design and build your website", "Connect your own domain (e.g., yourname.com)"] },
  { id: "02", title: "ONLINE STORE (E-COMMERCE)", subtitle: "Start Selling Online", desc: "Turn your free website into a full online store. Includes UPI and card payments, shopping cart, product catalog, and easy order tracking.", icon: ShoppingCart, credits: "10 CREDITS", timeline: "5 Days", avgResults: "Fully working online store", details: ["Direct UPI and card checkout", "Shopping cart and product catalog", "Simple order management dashboard"] },
  { id: "03", title: "3D & INTERACTIVE DEMOS", subtitle: "Stand Out from Competitors", desc: "Add interactive 3D graphics, product view simulators, or mini-games directly on your website to impress visitors.", icon: Gamepad2, credits: "20 CREDITS", timeline: "14 Days", avgResults: "High visitor engagement", details: ["Custom interactive 3D view", "Works smoothly on mobile phones", "Touch-friendly controls"] },
  { id: "04", title: "NEWS & MEDIA ARTICLES", subtitle: "Get Featured in the News", desc: "Publish your business story on 50+ popular news websites. We write the article, you review and approve it with 1 click, and we get it published.", icon: Share2, credits: "15 CREDITS", timeline: "3–5 Days", avgResults: "50+ published news links", details: ["Professional article written for you", "1-click review and approval", "Live links report with all published articles"] },
  { id: "05", title: "TOP FINANCIAL NEWS SITES", subtitle: "Build Huge Authority", desc: "Get your brand published on major global financial websites like Yahoo Finance and Bloomberg to build massive trust with clients.", icon: Radio, credits: "20 CREDITS", timeline: "7 Days", avgResults: "Published on top news portals", details: ["High-impact business story", "Sent to top news networks", "Live published links on Yahoo Finance"] },
  { id: "06", title: "INFLUENCER PROMO SURGE", subtitle: "Reach Thousands of People", desc: "Promote your business through active social media pages in your exact industry. We match your niche and share your message to thousands of active followers.", icon: Target, credits: "20 CREDITS", timeline: "48 Hours", avgResults: "10k–50k targeted views", details: ["Matched with your niche audience", "Custom post / video created", "Live view analytics"] },
];

export const DEPLOYMENT_STEPS = [
  { number: "01", title: "ANSWER 3 SIMPLE QUESTIONS", icon: UserCheck, duration: "2 Minutes", detail: "Sign in with Google. Give us your business name, a 1-sentence description of what you do, and pick your favorite style. That is all we need.", yourRole: "Answer 3 quick questions.", ourRole: "Set up your project workspace.", checkpoints: ["Account Created", "Questions Answered"] },
  { number: "02", title: "FREE WEBSITE LAUNCH", icon: Globe, duration: "48 Hours", detail: "Our team builds your high-speed, custom website based on your answers. You can watch the progress bar move in real time in your dashboard.", yourRole: "Relax and check the progress.", ourRole: "Design, code, and launch your site.", checkpoints: ["Design Ready", "Website Live"] },
  { number: "03", title: "ADD CREDITS EASILY", icon: Coins, duration: "Instant", detail: "Want extra features or marketing? Add credits securely using UPI or Card. Credits are added instantly to your wallet.", yourRole: "Choose a credit pack.", ourRole: "Instantly update your balance.", checkpoints: ["UPI Payment verified", "Credits added"] },
  { number: "04", title: "CHOOSE YOUR UPGRADES", icon: ShieldCheck, duration: "5 Minutes", detail: "Spend credits on upgrades (like an Online Store, 3D Demos) or marketing (News Articles, Influencer Promos). Give us the task details with 1 click.", yourRole: "Pick what you want.", ourRole: "Start working on your task.", checkpoints: ["Upgrade chosen", "Task started"] },
  { number: "05", title: "100% TRANSPARENT TRACKING", icon: Rocket, duration: "Fast", detail: "We do all the technical work. No need for endless phone calls. You see live updates in your dashboard from 'In Progress' to 'Live'.", yourRole: "Approve drafts with 1 click.", ourRole: "Deliver the finished work.", checkpoints: ["Draft ready", "Project live"] },
];

export const SUCCESS_STORIES = [
  { client: "ZEPHYR PAY — Fintech App", result: "Published on Yahoo Finance in 7 Days", quote: "“The dashboard is super simple. I bought 20 credits, ordered the News PR, approved the draft in 1 click, and it was live on Yahoo Finance. Zero meetings, zero headache.”", avatar: "Z", weapons: "Free Website + News PR", timeline: "7 days to live publication" },
  { client: "NEXUS GAMING — Gaming Studio", result: "3D Game on website + 14k visitors", quote: "“They added an interactive 3D game demo directly to our free website in 2 weeks. Then we used credits for an influencer shoutout. Everything was tracked transparently.”", avatar: "N", weapons: "Free Site + 3D Demo + Influencer Promo", timeline: "21 days to full launch" },
  { client: "VOLT CHARGE — EV Chargers", result: "Started selling online in 5 days", quote: "“We started with the free informational site. When we were ready to sell chargers online, we clicked the E-commerce upgrade. 5 days later, we were accepting online UPI payments.”", avatar: "V", weapons: "Free Site + Online Store Upgrade", timeline: "5 days to first sale" }
];

export const FAQ_ITEMS = [
  { q: "Is the website really free?", a: "Yes, 100% free. We build a high-quality 1-to-3 page informational website for your business. We do this because we know that once you see our speed and quality, you will love using our platform for your upgrades and marketing." },
  { q: "How does the Credit system work?", a: "You add credits securely using UPI or cards. You can then use those credits inside your dashboard for upgrades (like adding an online store) or marketing (like news articles or influencer promotions). Credits never expire." },
  { q: "How is this different from traditional agencies?", a: "Traditional marketing agencies take weeks, charge big monthly retainers, and keep you waiting with endless phone calls. With Exorrhiza, everything is tracked live inside your dashboard with clear progress bars and 1-click approvals." },
  { q: "Can I accept direct UPI payments from customers?", a: "Yes! When you add the Online Store or Starter/Growth packs, customers can pay you directly using UPI (Google Pay, PhonePe, Paytm, BHIM) with 0% middleman commission going straight to your bank account." },
  { q: "Do I have to do boring phone calls or meetings?", a: "No. Everything works directly inside the web dashboard. You answer a few simple questions, we build and launch the site, and you track the live progress anytime. Zero unnecessary calls required." },
];