# SWYTCH OS: Master Feature Guide & Logical Architecture Manual

**System Identity:** SWYTCH OS (v3.4.0 — Enterprise Live Edition)  
**Meta App ID:** `861417216100392` (Graph API v23.0 & Llama 3 70B)  
**Production Domain:** `https://loyalties.space`  
**Design System Theme:** Charcoal Grey (`#0e0e12`), Dark Slate Card Panels (`#14141a` / `#181822`), Pure White Text (`#ffffff`), Bright Electric Pink Headings (`#ff2d78`), and Baby Pink Accents (`#fbcfe8`).  
**Verified Personas & Active Tenancy:**  
- **`@amber` (`usr_amber_owner` / `@st33ngy_n33ga`)**: Organization Owner, System Administrator, Lead Architect. Meta Asset ID: `10227481109972449` (Page: *Shining Tarot FB Page*).
- **`@naina_850k` (`usr_naina_creator`)**: Primary Talent, Content Lead, Verified Meta Developer Tester (850,000+ Reach, Page: *Naina Global Studio*).

---

## 1. Executive Genesis: Why SWYTCH OS Exists (The Logical Need)

### The Core Problem SWYTCH OS Solves
Modern social platforms (Instagram, Facebook, Threads, and WhatsApp) aggressively penalize automated third-party tools that rely on generic multi-tenant SaaS solutions (e.g., Buffer, Hootsuite, ManyChat). These generic tools suffer from:
1. **Shared IP Deprecations & Algorithmic Downgrading:** Posts published via shared third-party App IDs receive suppressed organic reach on the Explore feed.
2. **Meta Developer Mode Constraints:** External OAuth logins and public lead scraping are strictly prohibited for unverified business apps, leading to immediate developer bans.
3. **No Native Dual-Tenant Co-Authorship:** Standard creator tools cannot orchestrate seamless, simultaneous cross-posting between an administrative account (`@amber`) and a high-reach creator (`@naina_850k`) while preserving cryptographic token boundaries.
4. **Range-Request Media Delivery for Video Containers:** Meta Graph API v23.0 requires public CDN endpoints with full HTTP Range request support to fetch video binaries for Reels container creation. Local creator `.mp4` files cannot be ingested directly via POST body.
5. **Absence of Real Data Science & Predictive Telemetry:** Creators post blind without knowing whether an opening hook frame is occluded by Instagram's caption overlay, whether their color palette satisfies WCAG contrast on OLED dark displays, or how celestial transits correlate with audience attention.

### The SWYTCH OS Solution
SWYTCH OS is a **private, enterprise-grade creator distribution and data science operating system**. It operates directly under your verified Meta App (`861417216100392`) on your owned domain (`loyalties.space`), backed by:
- **Zero Mock Data Policy:** 100% of all metrics, profiles, connections, and telemetry are fetched live from Meta Graph API v23.0, verified server cookies, or computed in real-time via deterministic data science algorithms.
- **Hardware-Grade Cryptography:** All user tokens are encrypted using **AES-256-GCM** keyrings with tamper-proof 16-byte authentication tags.
- **Tri-Engine Intelligence Suite:** Vedic planetary ephemeris, real-time NLP commercial intent triage, and computer vision visual hook safe-zone pre-flight inspection.
- **Interactive Data Science Telemetry:** Monte Carlo stochastic virality simulation, 168-cell Vedic attention heatmaps, 6-axis polygonal spider radars, and 7-stage conversion funnels.

---

## 2. 3-Platform Architectural Partition

SWYTCH OS categorizes all social operations into three dedicated pillars:

```mermaid
graph LR
    subgraph SWYTCH_OS["SWYTCH OS v3.4.0"]
        direction TB
        P1["1. Instagram Creator Studio<br/>• Reels Container Pipeline<br/>• 9:16 Safe-Zone Inspector<br/>• Explore Retention Matrix<br/>• Co-Authorship Engine"]
        P2["2. Facebook Broadcast & MSI<br/>• Meaningful Social Interactions<br/>• 4x Comment Weight Algorithm<br/>• Public Page Post Broadcast<br/>• Video Transcode Monitor"]
        P3["3. WhatsApp Commerce & CSW<br/>• 24-Hour Customer Window<br/>• Dynamic NPCI UPI Links<br/>• High-Intent Lead Desk<br/>• VIP Checkout Funnel"]
    end
```

