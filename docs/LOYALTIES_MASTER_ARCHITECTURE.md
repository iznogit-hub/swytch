# Loyalties Space: Master Architecture & Platform Specification (v4.0.0 Enterprise)

**Meta App ID:** `861417216100392`  
**Official App Name:** `Loyalties` (Loyalties Space)  
**Operating Mode:** Development Mode (Meta Graph API v23.0 & Llama 3 70B Integration)  
**Production Domains:** `loyalties.space` & `shiningtarot.com`  
**Primary Users / Verified Testers:**  
1. **`@st33ngy_n33ga` (`usr_amber_owner`)**: Organization Owner & Lead Architect (`iznoatwork@gmail.com`). Role: `owner`. Meta Asset ID: `10227481109972449`. Full Administrative Clearance.  
2. **`@naina_850k` (`usr_naina_creator`)**: Primary Talent & Content Lead. Verified Meta Developer Tester (850,000+ Audience Reach). 2-Step Easy Mode Lock.  
3. **Team Members**: Admins, Creators, Moderators, Viewers.  
**Verification Status:** **285/285 PASS (100% Operational Across 28 Test Suites)**  
**Type-Check Status:** `tsc --noEmit` **0 errors (100% Clean Compilation)**  

---

## 1. Executive Summary & Zero-Mock Policy

Loyalties Space is a high-speed private creator distribution, commerce, and audience intelligence operating system built natively on **Meta Graph API v23.0**. It orchestrates multi-channel publishing, real-time customer acquisition, social commerce, and encrypted token management across **Instagram, Facebook, WhatsApp, Threads, and Messenger**.

### The 4 Zero-Mock Tenets
1. **Live Platform Pings Only:** Every connection card, latency probe, and account metric is resolved against live Meta Graph API endpoints (`https://graph.facebook.com/v23.0/me`) or calculated via deterministic local engines.
2. **Truthful Publishing Contracts:** No artificial client-side `setTimeout` loops or mock media IDs (`179...`). Every post dispatch calls `POST /api/publish`, which initiates container creation, polls transcode status, and publishes to the live feed. Failures halt execution immediately and display the exact Meta Graph error details.
3. **Hardware-Grade Cryptography (AES-256-GCM):** User tokens are encrypted with 12-byte initialization vectors (IV) and 16-byte authentication tags (`authTag`). Plaintext tokens are never persisted to databases, logs, or disk.
4. **Dynamic Identity & Account Mapping:** Facebook Pages are dynamically discovered via `/me/accounts` from connected user accounts or configured manually via Page ID and Name. Hardcoded legacy placeholders are eliminated.

---

## 2. High-Level System Architecture Diagram

```mermaid
graph TD
    subgraph Client_Layer["1. Client Presentation Layer (Next.js 15 App Router & React 19)"]
        CC["Command Center<br/>(/dashboard)"]
        PS["Publishing Studio<br/>(/publishing)"]
        AM["Algo-Matrix Radar<br/>(/analytics)"]
        CM["Connection Manager<br/>(/settings/connections)"]
        OR["Outreach & VIP Portal<br/>(/vip/[creator])"]
        SYS["System Health & Audit<br/>(/system/logs, /system/check)"]
    end

    subgraph Security_Layer["2. Security, Auth & Identity Layer"]
        FA["Firebase Auth<br/>(Custom Role Claims: owner / creator)"]
        TV["Token Vault (AES-256-GCM)<br/>Keyring v1 (v0 Fallback)"]
        TI["Tenant Isolation Guard<br/>(loyalties_active_tenant)"]
        IF["Ingress Fortress<br/>(HMAC SHA-256 Webhook Auth)"]
    end

    subgraph API_Orchestration["3. Next.js API Routes & Staging Pipeline"]
        UP["POST /api/upload<br/>• Direct Multipart Staging<br/>• Base64 JSON Fallback<br/>• Optional Vercel Blob"]
        PUB["POST /api/publish<br/>• Reels Container Creation<br/>• Async Transcode Polling<br/>• Live Feed Release"]
        CONN["GET/POST /api/connections<br/>• Live Meta Graph Pings<br/>• Dynamic FB Page Discovery<br/>• Tenant Switcher"]
        WH["POST /api/webhook/*<br/>• Sub-20ms Challenge<br/>• 24h LRU Idempotency"]
        CRN["GET /api/cron/*<br/>• Daily GPG Backup<br/>• Analytics Mirroring"]
    end

    subgraph Intelligence_Suite["4. Tri-Engine & Growth Intelligence"]
        EPH["Engine 1: Vedic Ephemeris<br/>(Julian Day, Lahiri 24.1°, Rahu Kaal)"]
        NLP["Engine 2: NLP Intent Engine<br/>(Buying Intent Triage, NPCI UPI)"]
        VIS["Engine 3: CV Hook Inspector<br/>(9:16 Safe-Zone, WCAG Contrast)"]
        OUT["Outreach & CRM Engine<br/>(Community Radar, VIP Broadcaster)"]
    end

    subgraph Persistence_Layer["5. Dual Database Persistence Layer"]
        PG["PostgreSQL / Prisma ORM<br/>(Encrypted Vault, User Records)"]
        FS["Cloud Firestore Real-Time Logs<br/>(logs_webhooks, logs_publishing, logs_ai)"]
    end

    subgraph Platform_Destinations["6. Meta Platform Targets (Graph API v23.0)"]
        IG["Instagram Professional Feed & Reels<br/>(@st33ngy_n33ga / @naina_850k)"]
        FB["Facebook Pages & Groups<br/>(Dynamic /me/accounts)"]
        WA["WhatsApp Cloud API & CSW<br/>(24h Conversational Window)"]
        TH["Threads API<br/>(Text Publishing & Insights)"]
    end

    Client_Layer --> Security_Layer
    Security_Layer --> API_Orchestration
    API_Orchestration --> Intelligence_Suite
    API_Orchestration --> Persistence_Layer
    API_Orchestration --> Platform_Destinations
    Intelligence_Suite --> Platform_Destinations
```

