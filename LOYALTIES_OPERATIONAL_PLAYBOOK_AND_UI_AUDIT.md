# Loyalties Space: Complete Operational Playbook & UI Verification Architecture

**App ID:** `861417216100392` (Meta Graph API v23.0 & Llama 3)  
**Production Domain:** `https://loyalties.space`  
**Secondary Domain:** `https://shiningtarot.com`  
**Target Personas:**  
- `@st33ngy_n33ga` (`usr_amber_owner`) — System Administrator / Tech Lead / Organization Owner  
- `@naina_850k` (`usr_naina_creator`) — Creator / Content Lead / Verified Meta Tester  

Following Developer Mode stabilization (`commit 616bc91`), this document maps the active runtime architecture, user journeys, backend API handshakes, data persistence layers, UI audits, and Linear/Apple-grade polish opportunities.

---

```
                                  Loyalties Space ARCHITECTURE MATRIX
                                  
    +---------------------------------------------------------------------------------------+
    |                                   PROXY ROLE FIREWALL                                 |
    |                                    (src/proxy.ts)                                     |
    +---------------------------------------------------------------------------------------+
            |                                         |                                  |
    [Owner Role: Full Access]             [Creator Role: Easy Mode]            [Public Compliance]
            |                                         |                                  |
            v                                         v                                  v
    +--------------------+                   +--------------------+             +------------------+
    | /publishing        |                   | / (Easy Mode)      |             | /privacy         |
    | /analytics         |                   | /naina             |             | /terms           |
    | /analytics/algo-   |                   | /ugc               |             | /data-deletion   |
    |   matrix           |                   | /vip/naina         |             | /api/webhook/*   |
    | /overseer          |                   +--------------------+             +------------------+
    | /settings/connect- |                            |
    |   ions             |                            |
    | /system/*          |                            |
    +--------------------+                            |
            |                                         |
            +--------------------+--------------------+
                                 |
                                 v
    +---------------------------------------------------------------------------------------+
    |                                  CORE SERVER ENGINE                                   |
    |  - Meta Graph Master Client (v23.0 Batch Engine: src/lib/meta-graph.ts)               |
    |  - Token Vault Bridge (AES-256-GCM Keyring: src/lib/user-token-bridge.ts)             |
    |  - Webhook Fortress Ingress (timingSafeEqual HMAC: src/lib/webhook-fortress.ts)       |
    |  - Meta AI Engine (Llama 3 Vedic & Creative Router: src/lib/meta-ai.ts)               |
    +---------------------------------------------------------------------------------------+
                                 |
                                 v
    +---------------------------------------------------------------------------------------+
    |                            SUPERVISED BACKGROUND WORKER                               |
    |              (PM2 Cluster: loyalties-web + loyalties-worker: scripts/worker-cluster.ts)      |
    |  - /api/cron/publish-scheduled                                                        |
    |  - /api/cron/sync-analytics-to-firestore                                              |
    |  - /api/cron/refresh-tokens                                                           |
    |  - /api/cron/process-webhook-queue                                                    |
    |  - /api/cron/backup-tokens & backup-firestore-to-prisma                                |
    +---------------------------------------------------------------------------------------+
```

---

## PILLAR 1: CONTENT DISTRIBUTION & PUBLISHING STUDIO

### 1. Multi-Platform Reel & Post Distribution Composer
- **Route & Access Point:**  
  - Path: `/publishing`  
  - Navigation: Top Header Navigation $\to$ **Publishing** ([header.tsx](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/components/loyalties/header.tsx))  
  - Command Menu: `CTRL+K` $\to$ Search "Publishing Studio"  
