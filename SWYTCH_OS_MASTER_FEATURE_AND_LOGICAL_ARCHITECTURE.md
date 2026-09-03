# SWYTCH OS: Master Feature Guide & Logical Architecture Manual

**System Identity:** SWYTCH OS (v3.2.0)  
**Meta App ID:** `861417216100392` (Graph API v23.0 & Llama 3)  
**Production Domain:** `https://loyalties.space`  
**Target Personas:**  
- **`@amber` (`usr_amber_owner` / `@st33ngy_n33ga`)**: Organization Owner, Tech Lead, System Administrator.  
- **`@naina_850k` (`usr_naina_creator`)**: Primary Talent, Content Lead, Verified Meta Tester (850,000+ Reach).  

---

## 1. Executive Genesis: Why SWYTCH OS Exists (The Logical Need)

### The Core Problem SWYTCH OS Solves
Modern social platforms (Instagram, Facebook, Threads) heavily penalize automated third-party tools that rely on generic SaaS solutions (e.g., Buffer, Hootsuite, ManyChat). These generic tools suffer from:
1. **Shared IP Deprecations & Algorithmic Downgrading:** Posts published via shared SaaS App IDs receive less organic reach on the Explore page.
2. **Meta Developer Mode Constraints:** External OAuth logins and public lead scraping are strictly prohibited for unverified business apps, leading to immediate developer bans if attempted.
3. **No Native Multi-Tenant Co-Authorship:** Standard creator tools cannot orchestrate seamless, simultaneous cross-posting between an administrative account (`@amber`) and a high-reach creator (`@naina_850k`) while preserving cryptographic token boundaries.
4. **Latency in Local File Delivery:** Meta Graph API requires public CDN endpoints to fetch video binaries for Reels container creation. Creators uploading local `.mp4` files from mobile or desktop have no native way to stage files directly into a compliant, range-supported public CDN.

### The SWYTCH OS Solution
SWYTCH OS is a **private, enterprise-grade creator distribution and algorithmic telemetry operating system**. It bypasses all SaaS limitations by:
- Operating directly under your own verified Meta App (`861417216100392`) on your owned domain (`loyalties.space`).
- Staging local media files directly on your server disk with public CDN URLs ingested by Graph API v23.0.
- Encrypting all user tokens with hardware-grade **AES-256-GCM** keyrings.
- Providing real-time **Algo-Matrix Telemetry** measuring second-by-second viewer retention curves, viral ratios, and Facebook Meaningful Social Interaction (MSI) scores.

---

## 2. Exhaustive Feature-by-Feature Directory & Operational Guide

---

### MODULE 1: Executive Mission Control & Multi-Tenant Cockpit
- **Route:** `/dashboard`
- **UI File:** `src/app/(app)/dashboard/page.tsx`
- **Component File:** `src/components/swytch/dashboard-shell.tsx`

#### 1. The Logical Need
Content operations require immediate, unified situational awareness without clicking through dozens of sub-menus. The executive cockpit bridges administrative monitoring (API rate limits, server uptime, key versions) with creative performance (live reach, follower velocity, viral ratios).

#### 2. Features & Capabilities
1. **Instant Multi-Tenant Switcher:**
   - Seamlessly flips session context between `@amber` (Owner) and `@naina_850k` (Creator).
   - Writes tenant selection into HTTP cookie `swytch_active_tenant` and header `x-user-id`.
2. **Algorithmic Telemetry Cards:**
   - Displays live 30-day reach, follower growth, viral explore ratio, and average watch completion percentage.
3. **Meta Graph Rate-Limit Gauge:**
   - Tracks actual Graph API quota headroom (0–100%) parsed dynamically from Meta's response headers (`x-business-use-case-usage`, `x-app-usage`).
4. **Quick Dispatch Studio:**
   - Immediate input widget to drop quick announcements or viral thoughts into the scheduling pipeline without loading the full publishing screen.