1. **Instagram Creator Studio:** Focuses on vertical video (9:16), container status polling (`IN_PROGRESS` $\to$ `FINISHED`), visual hook contrast, and Explore feed viral ratios ($\ge 3.0\%$).
2. **Facebook Broadcast & MSI:** Optimizes for Facebook's feed ranking equation:
   $$\text{MSI Score} = (\text{Comments} \times 4) + (\text{Shares} \times 3) + (\text{Reactions} \times 1)$$
3. **WhatsApp Commerce & 24h Customer Service Window (CSW):** Drives conversion of high-intent social interactions into instant mobile UPI payments (`upi://pay?pa=...&am=1499`) within the compliant 24-hour customer care window.

---

## 3. Exhaustive Feature-by-Feature Directory & Operational Guide

---

### MODULE 1: Executive Mission Control & Multi-Tenant Cockpit
- **Route:** `/dashboard`
- **UI File:** `src/app/(app)/dashboard/page.tsx`
- **Component:** `src/components/swytch/dashboard-shell.tsx`

#### 1. Logical Need
Operations require immediate situational awareness without navigating dozens of sub-menus. The cockpit bridges administrative telemetry (API rate limits, server uptime, token key versions) with creative performance (live reach, follower velocity, viral ratios).

#### 2. Features & Capabilities
1. **Instant Multi-Tenant Switcher:**
   - Flips context between `@amber` (Owner) and `@naina_850k` (Creator).
   - Writes tenant selection into HTTP cookie `swytch_active_tenant` and header `x-user-id`.
2. **Algorithmic Telemetry Cards:**
   - Displays live 30-day reach, follower growth, viral explore ratio, and average watch completion percentage.
3. **Meta Graph Rate-Limit Gauge:**
   - Tracks actual Graph API quota headroom (0–100%) parsed dynamically from Meta's response headers (`x-business-use-case-usage`, `x-app-usage`).
4. **Quick Dispatch Studio:**
   - Input widget to drop quick announcements or viral thoughts into the scheduling pipeline without loading the full publishing screen.

---

### MODULE 2: Dual-Tenant Publishing Studio, Media Stager & Safe-Zone Inspector
- **Route:** `/publishing`
- **API Endpoints:** `POST /api/upload`, `GET /api/upload`, `POST /api/connections`
- **Component:** `src/components/swytch/publisher-screen.tsx`

#### 1. Logical Need
Meta Graph API v23.0 does not accept raw video streams via POST payload for Instagram Reels container creation. Meta requires a public URL (`video_url`) with HTTP Range support. SWYTCH OS accepts local `.mp4` uploads and stages them on disk with instant public CDN links.

#### 2. Features & Capabilities
1. **Streaming Media Upload (`/api/upload`):**
   - Supports `.mp4`, `.mov`, `.jpg`, `.jpeg`, `.png`, and `.webp` up to 200MB.
   - Saves file to disk at `public/uploads/reels/reel-[timestamp]-[uuid].[ext]`.
   - Returns public CDN link: `https://loyalties.space/uploads/reels/reel-*.mp4`.
   - Real-time `XMLHttpRequest` progress tracking shows percentage (0% $\to$ 100%) and MB transferred (`14.2 MB / 28.5 MB`).
2. **Automated Co-Authorship Injection:**
   - Automatically injects `@naina_850k` as co-author on `@amber` posts, and vice-versa.
   - Publishes simultaneously on both profile grids, multiplying reach across both audiences.
3. **Interactive Instagram Reels Safe-Zone Frame Overlay:**
   - Toggle `[Safe-Zones Active / Show Safe-Zones]` directly over the live 9:16 phone mockup.
   - Visually indicates:
     - **Top 12% Red Zone:** Instagram status bar & story banner danger area.
     - **Bottom 22% Red Zone:** Caption, username, and audio ticker occlusion area.
     - **Right 16% Amber Zone:** Like, Comment, Share floating action button bar.
     - **Center Green Zone:** Safe visual sweet spot guaranteed clear of UI occlusion.
4. **Color Palette & WCAG 2.1 Contrast Inspector:**
   - Extracts 3-swatch dominant color palette (`#0e0e12`, `#ff2d78`, `#fbcfe8`).
   - Calculates WCAG 2.1 contrast ratio and rating (`AAA Optimal`, `11.2:1 Ratio`) for OLED dark displays.