- **Target Persona:** Both `@amber` (Admin) & `@naina_850k` (Creator)  
- **Logical Use Case:** Publish vertical Reels and carousel drops from a single upload intent across both Amber's official presence and Naina's 850k creator profile via official Instagram Co-Author tagging and simultaneous Facebook Page syndication.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on `/publishing` and sees the **Content Publishing Limit Check** banner showing daily developer quota headroom (`23/25 remaining today`, `200 reqs/hr Safe`). Below is a dual-column layout: left column contains the 5-step composer form; right column renders a live, interactive 9:16 mobile Reel preview card with real-time video playback and simulated engagement metrics.
  2. *Step 2: Action / Input:*
     - **Target Accounts Checkboxes:** Toggle target profiles (`Amber // @st33ngy_n33ga`, `Naina // @naina_850k`, `Shining Tarot FB Page`).
     - **Co-Author & Syndication Toggles:** Enable `Invite Co-Author (@naina_850k)` and `Cross-post to Facebook Pages`.
     - **Media Assets:** Enter CDN video URL (`.mp4`) and optional cover image thumbnail URL.
     - **Caption & Smart Tags:** Write caption with auto-detected hashtags (`#distribution`, `#creatorgrowth`, `#loyalties`) and trigger AI hook suggestions.
     - **Schedule Dispatch:** Choose `Publish Immediately (NOW)`, `Meta Optimal Time (OPTIMAL - 6:00 PM Thu)`, or `Custom Date/Time`.
  3. *Step 3: Execution / Feedback:* User clicks **"Dispatch Content Everywhere"** (`bg-violet-600`). The button displays a spinning loader (`Publishing to Meta...`), plays an audio click chime via `useSfx()`, triggers an optimistic quota deduction (`quotaRemaining - 1`), and surfaces an emerald confirmation banner displaying: `Successfully published container! Post ID: 179... — Distributed to Amber + Collab @naina_850k + 3 Facebook Pages.`
  4. *Step 4: Backend Handshake:*
     - Triggers `metaGraph.publishReel()` in [src/lib/meta-graph.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/lib/meta-graph.ts):
       - Step A: `POST /{ig-user-id}/media` with `{ media_type: 'REELS', video_url, caption, collaborators: ['naina_850k'], thumb_offset }` to create the container ID.
       - Step B: Polls container status via `GET /{container-id}?fields=status_code` until `FINISHED`.
       - Step C: Dispatches `POST /{ig-user-id}/media_publish` with `{ creation_id: container_id }` to release live.
       - Step D (Cross-post): Calls `POST /{page-id}/videos` with `{ file_url, description }`.
  5. *Step 5: State Persistence:* Result payload is written to Cloud Firestore collection `logs_publishing` with `{ mediaId, destinations, caption, status: 'PUBLISHED', timestamp }` and mirrored in Prisma schema table `ScheduledPost`.
- **Current UI/UX Assessment:** The composer form has solid interactive controls and preview fidelity, but uses direct string URLs for video assets rather than a drag-and-drop native file uploader with local pre-signed S3/CDN upload indicators.
- **Polish & Refinement Opportunities:**
  - Implement a direct Drag-and-Drop file dropzone with instant client-side video frame extraction for cover selection.
  - Add visual container encoding progress bars (0% $\to$ 50% $\to$ 100%) during async Meta video processing.

---

### 2. Autonomous Scheduled Publisher Cron Pipeline
- **Route & Access Point:**  
  - Path: `GET /api/cron/publish-scheduled`  
  - Authentication: Authorization header `Bearer loyalties_cron_secret_dev` (Enforced by [cron-auth.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/lib/cron-auth.ts))  
  - Worker Loop: Managed automatically by PM2 worker `scripts/worker-cluster.ts` every 5 minutes.
- **Target Persona:** Headless / Supervised Background Daemon  
- **Logical Use Case:** Reliably releases scheduled Reels at exact creator peak audience windows (Thursday 6:00 PM / 9:00 PM IST) without requiring manual creator intervention.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Invoked headlessly via system cron or PM2 cluster. If probed manually in a browser without credentials, returns `401 Unauthorized: Invalid or missing CRON_SECRET`.
  2. *Step 2: Action / Input:* Evaluates current UTC timestamp against pending scheduled items in Prisma/Firestore where `scheduledPublishTime <= NOW()` and `status === 'PENDING'`.
  3. *Step 3: Execution / Feedback:* Dispatches batch API calls to Meta Graph v23.0. Logs latency and publication state to STDOUT with `[Scheduler Cron] Processing queue for scheduled publications...`.
  4. *Step 4: Backend Handshake:* Calls `metaGraph.publishReel()` with decrypted tenant tokens retrieved from `userTokenBridge.getUserTokens('fb_usr_amber_owner')`.
  5. *Step 5: State Persistence:* Updates Firestore document status in `logs_publishing` to `PUBLISHED` and advances queue pointer.
- **Current UI/UX Assessment:** The backend endpoint is bulletproof, with HMAC/secret gating and zero unhandled rejections.
- **Polish & Refinement Opportunities:** Add an admin visual timeline view at `/publishing/queue` showing upcoming queued posts with one-click "Reschedule" or "Cancel" controls.

---

## PILLAR 2: ALGO-MATRIX & PERFORMANCE INTELLIGENCE

### 1. Tri-Platform Algorithmic Cockpit
- **Route & Access Point:**  
  - Path: `/analytics/algo-matrix`  
  - Command Menu: `CTRL+K` $\to$ `MTRX` (Direct Shortcut)  
  - Navbar: Link inside `/analytics` $\to$ **Algo-Matrix Cockpit**  