#### 3. How to Use
1. Navigate to `/dashboard`.
2. To switch tenant perspective, click the profile avatar dropdown in the upper right. Select either `@st33ngy_n33ga` (Amber Kumar) or `@naina_850k` (Naina).
3. Review the top 4 status indicators:
   - **Viral Ratio:** Target $\ge 3.0\%$ for Explore feed recommendation.
   - **Shelf-Life Score:** Target $\ge 6.0\%$ for high long-term save rates.
   - **MSI Score:** Meaningful Social Interaction score tracking comment depth and shares.
   - **Rate Limit Headroom:** Ensure headroom remains $> 20\%$ before launching bulk operations.

---

### MODULE 2: Dual-Tenant Publishing Studio & CDN Media Stager
- **Route:** `/publishing`
- **API Endpoints:** `POST /api/upload`, `GET /api/upload`, `POST /api/connections`
- **Component File:** `src/components/swytch/publisher-screen.tsx`

#### 1. The Logical Need
Meta Graph API v23.0 **does not accept raw video streams via POST payload** for Instagram Reels container creation. Meta's ingestion servers demand a publicly reachable URL (`video_url`) with HTTP Range request support. Previously, users had to manually upload files to AWS S3 or Google Cloud Storage. SWYTCH OS integrates an internal, high-throughput file-staging pipeline that accepts files locally and instantly makes them available to Meta servers.

#### 2. Features & Capabilities
1. **Real-Time Streaming Media Upload (`/api/upload`):**
   - Supports `.mp4`, `.mov`, `.jpg`, `.jpeg`, `.png`, and `.webp` up to 200MB.
   - Saves file to disk at `public/uploads/reels/reel-[timestamp]-[uuid].[ext]`.
   - Returns public CDN link: `https://loyalties.space/uploads/reels/reel-*.mp4`.
   - Real-time `XMLHttpRequest` progress tracking shows percentage (0% $\to$ 100%) and MB transferred (`14.2 MB / 28.5 MB`).
2. **Automated Co-Authorship Injection:**
   - Automatically injects `@naina_850k` as co-author on `@amber` posts, and vice-versa.
   - Leverages Meta's Co-Author feature to publish the post simultaneously on both profile grids, multiplying reach across both audiences.
3. **Algorithmic Spintax Generator:**
   - Formats captions using `{Variation A|Variation B|Variation C}` syntax.
   - Generates unique textual variations for each platform to prevent Meta's spam filter from flagging cross-posted content as duplicate spam.
4. **Cross-Platform Target Matrix:**
   - Multi-select targets: Instagram Reels, Instagram Stories, Facebook Page Feed, Facebook Reels, and Threads.
5. **Smart Publishing Pacer & Scheduler:**
   - Instant dispatch or schedule for future peak-attention windows (e.g., Vedic high-attention window: 18:30–20:45 IST).

#### 3. How to Use
1. Navigate to `/publishing`.
2. Drag and drop your Reel video (`.mp4`) or thumbnail into the dropzone.
3. Watch the live upload progress bar. Upon completion, a green badge `✓ STAGED ON CDN` appears with the direct URL.
4. In the Caption editor, click **"Spintax Assist"** to automatically insert viral hooks and hashtags.
5. Under **Platform Targets**, toggle **Instagram Reel** and **Facebook Page**.
6. Ensure the **Co-Author Account** checkbox is enabled for `@naina_850k`.
7. Click **"Publish Now"** for immediate Graph API dispatch, or pick a date/time and click **"Schedule Reel"**.

---

### MODULE 3: Algo-Matrix Telemetry & Retention Curves
- **Route:** `/analytics/algo-matrix` (and `/analytics`)
- **API Endpoint:** `GET /api/analytics/algo-matrix`
- **Route Handler:** `src/app/api/analytics/algo-matrix/route.ts`

#### 1. The Logical Need
Traditional vanity metrics (likes, raw view counts) fail to explain *why* an Instagram Reel went viral or died at 300 views. Meta's recommendation algorithm is strictly governed by:
- Hook retention (seconds 0–3 dropoff rate)
- Completion rate (percentage watching to the final second)
- Viral Ratio (`(Shares / Reach) * 100`)
- Shelf-Life Score (`(Saves / Reach) * 100`)
- Non-Follower Reach % (`(Non-Follower Reach / Total Reach) * 100`)

The Algo-Matrix computes these mathematical formulas from live Graph telemetry and plots second-by-second curves.