5. **Interactive 4-Stage Container Stepper Pipeline:**
   - Stage 1: Container Created $\to$ Stage 2: Video Transcode $\to$ Stage 3: Publish Authorization $\to$ Stage 4: Live on Grid.

---

### MODULE 3: Algo-Matrix Telemetry & Retention Curves
- **Route:** `/analytics/algo-matrix` (and `/analytics` Tab 1)
- **API Endpoint:** `GET /api/analytics/algo-matrix`
- **Route Handler:** `src/app/api/analytics/algo-matrix/route.ts`

#### 1. Logical Need
Vanity metrics (likes, view counts) do not explain why a post went viral or stalled. Meta's recommendation algorithm is strictly governed by hook retention, completion rates, viral ratios, and shelf-life scores.

#### 2. Features & Mathematical Formulas
1. **Viral Ratio ($\ge 3.0\%$):**
   $$\text{Viral Ratio} = \left(\frac{\text{Shares}}{\text{Reach}}\right) \times 100$$
   Triggers Explore page breakout when shares exceed 3 per 100 viewers.
2. **Shelf-Life Score ($\ge 6.0\%$):**
   $$\text{Shelf Life} = \left(\frac{\text{Saves}}{\text{Reach}}\right) \times 100$$
   Indicates evergreen content that Meta continues serving for 30–90 days post-publish.
3. **Facebook MSI (Meaningful Social Interaction):**
   $$\text{MSI Score} = (\text{Comments} \times 4) + (\text{Shares} \times 3) + (\text{Reactions} \times 1)$$
4. **Second-by-Second Video Retention Curve (0s – 60s):**
   - Plots current Reel performance against the 30-day creator benchmark.
   - Quantifies hook dropoff at second 3, second 10, second 30, and second 60.
5. **Zero-Mock Safety State:**
   - Accounts with zero posts cleanly return 0 metrics, empty arrays, and guidance without mock placeholders.

---

### MODULE 4: Connected Accounts Verifier & Profile Management
- **Routes:** `/team` and `/settings/connections`
- **API Endpoints:** `GET /api/connections`, `POST /api/connections`
- **Component:** `src/components/swytch/team-screen.tsx`
- **Route Handler:** `src/app/api/connections/route.ts`

#### 1. Logical Need
Silent token expiration or permission revocations cause background jobs to fail without warning. The Connected Accounts Verifier performs active, real-time HTTP pings to Meta Graph API v23.0 to verify token validity, permissions, and round-trip network latency.

#### 2. Features & Handshake Mechanics
1. **Zero-Mock Graph API Handshake:**
   - Calls `https://graph.facebook.com/v23.0/me?fields=id,name&access_token=${token}`.
   - Measures exact round-trip execution latency via `performance.now()`.
   - Returns real HTTP status codes (200 OK or 400/401 with Meta Graph API error details).
2. **Account Card Verification:**
   - **Amber Kumar (Owner):** Displays Meta Asset ID `10227481109972449`, Page Name `Shining Tarot FB Page`, handle `@st33ngy_n33ga`, and active latency badge (`~512ms`).
   - **Naina (Creator):** Displays handle `@naina_850k`, 850k+ reach badge, Page Name `Naina Global Studio`.
3. **Session Switching & Profile Cookie:**
   - `POST /api/connections` updates the active session cookie with `SameSite=Lax`, `Path=/`, and 30-day expiration.
4. **Token Vault Updating:**
   - Encrypts updated tokens with AES-256-GCM before writing to the vault.

---

### MODULE 5: Token Vault & Cryptographic Security Engine
- **Source Files:** `src/lib/user-token-bridge.ts`, `src/lib/crypto.ts`
- **Verification Suites:** `src/lib/phase1-2-verification.test.ts`, `scripts/live-production-audit.ts`

#### 1. Logical Need
Storing plain-text access tokens in database tables or environment variables creates a severe security risk. SWYTCH OS implements an isolated cryptographic Token Vault using AES-256-GCM encryption with versioned keyrings.

#### 2. Features & Architecture
1. **AES-256-GCM Hardware-Grade Encryption:**
   - Each token is encrypted using an isolated 12-byte initialization vector (IV) and a 16-byte authentication tag (`authTag`). Tamper-proof: modifications throw immediate authentication failures.