---

## 3. Subsystems & Technical Specifications

### 3.1 Media Ingestion & Staging Pipeline (`/api/upload`)
- **File:** `src/app/api/upload/route.ts`
- **Direct Multipart Streaming:** Uploads stream directly to disk at `public/uploads/reels/<timestamp>_<sanitized_filename>`.
- **Multipart Boundary Extractor:** Includes a built-in fallback parser for environments where undici or jsdom strip native WebIDL `File` objects.
- **HTTP Range Support:** Serves partial content with `Accept-Ranges: bytes` headers, satisfying Meta's video crawler specifications.
- **Fallback Modes:** Base64 JSON parsing and optional Vercel Blob storage when `BLOB_READ_WRITE_TOKEN` is configured.

### 3.2 Real Meta Graph API Publishing Dispatcher (`/api/publish`)
- **File:** `src/app/api/publish/route.ts`
- **2-Stage Reels Engine:**
  1. `POST /v23.0/{ig_user_id}/media` $\to$ Reels Container.
  2. Polling loop with exponential backoff on `GET /v23.0/{container_id}` until `status_code === 'FINISHED'`.
  3. `POST /v23.0/{ig_user_id}/media_publish` $\to$ Live Feed.
- **Audit Logging:** Every attempt writes to Firestore `logs_publishing` with execution duration and container IDs.

### 3.3 Dynamic Facebook Page Management (`/api/connections`)
- **File:** `src/app/api/connections/route.ts`
- **Page Discovery:** `GET /api/connections?action=facebook_pages` fetches pages from `https://graph.facebook.com/v23.0/me/accounts`.
- **Custom Configuration:** `POST /api/connections` allows selecting a discovered page or manually configuring `pageName`, `pageId`, and `pageAccessToken`.
- **Latency Probes:** Real-time round-trip latency checks to `https://graph.facebook.com/v23.0/me`.

### 3.4 Cryptographic Token Vault (AES-256-GCM)
- **Files:** `src/lib/user-token-bridge.ts`, `src/lib/crypto.ts`
- **Hardware-Grade Encryption:** `aes-256-gcm` with 12-byte IV and 16-byte authTag.
- **Versioned Keyring:** Active `v1` key with seamless fallback to `v0`.
- **Tenant Isolation:** Enforces boundary separation between `usr_amber_owner` and `usr_naina_creator`.

### 3.5 Ingress Fortress & Webhook Challenge Engine
- **Files:** `src/lib/webhook-fortress.ts`, `src/lib/idempotency.ts`
- **Sub-20ms Challenge:** Raw plain-text echo of `hub.challenge`.
- **HMAC SHA-256:** `crypto.timingSafeEqual` signature validation.
- **LRU Idempotency:** 24-hour cache preventing duplicate message processing.

---

## 4. Tri-Engine Intelligence Suite