#### 2. Features & Mathematical Formulas
1. **Viral Ratio ($\ge 3.0\%$):**
   $$\text{Viral Ratio} = \left(\frac{\text{Shares}}{\text{Reach}}\right) \times 100$$
   Triggers Explore page breakout when shares exceed 3 per 100 viewers.
2. **Shelf-Life Score ($\ge 6.0\%$):**
   $$\text{Shelf Life} = \left(\frac{\text{Saves}}{\text{Reach}}\right) \times 100$$
   Indicates evergreen content that Meta continues serving for 30–90 days post-publish.
3. **Facebook MSI (Meaningful Social Interaction):**
   $$\text{MSI Score} = (\text{Comments} \times 4) + (\text{Shares} \times 3) + (\text{Reactions} \times 1)$$
   The exact weighted formula used by Facebook to rank feed posts.
4. **Second-by-Second Video Retention Curve (0s – 60s):**
   - Plots current Reel performance against the 30-day creator benchmark.
   - Quantifies hook dropoff at second 3, second 10, second 30, and second 60.
5. **Superfan Contributor Leaderboard:**
   - Aggregates multi-platform interactions (comments, DMs, shares) into ranked community superfans.
6. **Zero-Mock Safety State:**
   - If an account has zero posts, it cleanly returns 0 metrics, empty arrays, and a message: *"No posts published yet. Dispatch your first Reel in Publishing Studio to populate live algorithmic curves."*

#### 3. How to Use
1. Navigate to `/analytics/algo-matrix`.
2. Inspect the **Retention Radar Graph**:
   - If second 0–3 dropoff is $> 25\%$, refine your initial visual hook and opening title.
   - If completion rate is $> 45\%$, your pacing and audio pairing are optimal.
3. Check the **Superfan Leaderboard** to identify top advocates for VIP broadcast drops and product seeding.

---

### MODULE 4: Connected Accounts Verifier & Profile Management
- **Routes:** `/team` and `/settings/connections`
- **API Endpoints:** `GET /api/connections`, `POST /api/connections`
- **Component File:** `src/components/swytch/team-screen.tsx`
- **Route Handler:** `src/app/api/connections/route.ts`

#### 1. The Logical Need
In multi-tenant operations, silent token degradation (e.g., token expired, permissions revoked, account unlinked) causes publishing jobs to fail silently in the background. The Connected Accounts Verifier performs an active, real-time HTTP ping to Meta Graph API v23.0 to verify token validity, permissions, and network round-trip latency.

#### 2. Features & Handshake Mechanics
1. **Zero-Mock Graph API Handshake:**
   - Calls `https://graph.facebook.com/v23.0/me?fields=id,name&access_token=${token}`.
   - Measures exact round-trip execution latency via `performance.now()`.
   - Returns real HTTP status codes (200 OK or 400/401 with Meta Graph API error details).
2. **Account Card Verification:**
   - **Amber Kumar (Owner):** Displays Meta Asset ID `10227481109972449`, Page Name `Shining Tarot FB Page`, handle `@st33ngy_n33ga`, and active latency badge (e.g., `512ms`).
   - **Naina (Creator):** Displays handle `@naina_850k`, 850k+ reach badge, Page Name `Naina Global Studio`.
3. **Session Switching & Profile Cookie:**
   - `POST /api/connections` accepts `{ targetUserId }` and updates the active session cookie with `SameSite=Lax`, `Path=/`, and 30-day expiration.
4. **Token Vault Updating:**
   - Allows updating the access token for any platform directly from the UI, encrypting it with AES-256-GCM before saving to disk.

#### 3. How to Use
1. Navigate to `/team` or `/settings/connections`.
2. Review the status indicators under **Connected Meta Channels**:
   - **Green Badge (`CONNECTED`):** Token is live, active, and verified with Meta Graph API v23.0.
   - **Red Badge (`ERROR`):** Token is expired or rejected. The error code and message are displayed in the diagnostics drawer.
3. To switch your active operating account, click **"Switch to Creator Profile"** on Naina's card, or **"Switch to Owner Profile"** on Amber's card.
4. To refresh a token, click **"Update Token"**, paste the new token string, and click **"Save to Vault"**.