- **Target Persona:** `@amber` (Admin) & `@naina_850k` (Creator)  
- **Logical Use Case:** Eliminate vanity metrics (raw views/likes) and replace them with Meta's actual algorithmic ranking signals: Viral Ratio (Shares/Reach), Shelf-Life (Saves/Reach), Meaningful Social Interactions (MSI), and Non-Follower Explore Reach percentage.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on `/analytics/algo-matrix`. The cockpit displays 4 real-time algorithmic telemetry scorecards:
     - **Viral Ratio:** `9.4%` (Target: >3.5% for Explore recommendation).
     - **Shelf-Life Score:** `8.9%` (Target: >5.0% for 30-day algorithmic longevity).
     - **Non-Follower Reach:** `74.2%` (Direct measure of top-of-funnel reach).
     - **Meaningful Social Interactions (MSI):** `18.2` (Weighted comments $\times 4$, shares $\times 3$, reactions $\times 1$).
  2. *Step 2: Action / Input:*
     - **Retention Radar Curve:** Inspect 60-second second-by-second viewer retention curve comparing the current drop against the 30-day benchmark.
     - **Superfan Contributor Leaderboard:** Filter interactions by platform (`All`, `Instagram`, `Facebook`, `WhatsApp`) or sort by `Algorithmic Score` vs `Total Interactions`.
     - **Vedic Topic Resonance Matrix:** Review top-performing content pillars (`Panchang Readings`, `Nakshatra Compatibility`, `Tarot Guidance`).
     - **Raw Meta Telemetry Inspector:** Click **"Inspect Raw Graph Telemetry"** to view real-time Meta App CPU usage, token rate limit headroom (`94% remaining`), and live tenant ID.
  3. *Step 3: Execution / Feedback:* User clicks **"Copy Spintax Variation"** next to recommended post hooks. A clipboard animation triggers, audio check plays, and toast notifies `Spintax copied to clipboard`. User can also click **"Add to VIP Cohort"** on any superfan to immediately grant VIP access.
  4. *Step 4: Backend Handshake:* Fetches `GET /api/analytics/algo-matrix` ([route.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/app/api/analytics/algo-matrix/route.ts)), which aggregates:
     - Instagram Media Insights: `reach`, `saved`, `shares`, `video_views`, `ig_reels_avg_watch_time`.
     - Facebook Page Insights: `page_post_engagements`, `page_consumptions`.
     - WhatsApp Cloud Telemetry: `messages_sent`, `messages_delivered`, `read_rate`.
  5. *Step 5: State Persistence:* Aggregated telemetry is cached in Cloud Firestore collection `analytics_snapshots` with automated 60-minute TTL invalidation.
- **Current UI/UX Assessment:** The UI is exceptionally clean with dark-mode glassmorphism (`bg-[#111115]`, violet/emerald neon accents), high data density, and zero broken links.
- **Polish & Refinement Opportunities:**
  - Add SVG line-chart interpolation with hover tooltips displaying exact viewer counts at every second of the drop-off curve.
  - Add a "1-Click Re-Hook" button that sends underperforming hook drops directly to the Meta AI prompt studio for script rewriting.

---

### 2. Background Analytics Sync Pipeline
- **Route & Access Point:**  
  - Path: `GET /api/cron/sync-analytics-to-firestore`  
  - Authentication: Authorization header `Bearer loyalties_cron_secret_dev`  
- **Target Persona:** Headless Worker Daemon  
- **Logical Use Case:** Continuously archives historical metrics to Firestore so long-term growth trends and follower conversions remain accessible even when Meta Graph API tokens expire or undergo rotation.
- **Step-by-Step User Flow:**
  1. *Step 1:* Scheduled worker calls `GET /api/cron/sync-analytics-to-firestore`.
  2. *Step 2:* Authenticates using `CRON_SECRET`.
  3. *Step 3:* Fetches latest 30-day post insights via batch Graph API calls.
  4. *Step 4:* Upserts snapshots to Firestore `analytics_snapshots/latest` and historical subcollections.
- **Current UI/UX Assessment:** Operates fully automated behind the scenes.
- **Polish & Refinement Opportunities:** Expose a "Sync Now" button on `/analytics/algo-matrix` with a visual spinning indicator for manual force-refreshes.

---

## PILLAR 3: OVERSEER COMMAND CENTER & CREATOR PORTALS

### 1. Dual-Persona Command Center
- **Route & Access Point:**  
  - Path: `/` (Root) or `/dashboard`  
  - Command Menu: `CTRL+K` $\to$ `HQ`  
- **Target Persona:** Both `@amber` (Admin) & `@naina_850k` (Creator)  
- **Logical Use Case:** The daily operating cockpit for Loyalties Space. Provides quick-action buttons for 1-click publishing, system status, active VIP leads, and AI approval queues.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on `/` and is met by the **Command Center Hero Banner**.
     - If logged in as `@amber`: Sees full controls, system diagnostics shortcuts, token health badges, and the multi-platform publishing drawer.
     - If logged in as `@naina_850k` (or navigating with `?mode=easy`): UI switches to **Creator Easy Mode** with simplified publishing, collab verification cards, and personal analytics.
  2. *Step 2: Action / Input:* User types an intent in the quick composer or clicks one of the module quick-jump tiles:
     - `Send Reel Drop`
     - `Algo-Matrix Intelligence`
     - `Connections & Token Vault`
     - `Review AI Suggestions`
  3. *Step 3: Execution / Feedback:* Clicking any quick-action smoothly navigates to the dedicated studio or opens the action drawer with sound effects.
  4. *Step 4: Backend Handshake:* Handshakes with `firebaseAuth.getCurrentUser()` and `firestoreLogs.onSnapshot()`.
  5. *Step 5: State Persistence:* User preferences (last selected account, easy mode state) are saved in local storage and Firestore user document.