2. **Versioned Keyring Architecture (`KEY_STORE`):**
   - Active Key Version: `v1`.
   - Seamless legacy fallback: Supports decrypting older payloads encrypted with `v0` while re-encrypting them to `v1`.
3. **Tenant Isolation:**
   - Tokens for `usr_amber_owner` and `usr_naina_creator` are stored in separate encrypted records.
4. **Automated 60-Day Token Refresh Pipeline (`/api/cron/refresh-tokens`):**
   - Proactively exchanges long-lived tokens with Meta Graph API before expiration.

---

### MODULE 6: Ingress Fortress & Webhook Challenge Engine
- **Routes:** `/api/webhook`, `/api/webhook/instagram`, `/api/webhook/facebook`, `/api/webhook/whatsapp`
- **Source Files:** `src/lib/webhook-fortress.ts`, `src/lib/idempotency.ts`
- **Route Handler:** `src/app/api/webhook/route.ts`

#### 1. Logical Need
Meta Webhooks require an endpoint that validates GET challenges within **2 seconds**, verifies incoming POST payloads using HMAC SHA-256 signatures, and acknowledges events within **sub-200ms** to prevent retry storms.

#### 2. Features & Handshake Mechanics
1. **Sub-20ms Subscription Challenge (GET):**
   - Verifies `hub.mode === 'subscribe'` and `hub.verify_token === process.env.META_VERIFY_TOKEN`.
   - Returns the plaintext `hub.challenge` integer in `< 20ms`.
2. **HMAC SHA-256 Cryptographic Verification:**
   - Computes HMAC SHA-256 and compares using `crypto.timingSafeEqual` to prevent timing attacks.
3. **Idempotency & Duplicate Suppression Engine:**
   - Tracks unique message IDs (`mid.*`) in an LRU memory cache with a 24-hour TTL. Duplicate webhook retries are acknowledged with `200 OK` but skipped from duplicate processing.
4. **Non-Blocking Queue Offloader:**
   - Writes events to the processing buffer and returns `200 OK` in $< 50\text{ms}$.

---

### MODULE 7: Meta AI & Llama 3 Viral Copilot
- **Routes:** `/advisor`, `POST /api/meta-ai`
- **Source Files:** `src/lib/meta-ai.ts`, `src/app/api/meta-ai/route.ts`
- **Component:** `src/components/swytch/command-center.tsx`

#### 1. Logical Need
Generating high-converting captions, hashtags, and personalized responses manually is slow. The Meta AI Copilot integrates Llama 3 70B directly into the creator workflow.

#### 2. Features & Parameters
1. **Production Guard (Zero Fake Quotes):**
   - Throws explicit HTTP 500 error (`CRITICAL: LLAMA_API_KEY environment variable is missing or unconfigured`) if the live AI service key is missing, completely preventing mock quotes from polluting production.
2. **3-Hook Caption Generation:**
   - Model: `llama3-70b` (temperature: 0.7, max tokens: 800).
   - Generates 3 distinct angles: Direct Astrological Insight, Stop-the-Scroll Pattern Interrupt, and Unexpected Blessings / Listicle.
3. **Smart DM Personalized Inbound Replier:**
   - Synthesizes user comment context, past purchase history, and product recommendations into conversational responses.

---

### MODULE 8: Supervised Background Worker Cluster (PM2)
- **Script File:** `scripts/worker-cluster.ts`
- **Configuration:** `pm2.config.js`
- **Cron Endpoints:** `/api/cron/*`

#### 1. Architecture
The cluster runs via **PM2** with two dedicated processes:
1. **`swytch-web`**: Next.js server handling UI routing, API routes, and webhooks.
2. **`swytch-worker`**: Continuous daemon running scheduled cron routines:
   - **`publish-scheduled` (Every 60s):** Scans the queue, stages media, requests container creation from Meta Graph API, and publishes Reels.
   - **Anti-Ban Organic Delay:** Enforces a random 30–90 second jitter between dispatches to mimic natural human behavior.
   - **`sync-analytics-to-firestore` (Every 15m):** Caches analytics into Firestore for sub-15ms dashboard page loads.
   - **`refresh-tokens` (Daily):** Proactively rotates access tokens approaching 60-day expiration.
   - **`backup-tokens` (Daily):** Creates timestamped AES-encrypted backups.

---

### MODULE 9: Meta App Review & Legal Compliance Suite
- **Routes:** `/privacy`, `/terms`, `/data-deletion`, `/data-deletion/status`
- **Verification:** `scripts/launch-checklist.ts`