---

### MODULE 5: Token Vault & Cryptographic Security Engine
- **Source Files:** `src/lib/user-token-bridge.ts`, `src/lib/crypto.ts`
- **Verification Suites:** `src/lib/phase1-2-verification.test.ts`, `scripts/live-production-audit.ts`

#### 1. The Logical Need
Storing plain-text Meta access tokens in database tables or environment variables is a critical security vulnerability. If a database backup leaks, an attacker gains permanent publishing and messaging access. SWYTCH OS implements an isolated cryptographic Token Vault using AES-256-GCM encryption with versioned keyrings.

#### 2. Features & Architecture
1. **AES-256-GCM Hardware-Grade Encryption:**
   - Each token is encrypted using an isolated 12-byte initialization vector (IV) and a 16-byte authentication tag (`authTag`).
   - Tamper-proof: Any modification to the ciphertext or auth tag throws an immediate authentication failure.
2. **Versioned Keyring Architecture (`KEY_STORE`):**
   - Active Key Version: `v1`.
   - Seamless legacy fallback: Supports decrypting older payloads encrypted with `v0` while seamlessly re-encrypting them to `v1`.
3. **Tenant Isolation:**
   - Tokens for `usr_amber_owner` and `usr_naina_creator` are stored in separate encrypted records. Updating Amber's tokens has zero effect on Naina's vault.
4. **Role-Based Token Inheritance:**
   - Verified organization owners (e.g., `iznoatwork@gmail.com`) can safely inherit organization-level assets. Creators (`creator` role) are strictly forbidden from inheriting organization tokens.
5. **Automated 60-Day Token Refresh Pipeline (`/api/cron/refresh-tokens`):**
   - Monitors token age and exchanges long-lived tokens with Meta Graph API before they expire.

#### 3. How to Use & CLI Audits
- To test the vault and verify real token decryption from the command line, run:
  ```powershell
  npx tsx scripts/live-production-audit.ts
  ```
- The script decrypts tokens for both Amber and Naina, displays their `EAA...` prefix, and validates handshake with Meta Graph API.

---

### MODULE 6: Ingress Fortress & Webhook Challenge Engine
- **Routes:** `/api/webhook`, `/api/webhook/instagram`, `/api/webhook/facebook`, `/api/webhook/whatsapp`
- **Source Files:** `src/lib/webhook-fortress.ts`, `src/lib/idempotency.ts`
- **Route Handler:** `src/app/api/webhook/route.ts`

#### 1. The Logical Need
Meta Webhooks require an endpoint that:
1. Responds to the initial verification GET challenge within **2 seconds** with the exact `hub.challenge` token.
2. Validates incoming POST payloads using HMAC SHA-256 signatures (`x-hub-signature-256`) to ensure the request genuinely originated from Meta.
3. Acknowledges incoming webhook POST requests within **sub-200ms** to prevent Meta from timing out and retrying the event in duplicate waves.

#### 2. Features & Handshake Mechanics
1. **Sub-20ms Subscription Challenge (GET):**
   - Validates `hub.mode === 'subscribe'` and verifies `hub.verify_token === process.env.META_VERIFY_TOKEN`.
   - Returns the plaintext `hub.challenge` integer in `< 20ms`.
2. **HMAC SHA-256 Cryptographic Verification:**
   - Computes `crypto.createHmac('sha256', META_APP_SECRET).update(rawBody).digest('hex')`.
   - Uses `crypto.timingSafeEqual` to prevent timing attacks.
3. **Idempotency & Duplicate Suppression Engine:**
   - Tracks unique message IDs (`mid.*`) and event IDs in an LRU memory cache with a 24-hour TTL. Duplicate webhook retries from Meta are immediately acknowledged with `200 OK` but skipped from re-processing.
4. **Non-Blocking Queue Offloader:**
   - Immediately writes the incoming event into the processing buffer and returns `NextResponse.json({ success: true }, { status: 200 })` in $< 50\text{ms}$.

#### 3. How to Configure in Meta App Dashboard
1. Go to **Meta App Dashboard $\to$ Webhooks $\to$ Instagram / Page**.
2. **Callback URL:** `https://loyalties.space/api/webhook`
3. **Verify Token:** `swytch_meta_verify_token_dev_861417216100392`
4. Click **"Verify and Save"**. Meta will verify the endpoint in $< 100\text{ms}$.