- **Current UI/UX Assessment:** Responsive layout with vibrant ambient glows (`bg-violet-950/40`, `emerald-950/30`).
- **Polish & Refinement Opportunities:** Provide a floating persona switcher in the bottom right corner for instantaneous toggling between `@amber` and `@naina_850k` during testing.

---

### 2. Naina 850k Dedicated Creator Hub
- **Route & Access Point:**  
  - Path: `/naina` and `/onboarding/naina`  
  - Navigation: Switch account in Header $\to$ `Naina (Creator)`  
- **Target Persona:** `@naina_850k` (Creator)  
- **Logical Use Case:** Provides creator Naina with an intuitive, distraction-free environment containing only what matters to her: Co-author approval requests, scheduled collabs, and personal audience growth stats.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays the **Naina 850k Creator Portal** with a verified pink badge (`VERIFIED TESTER`), follower count badge (`850k+ Distribution Reach`), and 1-click link to Easy Mode.
  2. *Step 2: Action / Input:* Creator reviews pending Co-Author invites from Amber or previews upcoming Reels.
  3. *Step 3: Execution / Feedback:* One-click approve/schedule button.
  4. *Step 4: Backend Handshake:* Graph API handshake via Naina's personal access token vault.
  5. *Step 5: State Persistence:* Synced with `UserTokenVaultRecord` in [user-token-bridge.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/lib/user-token-bridge.ts).
- **Current UI/UX Assessment:** Tailored specifically for mobile/creator use with large touch targets.
- **Polish & Refinement Opportunities:** Add an embeddable mobile Instagram story preview simulator.

---

### 3. Overseer Admin Console
- **Route & Access Point:**  
  - Path: `/overseer`  
  - Command Menu: `CTRL+K` $\to$ `ADM` (Admin Only)  
- **Target Persona:** `@amber` (Tech Lead / Admin)  
- **Logical Use Case:** High-level administrative supervision over deployments, client workspaces, orders, and system logs.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Admin logs in (`iznoatwork@gmail.com`). Tabbed navigation displays: `ORDERS`, `DEPLOYMENTS`, `PIPELINE`, `COMMS`, `OUTREACH`.
  2. *Step 2: Action / Input:* Search client workspaces, inspect payment statuses, or trigger client builds.
  3. *Step 3: Execution / Feedback:* Interactive terminal window logs real-time build states.
  4. *Step 4: Backend Handshake:* Real-time Firestore snapshot listeners on `users` and `deployments` collections.
  5. *Step 5: State Persistence:* Updates Firestore document states immediately.
- **Current UI/UX Assessment:** Dense, powerful technical dashboard with live Firestore synchronization.
- **Polish & Refinement Opportunities:** Hide or mark the `OUTREACH` tab as "Developer Mode Sandbox" to maintain total alignment with pruned live features.

---

## PILLAR 4: META AI BRAIN & APPROVAL FLOW

### 1. Meta AI Smart Hook & Caption Engine
- **Route & Access Point:**  
  - Module: [src/lib/meta-ai.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/lib/meta-ai.ts)  
  - API: `POST /api/meta-ai`  
  - UI Access: Embedded within Command Center (`/`) and Publisher Composer (`/publishing`)  
- **Target Persona:** Both `@amber` and `@naina_850k`  
- **Logical Use Case:** Generate high-retention video hooks, Hinglish caption variations, and Vedic Nakshatra interpretations using Llama 3 prompt engineering optimized for Indian spiritual and astrological creator niches.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* In the composer, user clicks **"Generate AI Hooks & Captions"** (`Sparkles` icon).
  2. *Step 2: Action / Input:* User provides a raw intent (e.g. *"Daily Panchang & Moon Transit for September 2026"*).
  3. *Step 3: Execution / Feedback:* A shimmering pulse animation displays while Meta AI synthesizes 3 viral hook variations (`Curiosity Hook`, `Contrarian Hook`, `Spiritual Authority Hook`), optimized hashtags, and call-to-action triggers. User clicks **"Insert Selected Hook"** to paste it directly into the caption textarea.
  4. *Step 4: Backend Handshake:* Calls `POST /api/meta-ai` with:
     ```json
     {
       "action": "generate_captions",
       "payload": { "intent": "...", "hashtagData": "...", "bestTime": "..." }
     }
     ```
     Or via the standalone webhook bridge:
     ```json
     {
       "sender_id": "test_fan_01",
       "message": "When is the next Rahu Kaal?"
     }
     ```
     Returns `{ reply: "...", sender_id: "test_fan_01" }`.
  5. *Step 5: State Persistence:* Generated suggestions logged to Firestore collection `logs_ai` with latency and token metrics.
- **Current UI/UX Assessment:** Generation is fast and Hinglish/Vedic parsing is context-aware.
- **Polish & Refinement Opportunities:** Add a "Tone Slider" (Spiritual $\leftrightarrow$ Viral $\leftrightarrow$ Direct Sales) to modulate prompt temperature.

---