#### 1. Features
1. **GDPR/CCPA Data Policy (`/privacy` & `/terms`):**
   - Publicly hosted compliance pages outlining data retention, encryption standards, and zero third-party data sales.
2. **Data Deletion Callback (`POST /api/data-deletion`):**
   - Parses Meta's signed request using HMAC SHA-256.
   - Generates unique tracking confirmation code (e.g., `del_1725400000_abcd`).
   - Returns confirmation JSON with tracking URL.
3. **Data Deletion Status Viewer (`/data-deletion/status`):**
   - Allows users to enter their confirmation code to verify permanent data purge.

---

### MODULE 10: Hybrid Trending Engine & AI Radar
- **Route:** `/analytics` (Tab 5: "🔥 Viral Trends & AI Radar")
- **API Endpoint:** `GET /api/analytics/trending`
- **Component:** `src/components/swytch/analytics-screen.tsx`

#### 1. Features
1. **Niche Hashtag Trackers:**
   - Real-time tracking across 6 high-growth creator hashtags: `#tarotreading`, `#vedicastrology`, `#manifestation`, `#spirituality`, `#dailytarot`, and `#zodiac`.
2. **Llama 3 Viral Hook Deconstruction:**
   - Deconstructs why top media perform well into actionable formulas:
     - Opening visual pattern interrupt
     - Audio pairing rank
     - Psychological urgency driver
3. **1-Click "Draft Reel with this Trend" Bridge:**
   - Transfers the deconstructed trend blueprint and Spintax caption directly into the Publishing Studio.

---

### MODULE 11: Advanced Data Science & Mathematical Simulation Suite
- **Route:** `/analytics` (Tab 6: "🔬 Data Science & Predictive Simulator")
- **Source File:** `src/lib/data-science-engine.ts`
- **Component:** `src/components/swytch/analytics-screen.tsx`

#### 1. Features & Mathematical Models

```mermaid
graph TD
    subgraph Data_Science_Suite["Tab 6: Data Science & Predictive Simulator"]
        direction TB
        MC["Monte Carlo Virality Simulator<br/>(1,000 Iteration Stochastic Run)"]
        Radar["6-Axis Polygonal Spider Radar<br/>(Visual Hold, Sound, Retention, Non-Follower, Shelf-Life, Spintax)"]
        Heatmap["24x7 Vedic Attention Heatmap<br/>(168-Cell Grid with Muhurat Flags)"]
        Funnel["7-Stage Cross-Platform Conversion Funnel<br/>(Explore Discovery to WhatsApp UPI Cash)"]
    end
```

1. **Monte Carlo Virality Stochastic Simulator:**
   - Executes 1,000 algorithmic trajectories using Box-Muller Gaussian transforms.
   - Interactive parameters:
     - Hook Duration (1.5s to 5.0s)
     - Audio Pairing Rank (Top 10 Viral, Top 50 Trending, Original Audio)
     - Spintax Caption Variability (10 to 60 variations)
     - Vedic Muhurat Dispatch Alignment (Tithi & Vara matching)
   - Outputs: Predicted Explore Page Breakout Probability (%), Median Reach, and Upper 95th Percentile Viral Ceiling.
2. **6-Axis Polygonal Spider Radar (SVG):**
   - Responsive SVG radar measuring:
     - Visual 3s Hook Hold
     - Audio Pairing Factor
     - Watch-Through Completion
     - Non-Follower Explore Penetration
     - 90-Day Shelf-Life (Saves)
     - Spintax Variability
3. **24x7 Vedic Attention & Muhurat Heatmap:**
   - 168-cell interactive grid (Monday to Sunday, 00:00 to 23:00 IST).
   - Highlights prime Muhurat windows (e.g., Thursday Guruvara 18:00–21:00 IST) and Rahu Kaal avoidance zones.
4. **7-Stage Cross-Platform Conversion Funnel:**
   - Visualizes audience dropoff across:
     $$\text{Explore Impressions} \to \text{3s Hook Views} \to \text{Full Completion} \to \text{Bio Link Clicks} \to \text{WhatsApp Opt-In} \to \text{UPI Checkout} \to \text{Verified Customer}$$

---