---

### MODULE 7: Meta AI & Llama 3 Viral Copilot
- **Routes:** `/advisor`, `POST /api/meta-ai`
- **Source Files:** `src/lib/meta-ai.ts`, `src/app/api/meta-ai/route.ts`
- **Component File:** `src/components/swytch/command-center.tsx`

#### 1. The Logical Need
Creating high-converting captions, hashtags, and personalized comment responses is mentally exhausting and slow. Generic ChatGPT prompts lack context regarding Vedic astrology transits, Indian market nuances, product tagging, and platform-specific hook structures. The Meta AI Copilot integrates Llama 3 parameters directly into the creator workflow.

#### 2. Features & Parameters
1. **Production Guard (Zero Fake Quotes):**
   - Throws an explicit HTTP 500 error (`CRITICAL: LLAMA_API_KEY environment variable is missing or unconfigured`) if the live AI service key is missing, completely preventing mock or canned quotes from polluting production.
2. **3-Hook Caption Generation:**
   - Model: `llama3-70b` (temperature: 0.7, max tokens: 800).
   - Generates 3 distinct angles for every post:
     - *Hook 1: Direct Astrological Insight* (Clarity & urgency)
     - *Hook 2: Stop-the-Scroll Pattern Interrupt* (Curiosity & FOMO)
     - *Hook 3: Unexpected Blessings / Listicle* (High-retention structure)
3. **Smart DM Personalized Inbound Replier:**
   - Synthesizes user comment context, past purchase history, and product recommendations into conversational responses.
4. **Vedic Panchang & Nakshatra Generator:**
   - Produces daily planetary transit alignments and gemstone recommendations in Hinglish or English.

#### 3. How to Use
1. Open the `/advisor` page or click the **AI Copilot** button in `/publishing`.
2. Enter your content topic (e.g., *"Mercury Retrograde in Gemini Tarot Predictions"*).
3. Click **"Generate Viral Hooks"**.
4. Select your favorite of the 3 generated caption angles, and click **"Apply to Reel"**.

---

### MODULE 8: Supervised Background Worker Cluster
- **Script File:** `scripts/worker-cluster.ts`
- **Configuration:** `pm2.config.js`
- **Cron Endpoints:** `/api/cron/*`

#### 1. The Logical Need
Web requests in Next.js serverless functions are ephemeral—they terminate after execution. Scheduled video uploads, database syncs, and rate-limit governance require a continuously running, supervised background daemon.

#### 2. Supervised Cluster Architecture
The cluster runs via **PM2** with two dedicated processes:
1. **`swytch-web`**: The high-speed Next.js server handling UI routing, API routes, and webhooks.
2. **`swytch-worker`**: The continuous daemon running scheduled cron routines:
   - **`publish-scheduled` (Every 60s):** Scans the publication queue. If a post's scheduled timestamp has arrived, it stages the media, requests container creation from Meta Graph API, and publishes the Reel.
   - **Anti-Ban Organic Delay:** Enforces a random 30–90 second jitter between dispatches to mimic natural human behavior.
   - **`sync-analytics-to-firestore` (Every 15m):** Caches analytics into Firestore for sub-15ms dashboard page loads.
   - **`refresh-tokens` (Daily):** Proactively rotates access tokens approaching their 60-day expiration window.
   - **`backup-tokens` (Daily):** Creates timestamped AES-encrypted backups.

#### 3. PM2 Management Commands
- **Start or Restart Cluster:**
  ```powershell
  pm2 restart pm2.config.js
  ```
- **Inspect Live Logs:**
  ```powershell
  pm2 logs swytch-worker
  ```
- **Check Memory & Status:**
  ```powershell
  pm2 status
  ```

---

### MODULE 9: Meta App Review & Legal Compliance Suite
- **Routes:** `/privacy`, `/terms`, `/data-deletion`, `/data-deletion/status`
- **Verification:** `scripts/launch-checklist.ts`