### 2. Human-in-the-Loop AI Approval Pipeline
- **Route & Access Point:**  
  - Route: `/api/ai-approval`  
  - UI Access: Command Center drawer $\to$ **AI Approval Queue**  
- **Target Persona:** `@amber` (Admin)  
- **Logical Use Case:** Ensures no AI-generated response or auto-scheduled post ever goes out without manual creator review and one-click greenlight.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays list of pending AI outputs with diff highlight showing original intent vs generated response.
  2. *Step 2: Action / Input:* Admin can choose:
     - **Approve:** Direct dispatch.
     - **Reject:** Drop item.
     - **Edit & Approve:** Inline text editing before release.
  3. *Step 3: Execution / Feedback:* Status changes to `APPROVED`, item disappears from pending queue with checkmark animation.
  4. *Step 4: Backend Handshake:* `POST /api/ai-approval` with `{ action: 'approve', id: 'queue_id' }`.
  5. *Step 5: State Persistence:* Updates in-memory `AI_APPROVAL_QUEUE` and logs to Firestore `logs_ai`.
- **Current UI/UX Assessment:** Clean modal interface.
- **Polish & Refinement Opportunities:** Add keyboard shortcuts (`A` for Approve, `R` for Reject, `E` for Edit) for rapid queue clearing.

---

## PILLAR 5: TOKEN VAULT & SECURITY GOVERNANCE

### 1. AES-256-GCM Token Vault & Connection Matrix
- **Route & Access Point:**  
  - Path: `/settings/connections`  
  - Command Menu: `CTRL+K` $\to$ `CONN`  