```mermaid
graph LR
    subgraph Engine1["Engine 1: Vedic Ephemeris"]
        E1["Julian Day Calculation<br/>• Lahiri Ayanamsha (24.1°)<br/>• 9 Planetary Longitudes<br/>• Rahu Kaal Exclusion<br/>• 12-House Kundli Diamond SVG"]
    end

    subgraph Engine2["Engine 2: NLP Intent Engine"]
        E2["Sub-50ms Commercial Triage<br/>• HIGH_BUYING_INTENT Detection<br/>• Dynamic NPCI UPI QR Generator<br/>• ₹ GMV Opportunity Pipeline"]
    end

    subgraph Engine3["Engine 3: CV Hook Inspector"]
        E3["Reels Visual Pre-Flight<br/>• 9:16 Frame Sweet Spot<br/>• WCAG 2.1 OLED Contrast<br/>• 0s-3s Hook Hold Score (0-100)"]
    end
```

1. **Engine 1: Vedic Ephemeris (`src/lib/vedic-ephemeris.ts`):** Computes Julian Day, Lahiri Ayanamsha (24.1°), Panchang attributes, Rahu Kaal windows, and 12-House North Indian Kundli diamond charts in SVG.
2. **Engine 2: NLP Intent Engine (`src/lib/nlp-intent-classifier.ts`):** Sub-50ms commercial intent triage categorizing comments/DMs and generating dynamic NPCI UPI payment links.
3. **Engine 3: Computer Vision Visual Hook Inspector (`src/lib/visual-hook-analyzer.ts`):** 9:16 mobile frame occlusion safe-zone mapping, WCAG 2.1 contrast ratio auditing, and 0s–3s Hook Hold scoring (0–100).

---

## 5. Outreach & Growth Automation Subsystem

1. **Community Radar (`src/lib/outreach/community-radar.ts`):** Scans and discovers community clusters across Telegram and WhatsApp.
2. **Sender Pool Governor (`src/lib/outreach/sender-pool.ts`):** Manages sender accounts with automated warmup curves and quota throttling.
3. **VIP Broadcaster (`src/lib/outreach/vip-broadcaster.ts`):** Dispatches broadcast drops with anti-ban random delays (10–15 minutes).
4. **Invisible CRM (`src/lib/outreach/invisible-crm.ts`):** Zero-cloud client state synchronization managing pipeline status (`Discovered`, `Warm Lead`, `Demo Active`, `Payment Pending`, `Closed`).
5. **Autonomous LLM Closer (`src/lib/outreach/llm-closer.ts`):** Detects buying intent and generates direct Razorpay payment links.

---

## 6. Comprehensive API Directory & Data Contracts

| Method | Endpoint | Description | Payload / Query | Auth / Security |
|---|---|---|---|---|
| `POST` | `/api/upload` | High-speed media staging (Multipart or Base64) | `FormData { file }` or `{ fileBase64, filename }` | 200MB limit, Allowed MIME check |
| `GET` | `/api/upload` | Media storage provider status & capability probe | None | Public |
| `POST` | `/api/publish` | Real Meta Graph v23.0 publishing dispatcher | `{ videoUrl, caption, targetAmber, targetNaina, targetFbPage }` | Token Vault resolution, Firestore logging |
| `GET` | `/api/publish` | Publishing quota limits and recent live logs | None | Token Vault status |
| `GET` | `/api/connections` | Active tenant profile, latency pings, or FB pages | `?action=facebook_pages&userId=...` | Session cookie / header |
| `POST` | `/api/connections` | Tenant switch, token update, or FB page selection | `{ action, platform, rawToken, pageName, pageId }` | AES-256-GCM encryption |
| `GET` | `/api/webhook/*` | Meta Webhook subscription verification | `hub.mode`, `hub.challenge`, `hub.verify_token` | Constant-time verify token check |
| `POST` | `/api/webhook/*` | Meta Webhook ingress event delivery | Webhook Event payload | HMAC SHA-256 (`X-Hub-Signature-256`) |
| `GET` | `/api/cron/*` | Scheduled publisher, token rotation, backups | None | `Authorization: Bearer <CRON_SECRET>` |

---

## 7. Quality Gates & System Health Verification

- **TypeScript Compilation:** `npx tsc --noEmit` $\to$ **0 errors (100% clean compilation)**
- **Automated Test Suite:** `npx vitest run` $\to$ **28 test suites passed (285/285 tests passed)**