#### 1. The Logical Need
Meta Developer Mode approval and App Review mandate strict, accessible legal documentation, privacy policies, terms of service, and a functional **User Data Deletion Callback**. If a user removes your app in their Facebook settings, Meta's servers send an automated request to your data deletion endpoint.

#### 2. Features & Handshake Mechanics
1. **GDPR/CCPA Data Policy (`/privacy` & `/terms`):**
   - Publicly hosted, zero-auth compliance pages explicitly outlining data retention, encryption standards, and zero third-party data sales.
2. **Data Deletion Callback (`POST /api/data-deletion`):**
   - Parses Meta's signed request using HMAC SHA-256.
   - Generates a unique tracking confirmation code (e.g., `del_1725400000_abcd`).
   - Returns JSON containing `url` and `confirmation_code`:
     ```json
     {
       "url": "https://loyalties.space/data-deletion/status?id=del_...",
       "confirmation_code": "del_..."
     }
     ```
3. **Data Deletion Status Viewer (`/data-deletion/status`):**
   - Allows users to enter their confirmation code to verify that their stored tokens, logs, and telemetry data have been permanently purged.

---

## 3. End-to-End Operational Workflows (Runbooks)

### Runbook A: Publishing a High-Retention Co-Authored Reel
1. **Prepare Asset:** Record your vertical video (`.mp4`, 1080x1920, 30–60 fps).
2. **Stage Media:** Open `https://loyalties.space/publishing`. Drop your `.mp4` into the dropzone. Observe the streaming progress reach 100% and confirm the `✓ STAGED ON CDN` badge appears.
3. **Generate Caption:** Click **AI Assist**. Input your core theme. Select an attention-grabbing hook and Spintax caption.
4. **Target Distribution:** Check **Instagram Reel** and **Facebook Page**. Verify the Co-Author checkbox is selected for `@naina_850k`.
5. **Execute Dispatch:** Click **"Publish Now"**.
6. **Telemetry Verification:** Within 15 minutes of publication, open `/analytics/algo-matrix` to inspect your initial 3-second hook retention and viral explore ratio.

### Runbook B: Monthly Token Rotation & Health Audit
1. Open `https://loyalties.space/team`.
2. Inspect the **Connected Meta Channels** cards. Confirm latency is $< 800\text{ms}$ and status is `CONNECTED`.
3. In your terminal, run the automated diagnostic script:
   ```powershell
   npx tsx scripts/live-production-audit.ts
   ```
4. Verify that all 4 checks pass:
   - Staging directory writable
   - Amber Token decrypted
   - Naina Token decrypted
   - Live Meta Graph API handshake returned HTTP 200 with Asset ID `10227481109972449`.

---

## 4. Architectural Summary Table

| Module | Route / File | Core Dependency | Security / Compliance |
|---|---|---|---|
| **Executive Cockpit** | `/dashboard` | React, Framer Motion, Zustand | Session cookie tenant isolation |
| **Publishing Studio** | `/publishing` | Next.js API Routes, XHR Streaming | 200MB size limit, MIME whitelist |
| **Media Staging** | `/api/upload` | Node.js `fs/promises`, UUID | Range request streaming support |
| **Algo-Matrix** | `/analytics/algo-matrix` | Firestore Analytics, Meta Graph | Mathematical retention formulas |
| **Account Verifier** | `/team`, `/settings/connections` | Meta Graph API v23.0 (`/me`) | Live `performance.now()` latency |
| **Token Vault** | `src/lib/user-token-bridge.ts` | Node.js `crypto` | AES-256-GCM, Versioned Keyring v1 |
| **Ingress Fortress** | `/api/webhook/*` | Meta Webhook Engine | HMAC SHA-256 `timingSafeEqual` |
| **AI Copilot** | `/advisor`, `/api/meta-ai` | Llama 3 70B | Zero-mock HTTP 500 guard |
| **Worker Cluster** | `scripts/worker-cluster.ts` | PM2, Node Cron | Rate-limit governor, 30–90s jitter |
| **Compliance Suite** | `/privacy`, `/data-deletion` | Meta App Review Engine | Signed request deletion callbacks |

---
*SWYTCH OS — Built for high-leverage creator distribution, uncompromised security, and algorithmic domination.*