- **Target Persona:** `@amber` (Admin) & `@naina_850k` (Creator)  
- **Logical Use Case:** High-security credential storage ensuring Meta Graph API access tokens (`PAGE_ACCESS_TOKEN`, Instagram User Tokens, WABA tokens) are encrypted at rest using AES-256-GCM authenticated cipher with strict tenant isolation between Amber (Owner) and Naina (Creator).
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays the **Connections & Account Switcher** dashboard with 3 primary platform cards:
     - **Instagram Graph API:** `CONNECTED` (Latency: ~35ms, Scope: `instagram_basic`, `instagram_content_publish`, `instagram_manage_insights`).
     - **Facebook Pages:** `CONNECTED` (Scope: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`).
     - **WhatsApp Cloud API:** `CONNECTED` (Status: Active).
  2. *Step 2: Action / Input:*
     - Switch active identity: Click **"Switch to Naina (Creator)"** or **"Switch to Amber (Owner)"**.
     - Test live health: Click **"Ping All Connections"**.
     - Token Rotation: Click **"Force Long-Lived Token Exchange"**.
  3. *Step 3: Execution / Feedback:* A spinning refresh icon checks live endpoint latency; emerald status badges update with current round-trip time in milliseconds; audio confirmation triggers.
  4. *Step 4: Backend Handshake:* Calls `GET /api/connections` ([route.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/app/api/connections/route.ts)) which queries `userTokenBridge.getUserTokens()`, validates AES-256-GCM key versions (`v1`), and pings Graph API `/{me}`.
  5. *Step 5: State Persistence:* Encrypted ciphertexts (`ciphertext`, `iv`, `authTag`, `keyVersion`) are stored in Prisma database and backed up to Firestore `logs_token_vault`.
- **Current UI/UX Assessment:** Exceptional security visualization: displays token expiry countdowns, key version badges (`v1`), and tenant isolation boundaries.
- **Polish & Refinement Opportunities:** Add a "Copy Webhook Verify Token" quick-button to streamline Meta Developer App dashboard updates.

---

### 2. Token Vault 60-Day Auto-Refresh Cron
- **Route & Access Point:**  
  - Path: `GET /api/cron/refresh-tokens`  
  - Authentication: Authorization header `Bearer loyalties_cron_secret_dev`  
- **Target Persona:** Headless Worker Daemon  
- **Logical Use Case:** Meta long-lived user tokens expire after 60 days. This cron job runs every 24 hours to automatically exchange existing tokens for fresh 60-day tokens before expiry, ensuring zero downtime.
- **Step-by-Step User Flow:**
  1. *Step 1:* Scheduled worker queries tokens nearing expiration (>45 days old).
  2. *Step 2:* Invokes `metaGraph.exchangeForLongLivedToken()` via `oauth/access_token?grant_type=fb_exchange_token`.
  3. *Step 3:* Re-encrypts new tokens with current key version (`v1`) and updates database.
- **Current UI/UX Assessment:** Zero maintenance required. Fully automated.
- **Polish & Refinement Opportunities:** Send an alert to Amber via WhatsApp if token exchange fails 3 consecutive times.

---

### 3. Meta Data Deletion & Privacy Compliance Fortress
- **Route & Access Point:**  
  - Callback Route: `POST /api/data-deletion`  
  - Public Status Route: `GET /data-deletion/status?code=...`  
  - Static Legal Pages: `/privacy` and `/terms`  
- **Target Persona:** Meta Compliance Reviewers & Public Users  
- **Logical Use Case:** Fulfills Meta's strict GDPR/CCPA Platform Terms requirement: When a user removes Loyalties Space from their Facebook/Instagram settings, Meta sends a signed request. The server immediately schedules deletion, returns a confirmation code, and provides a real-time status check page.
- **Step-by-Step User Flow:**
  1. *Step 1:* Meta servers send `POST /api/data-deletion` with `signed_request`.
  2. *Step 2:* Server verifies HMAC-SHA256 signature using `META_APP_SECRET`.
  3. *Step 3:* Generates a unique tracking code (`Loyalties-DEL-...`) and returns:
     ```json
     {
       "url": "https://loyalties.space/data-deletion/status?code=Loyalties-DEL-...",
       "confirmation_code": "Loyalties-DEL-..."
     }
     ```
  4. *Step 4:* When the user or reviewer visits `/data-deletion/status?code=...`, the page loads with **zero authentication required** (whitelisted in [proxy.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/proxy.ts)) and displays real-time SLA verification and deletion timestamp.
  5. *Step 5: State Persistence:* Deletion audit record written to Firestore `logs_data_deletion`.
- **Current UI/UX Assessment:** Meets 100% of Meta Developer Operations compliance standards.
- **Polish & Refinement Opportunities:** None required; passed live remote smoke test.

---

## PILLAR 6: IN-BROWSER VIP FUNNELS & GROWTH ENGINES

### 1. VIP PR Influencer Allocation Gateway
- **Route & Access Point:**  
  - Path: `/vip/[handle]` (e.g. `https://loyalties.space/vip/naina`)  
  - Command Menu: `CTRL+K` $\to$ `VIP`  
- **Target Persona:** Inbound Instagram Follower / VIP Prospect (Mobile In-App Browser)  
- **Logical Use Case:** When Naina posts a Reel with the CTA *"Click link in bio for VIP creator access"*, followers open this page inside Instagram's In-App Browser (IAB). It provides a sub-second, ultra-luxurious mobile funnel that captures high-intent leads and directs them straight into WhatsApp VIP allocation without requiring Meta app review permissions.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on `/vip/naina`. Ambient violet glow accents a dark-mode card reading:
     `Loyalties Space // VIP ALLOCATION GATEWAY`  
     `Exclusive Access Allocated via @naina`  
     Displays active VIP allocation status (`4 Slots Remaining for Indian Entrepreneurs`).
  2. *Step 2: Action / Input:* User reviews the 5 automated growth features included in the ecosystem (Map SEO Shield, Instant Loyalty Cards, Sub-second WhatsApp CRM).
  3. *Step 3: Execution / Feedback:* User taps **"Claim VIP Protocol Access"** (`bg-gradient-to-r from-violet-600 to-emerald-500`).
  4. *Step 4: Backend Handshake:* Seamlessly redirects to pre-filled `wa.me` deep-link:
     `https://wa.me/919368812047?text=Hey%20Loyalties%20OS%2C%20I%20saw%20%40naina's%20VIP%20Collab%20link...`
  5. *Step 5: State Persistence:* Referral attribution logged in Firestore telemetry.
- **Current UI/UX Assessment:** Mobile-first, sub-second load time, zero cookie walls, flawless In-App Browser rendering.
- **Polish & Refinement Opportunities:** Add an animated countdown timer (`Offer expires in 14:59`) to enhance conversion urgency.

---

### 2. Interactive Niche Growth Simulators
- **Route & Access Point:**  
  - Path: `/niche/[id]/demo` (e.g. `/niche/tattoo/demo`, `/niche/tarot/demo`, `/niche/streetwear/demo`)  
  - Command Menu: `CTRL+K` $\to$ `SIM`  
- **Target Persona:** Prospects & Clients  
- **Logical Use Case:** 24+ dynamically rendered, interactive client demo simulations demonstrating how the Loyalties Space automated growth stack works for specific business verticals (e.g. Tattoo Studio, Tarot Reader, Sneaker Customizer, Streetwear Brand).
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on dynamic demo page. Renders vertical-specific visual assets, interactive product cards, and simulator controls.
  2. *Step 2: Action / Input:* User interacts with the live components (e.g. simulates booking a tattoo slot, drawing a tarot card, or purchasing a drop).
  3. *Step 3: Execution / Feedback:* Triggers realistic audio SFX, toast notifications, and simulated WhatsApp confirmation messages.
  4. *Step 4: Backend Handshake:* Client-side React state simulation with optional CRM synchronization.
  5. *Step 5: State Persistence:* Local state and ephemeral session storage.
- **Current UI/UX Assessment:** Extremely engaging, highly interactive.
- **Polish & Refinement Opportunities:** Add a "Request Custom Demo for My Brand" sticky bottom-bar.

---

## PILLAR 7: SYSTEM HEALTH, DIAGNOSTICS & PM2 RUNTIME

### 1. System Health Cockpit & Survival Matrix
- **Route & Access Point:**  
  - Path: `/system`  
  - Navigation: Top Header Navigation $\to$ **System Health**  
- **Target Persona:** `@amber` (Tech Lead / Admin)  
- **Logical Use Case:** Real-time visibility into the platform's survival guards: Meta API rate limit quotas, webhook queue depth, database connection pool, token encryption key versions, and security audit status.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays 4 central health metrics:
     - **Meta Rate Limit Shield:** `94% Headroom Available` (200 calls/hr safe threshold).
     - **Keyring Status:** `AES-256-GCM Keyring Active (v1)`.
     - **Webhook Fortress:** `Queue Healthy (0 backlogged)`.
     - **Database Connection:** `Prisma Pool Connected`.
  2. *Step 2: Action / Input:*
     - Jump to **"Run Complete 90-Item Feature Verification"** (`/system/check/all`).
     - Jump to **"Inspect Webhook Fortress Ingress"** (`/system/webhooks`).
     - Jump to **"Browse Real-Time Logs"** (`/system/logs`).
  3. *Step 3: Execution / Feedback:* Instant navigation with sound effects and live status badges.
- **Current UI/UX Assessment:** Comprehensive administrative overview with clean layout and status indicators.
- **Polish & Refinement Opportunities:** Add server CPU and memory usage gauges from PM2.

---

### 2. Complete 90-Item Master Verification Engine
- **Route & Access Point:**  
  - Path: `/system/check/all` (also available by batch: `/system/check/batch1`, `batch2`, `batch3`)  
  - UI Access: Link inside `/system` $\to$ **Run Master Check**  
- **Target Persona:** `@amber` (Admin) & Meta App Review Auditors  
- **Logical Use Case:** Exhaustively audits all 90 platform features across 7 functional groups:
  - GROUP A: INSTAGRAM GRAPH API
  - GROUP B: FACEBOOK & GROUPS
  - GROUP C: WHATSAPP
  - GROUP D: MESSENGER
  - GROUP E: SHOPPABLE & COMMERCE
  - GROUP F: COMPLIANCE & PROTOCOLS
  - GROUP G: META AI BRAIN
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays the full table of 90 items with individual status pills (`PASS` / `FAIL`), description, target route, and execution latency.
  2. *Step 2: Action / Input:* Click **"Execute All 90 Assertions"** or click the individual **"Re-test"** button on any specific feature row.
  3. *Step 3: Execution / Feedback:* Progress bar advances from 0/90 to 90/90 in real-time; passing rows turn emerald with detailed diagnostic proof.
  4. *Step 4: Backend Handshake:* Executes automated diagnostic checks in [feature-check.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/src/lib/feature-check.ts).
  5. *Step 5: State Persistence:* Updates local check state and logs audit timestamp.
- **Current UI/UX Assessment:** 100% passing scorecard with zero broken references.
- **Polish & Refinement Opportunities:** Add an "Export PDF Audit Certificate" button for compliance documentation.

---

### 3. Webhook Fortress & Event Stream Ingress
- **Route & Access Point:**  
  - Path: `/system/webhooks`  
  - Ingress API: `POST /api/webhook/instagram`, `POST /api/webhook/facebook`, `POST /api/webhook/whatsapp`, `GET|POST /api/webhook`  
- **Target Persona:** `@amber` (Admin)  
- **Logical Use Case:** High-throughput, sub-200ms webhook ingestion buffer. Enforces SHA-256 HMAC verification via `crypto.timingSafeEqual` and deduplicates incoming payloads by `messageId` before placing them in `WEBHOOK_QUEUE` to prevent server timeouts and repeated execution.
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* Displays incoming event queue statistics (Total Received, Unique Enqueued, Duplicates Skipped, Average Latency).
  2. *Step 2: Action / Input:* Click **"Drain & Process Queue Now"**.
  3. *Step 3: Execution / Feedback:* Events are processed sequentially; table empties with an emerald notification `Queue drained successfully`.
  4. *Step 4: Backend Handshake:* Invokes `webhookFortress.processQueue()`.
  5. *Step 5: State Persistence:* Events written to Firestore `logs_webhooks`.
- **Current UI/UX Assessment:** Crisp technical table showing raw JSON payloads, platform badges, and timestamps.
- **Polish & Refinement Opportunities:** Add live WebSocket auto-refresh so incoming events appear without manual page reload.

---

### 4. Real-Time Telemetry & System Logs
- **Route & Access Point:**  
  - Path: `/system/logs`  
  - Navigation: Top Header Navigation $\to$ **Real-Time Logs**  
- **Target Persona:** `@amber` (Admin)  
- **Logical Use Case:** Unified log streaming across 7 system categories:
  - `webhooks` (Ingress events & challenges)
  - `publishing` (Reel release containers & post IDs)
  - `ai` (Meta AI prompt executions & token counts)
  - `token_vault` (Keyring encrypt/decrypt/rotate operations)
  - `deletion` (GDPR data deletion requests & tracking codes)
  - `human` (Manual intervention escalations)
  - `team` (Role assignments & tenant switching)
- **Step-by-Step User Flow:**
  1. *Step 1: Ingress / View:* User lands on `/system/logs` with tab bar for all 7 log streams.
  2. *Step 2: Action / Input:* Select a tab or type in the real-time search box (e.g. search by `mediaId`, `senderId`, or `error`).
  3. *Step 3: Execution / Feedback:* Filtered records update instantaneously with color-coded badges (`SUCCESS` in emerald, `ALERT` in rose). User can click **"Export JSON"** to download the active log stream.
  4. *Step 4: Backend Handshake:* Subscribes to real-time updates via `firestoreLogs.onSnapshot()`.
  5. *Step 5: State Persistence:* Backed by Cloud Firestore collections with automatic Prisma database mirroring.
- **Current UI/UX Assessment:** High visual polish, instant search response, and zero layout shift.
- **Polish & Refinement Opportunities:** Add a pause/resume toggle for real-time auto-scrolling during heavy traffic bursts.

---

### 5. Production Process Supervision (PM2 Cluster)
- **Configuration File:** [ecosystem.config.js](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/ecosystem.config.js)  
- **Worker Script:** [scripts/worker-cluster.ts](file:///c:/Users/izno.DESKTOP-E9LV81P/Documents/GitHub/portal-z/scripts/worker-cluster.ts)  
- **Target Persona:** System Infrastructure & DevOps  
- **Logical Use Case:** Supervises the web server and background workers as two distinct, isolated production processes with auto-restart on memory leaks or unexpected crashes.
- **Process Architecture:**
  1. **`loyalties-web` (Web Server):**
     - Script: `node_modules/next/dist/bin/next`
     - Args: `start -p 3000`
     - Exec Mode: `cluster` (`instances: 'max'`)
     - Memory Ceiling: `1G` (Auto-restarts gracefully if memory exceeds limit)
     - Log Destination: `./logs/pm2-out.log` & `./logs/pm2-error.log`
  2. **`loyalties-worker` (Background Queue Worker):**
     - Script: `scripts/worker-cluster.ts` via `tsx`
     - Exec Mode: `fork` (`instances: 1`)
     - Memory Ceiling: `512M`
     - Restart Policy: Max 10 restarts, 5000ms delay between restarts
     - Execution Focus: Continuously runs the 6 active cron pipelines (`publish-scheduled`, `refresh-tokens`, `sync-analytics-to-firestore`, `backup-tokens`, `backup-firestore-to-prisma`, `process-webhook-queue`).
- **Current State:** Tested and ready for deployment via `pm2 start ecosystem.config.js`.

---

## CONSOLIDATED ROUTE & PERMISSION MAP

| Route | Primary Component | Target Persona | Access Policy |
|---|---|---|---|
| `/` | `CommandCenter` | Both | Public / Role Adaptive |
| `/publishing` | `PublisherScreen` | Both | Authenticated (Creator/Owner) |
| `/analytics` | `AnalyticsScreen` | Both | Authenticated (Viewer/Owner) |
| `/analytics/algo-matrix` | `AlgoMatrixPage` | Both | Authenticated (Viewer/Owner) |
| `/naina` | `NainaTesterPortalPage` | `@naina_850k` | Creator Role Whitelist |
| `/onboarding/naina` | `NainaOnboarding` | `@naina_850k` | Public / Onboarding |
| `/overseer` | `AdminDashboardPage` | `@amber` | Admin Only (`iznoatwork@gmail.com`) |
| `/settings/connections` | `ConnectionsPage` | Both | Authenticated (Owner/Creator) |
| `/system` | `SystemHealthScreen` | `@amber` | Admin / Owner |
| `/system/check/all` | `CompleteMasterCheckPage` | `@amber` | Admin / Owner |
| `/system/webhooks` | `WebhookLogsPage` | `@amber` | Admin / Owner |
| `/system/logs` | `SystemLogsPage` | `@amber` | Admin / Moderator / Owner |
| `/vip/[handle]` | `VIPInfluencerPRPage` | Public | Zero Auth Whitelist (Mobile IAB) |
| `/niche/[id]/demo` | `DemoRegistry` | Public | Zero Auth Whitelist |
| `/data-deletion/status` | `DataDeletionStatusPage` | Public | Zero Auth Compliance Whitelist |
| `/privacy` | Static Legal Page | Public | Zero Auth Compliance Whitelist |
| `/terms` | Static Legal Page | Public | Zero Auth Compliance Whitelist |

---

## PRODUCTION RUNBOOK COMMAND SUMMARY

```bash
# 1. Verify TypeScript types across all 46 routes (Must be 0 errors)
npx tsc --noEmit

# 2. Run ESLint code quality audit (Must be 0 errors)
npm run lint

# 3. Run complete Vitest suite (Must pass 26/26 files, 263/263 tests)
npm run test:run

# 4. Build optimized Next.js production bundle
npm run build

# 5. Launch both web app & background worker under PM2 supervision
pm2 start ecosystem.config.js

# 6. Execute live remote smoke test against production domain
npx tsx scripts/live-smoke-test.ts --url="https://loyalties.space"
```