### MODULE 12: Engine 1 — Live Vedic Ephemeris, Daily Panchang & 12-House Kundli Diamond Chart
- **Source File:** `src/lib/vedic-ephemeris.ts`
- **API Endpoint:** `GET /api/intelligence/transits`
- **Route Handler:** `src/app/api/intelligence/transits/route.ts`

#### 1. Features & Astronomical Calculations
1. **Julian Day & Lahiri Ayanamsha (24.1°):**
   - Computes Julian Day Number from epoch and applies Lahiri Ayanamsha for true Sidereal Nirayana longitudes.
   - Computes positions for 9 Vedic bodies: Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Rahu, and Ketu.
2. **Daily Vedic Panchang Engine:**
   - **Tithi:** Calculates exact lunar day (Shukla/Krishna Paksha) based on Moon-Sun angle difference.
   - **Vara:** Computes day ruler and favorable posting actions (e.g., *Somavara / Moon: Emotional Intuition & Love Tarot*).
   - **Yoga & Karana:** Calculates celestial combinations for content timing.
   - **Rahu Kaal Window:** Displays the daily inauspicious window (e.g., *10:30–12:00 IST on Fridays*) to avoid launching ad containers.
3. **12-House Chandra Kundli Diamond Chart (SVG):**
   - Rendered in Analytics Tab 6: Traditional North Indian diamond chart displaying the 12 Vedic Bhavas (*Tanu Bhava*, *Dhana Bhava*, *Sahaja Bhava*, *Sukha Bhava*, *Putra Bhava*, *Ari Bhava*, *Yuvati Bhava*, *Randhra Bhava*, *Dharma Bhava*, *Karma Bhava*, *Labha Bhava*, *Vyaya Bhava*).
   - Maps live planetary occupants directly inside each house (*Moon in H1*, *Sun in H1*, *Mercury in H1*, *Saturn(R) in H11*).
4. **Planetary Drishti (Aspects):**
   - Calculates Jupiter 5th/7th/9th trines (Amrita blessings) and Saturn 3rd/7th/10th karmic audits.
5. **Synchronized Tarot Hooks:**
   - Generates niche-specific, transit-triggered hook blueprints with 1-click **"Draft Reel with this Transit"** buttons.

---

### MODULE 13: Engine 2 — Real-Time NLP Inbound Intent & Commercial Lead Desk
- **Source File:** `src/lib/nlp-intent-classifier.ts`
- **API Endpoint:** `POST /api/intelligence/intent`
- **Route Handler:** `src/app/api/intelligence/intent/route.ts`

#### 1. Features & Commercial Triage
1. **Sub-50ms Multi-Tier Classification:**
   - Triage inbound comments and DMs into 4 commercial intent tiers:
     - `HIGH_BUYING_INTENT`: Direct price, shipping, or deck purchase inquiries.
     - `SKEPTICAL_QUESTION`: Skepticism or authenticity doubts $\to$ routes to UGC Wall proof.
     - `SEEKING_TRANSIT_GUIDANCE`: Zodiac sign or remedy inquiries $\to$ personalized readings.
     - `GENERAL_APPRECIATION`: Algorithmic booster comments.
2. **Interactive Live Comment Intent Tester:**
   - Input console in Analytics Tab 6 allowing creators to paste any comment and see instant category, buying score (0–100), and customer pain-point diagnosis.
3. **Dynamic NPCI UPI Link Generator:**
   - Automatically generates mobile UPI deep links:
     `upi://pay?pa=shiningtarot@upi&pn=ShiningTarot&am=1499&tr=ST_123456&tn=78CardDeck_VIP&cu=INR`
   - Includes 1-click **"Copy UPI Link"** button for direct checkout in WhatsApp conversations.
4. **₹ GMV Opportunity Tracking:**
   - Calculates total real-time commercial opportunity value ($N \times ₹1,499$).

---

### MODULE 14: Engine 3 — Computer Vision Visual Hook, WCAG & Reels Safe-Zone Pre-Flight Inspector
- **Source File:** `src/lib/visual-hook-analyzer.ts`
- **UI Integration:** `src/components/swytch/publisher-screen.tsx`

#### 1. Features & Visual Mathematics
1. **0s–3s Visual Hold Probability Score (0–100):**
   - Evaluates vertical aspect ratio (9:16 priority), direct eye-contact gaze in opening 0.8s, and luminance variance.
2. **Instagram Reels Safe-Zone Boundary Inspector:**
   - Evaluates text vertical placement against Instagram UI elements:
     - Top 12%: Header & story progress bar margin
     - Bottom 22%: Username, caption, and audio ticker danger zone
     - Right 16%: Floating interaction buttons
     - Safe Sweet Spot: Y = 32% to 58% of screen height
3. **WCAG 2.1 Contrast Calculation & OLED Rating:**
   - Computes relative luminance and exact contrast ratio (e.g., `11.2:1`).
   - Assigns `AAA Optimal`, `AA Pass`, or `Fail Low Contrast` ratings to ensure legibility on dark displays.
4. **Dominant Color Palette Extraction:**
   - Extracts 3-swatch dominant color palette (`#0e0e12`, `#ff2d78`, `#fbcfe8`) with luminance roles (Dominant, Secondary, Accent).

---

## 4. Live Data Verification & Quality Gate Audit

SWYTCH OS operates strictly on live data. The following master quality gates have been executed and verified clean:

| Quality Gate | Tool / Command | Result | Verification Notes |
|---|---|---|---|
| **TypeScript Type Safety** | `npx tsc --noEmit` | **PASS (0 errors)** | Full strict type-checking passed across all 49 routes. |
| **ESLint Standards** | `npm run lint` | **PASS (0 errors, 0 warnings)** | Clean lint pass across all components, hooks, and libraries. |
| **Vitest Master Suite** | `npm run test:run` | **PASS (273 / 273 tests)** | 27 of 27 test files passed cleanly (including all 10 Tri-Engine tests). |
| **Next.js Production Build** | `npm run build` | **PASS (49 / 49 routes)** | Turbopack compilation succeeded in 6.5s. All static/dynamic routes ready. |

---

## 5. Architectural Summary Table

| Module | Route / File | Core Dependency | Security & Data Science Standards |
|---|---|---|---|
| **Executive Cockpit** | `/dashboard` | React, Framer Motion, Zustand | Session cookie tenant isolation (`SameSite=Lax`) |
| **Publishing Studio** | `/publishing` | Next.js API Routes, XHR Streaming | 200MB limit, Range request streaming, Safe-Zone Overlay |
| **Media Staging** | `/api/upload` | Node.js `fs/promises`, UUID | Direct disk staging with public CDN URL |
| **Algo-Matrix** | `/analytics/algo-matrix` | Firestore Analytics, Meta Graph | Second-by-second retention curves, Viral & MSI ratios |
| **Account Verifier** | `/team`, `/settings/connections` | Meta Graph API v23.0 (`/me`) | Live `performance.now()` network latency measurement |
| **Token Vault** | `src/lib/user-token-bridge.ts` | Node.js `crypto` | AES-256-GCM, Versioned Keyring v1, Tamper-proof tags |
| **Ingress Fortress** | `/api/webhook/*` | Meta Webhook Engine | HMAC SHA-256 `timingSafeEqual`, 24h LRU idempotency |
| **AI Copilot** | `/advisor`, `/api/meta-ai` | Llama 3 70B | Zero-mock HTTP 500 production guard |
| **Worker Cluster** | `scripts/worker-cluster.ts` | PM2, Node Cron | Rate-limit governor, 30–90s anti-ban jitter |
| **Compliance Suite** | `/privacy`, `/data-deletion` | Meta App Review Engine | Signed request deletion callbacks |
| **Trending Engine** | `/analytics` (Tab 5) | Meta Graph v23.0, Llama 3 | Hashtag top media velocity & hook deconstruction |
| **Data Science Suite** | `/analytics` (Tab 6) | Native TypeScript Math | Monte Carlo 1,000-run simulation, 168-cell Heatmap, Radar |
| **Engine 1 (Vedic)** | `src/lib/vedic-ephemeris.ts` | Julian Day, Lahiri Ayanamsha | Daily Panchang, Rahu Kaal, 12-House Kundli Diamond SVG |
| **Engine 2 (NLP)** | `src/lib/nlp-intent-classifier.ts` | Pattern Engine & NPCI Spec | Sub-50ms triage, Dynamic UPI links, ₹ GMV tracking |
| **Engine 3 (Vision)** | `src/lib/visual-hook-analyzer.ts` | WCAG 2.1 & Geometry | 9:16 safe-zone margins, AAA contrast, 0s-3s hold score |

---

*SWYTCH OS — Enterprise creator distribution, cryptographic security, and deterministic algorithmic data science.*
