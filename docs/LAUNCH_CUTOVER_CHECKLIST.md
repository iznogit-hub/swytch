# Loyalties Space: Production Launch & Live Cutover Runbook
**App ID:** `861417216100392`  
**Primary Production Domain:** `https://loyalties.space`  
**Commerce & Content Domain:** `https://shiningtarot.com`  
**Target Release Version:** `v3.2.0-production`

---

## Executive Summary

This document governs the official production cutover sequence for Loyalties Space. Prior to routing live Meta webhook events, public creator traffic, and in-chat UPI payments, all steps in this checklist must be executed and confirmed.

---

## 1. Hosting & DNS Configuration

| Domain | DNS Record | Target / Value | TTL | SSL / TLS Status | Verification Command |
|---|---|---|---|---|---|
| `loyalties.space` | A / CNAME | Vercel Edge / Cloudflare Proxy (`76.76.21.21`) | 300s | Verified (Let's Encrypt / TLS 1.3) | `dig +short loyalties.space` |
| `shiningtarot.com` | A / CNAME | Shopify / Headless Next.js Gateway | 300s | Verified (TLS 1.3) | `dig +short shiningtarot.com` |

### SSL / HTTPS Enforcement
- **Mandatory HTTPS:** HTTP port 80 must strictly redirect to HTTPS port 443 with HSTS headers:
  ```http
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  ```
- **Meta Webhook Transport Requirement:** Meta Graph API drops any webhook callback endpoint delivering unencrypted HTTP traffic or invalid SSL certificates.

---

## 2. Environment Secrets Audit (Deployment Settings)

Verify that the production environment (e.g. Vercel Project Settings or VPS `/etc/environment`) contains all required production secrets.

```bash
# Automated audit command
npx tsx scripts/audit-placeholders.ts
```

### Production Environment Variable Matrix

| Variable | Description | Production Value Format | Security Check |
|---|---|---|---|
| `META_APP_ID` | Official Meta App ID | `861417216100392` | Strict match |
| `META_APP_SECRET` | App Secret for HMAC-SHA256 signature verification | 32-character hexadecimal string | Minimum 32 chars |
| `META_VERIFY_TOKEN` | Webhook verification handshake token | Alphanumeric token string | Configured in App Dashboard |
| `META_TOKEN_SECRET_V1` / `TOKEN_VAULT_KEY_V1` | Master 256-bit encryption key for AES-256-GCM Vault | 64 hex chars or 32-byte secret | Hardware-grade envelope |
| `CRON_SECRET` | Bearer authorization secret for scheduled cron runners | Minimum 16-character alphanumeric string | Rejects unauthenticated requests with 401 |
| `DATABASE_URL` | PostgreSQL Prisma connection string | `postgresql://...` | Connection pooling enabled |
| `NEXT_PUBLIC_APP_URL` | Canonical app URL | `https://loyalties.space` | HTTPS required |

---

## 3. Meta App Dashboard Finalization

Navigate to [Meta for Developers](https://developers.facebook.com/apps/861417216100392/settings/basic/):

### 3.1 App Basic Settings
- **App Domains:** Ensure `loyalties.space` and `shiningtarot.com` are registered.
- **Privacy Policy URL:** `https://loyalties.space/privacy`
- **Terms of Service URL:** `https://loyalties.space/terms`
- **Data Deletion Instructions URL:** `https://loyalties.space/api/data-deletion` (Callback URL)
- **Data Deletion Status URL:** `https://loyalties.space/data-deletion/status`

### 3.2 Webhook Subscriptions Configuration
Configure the following webhook endpoints with Verify Token `loyalties_meta_verify_token_dev_861417216100392`:

1. **Instagram Webhooks (`/api/webhook/instagram`):**
   - [x] `messages` (DM incoming events)
   - [x] `messaging_postbacks` (CTA button clicks)
   - [x] `messaging_optins` (One-time notifications)
   - [x] `comments` (Reel and post comment triggers)
2. **Facebook Page Webhooks (`/api/webhook/facebook`):**
   - [x] `feed` (Page posts & live comments)
   - [x] `ratings` (Customer reviews)
3. **WhatsApp Cloud API Webhooks (`/api/webhook/whatsapp`):**
   - [x] `messages` (Customer messages, UPI payment confirmations, catalog actions)
   - [x] `message_template_status_update` (Template approvals)

---

## 4. Worker Supervision & Process Management

Background queues and telemetry drainage are handled by the worker cluster. Keep `scripts/worker-cluster.ts` supervised 24/7 using PM2 or systemd.

### PM2 Configuration Template (`ecosystem.config.js`)

```javascript
module.exports = {
  apps: [
    {
      name: 'loyalties-worker-cluster',
      script: 'node_modules/tsx/dist/cli.mjs',
      args: 'scripts/worker-cluster.ts',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        APP_URL: 'https://loyalties.space',
      },
      error_file: './logs/pm2-worker-error.log',
      out_file: './logs/pm2-worker-out.log',
      time: true,
    },
  ],
};
```

### Process Management Commands
```bash
# Start worker cluster with auto-restart
pm2 start ecosystem.config.js

# Inspect worker health & queue drainage
pm2 status
pm2 logs loyalties-worker-cluster

# Save process list across system reboots
pm2 save
pm2 startup
```

---

## 5. Failover & Rollback Protocols

### 5.1 Meta Rate-Limit Governor Circuit Breaker ($\ge 95\%$)
- **Symptom:** Log alerts indicate `MetaRateLimitExceededError: Meta API usage at 96%`.
- **Automated Mitigation:** The governor pauses worker dispatchers and returns a 60,000ms retry-after delay.
- **Manual Action:**
  1. Verify queue length: `node scripts/worker-cluster.ts --status`
  2. Increase organic pacing delay in `scripts/whatsapp-dispatcher.ts` (bump from 5000ms to 10000ms).
  3. Resume dispatchers when header `X-App-Usage` falls below 60%.

### 5.2 Cryptographic Key Tamper or Fallback Recovery
- **Symptom:** Token decryption throws `Integrity check failed: Token ciphertext tampered or key destroyed`.
- **Automated Mitigation:** Multi-version keyring automatically attempts fallback decryption against `KEYRING[0]`.
- **Manual Action:**
  1. Verify active keyring: Check `CURRENT_KEY_VERSION` in `src/lib/crypto.ts`.
  2. If emergency re-encryption is required:
     ```bash
     npx tsx scripts/meta-preflight.ts
     ```
  3. Rotate key version from `v1` to `v2` using `rotateTokenKey(payload, 2)`.

---

## 6. Final Go-Live Verification Sign-Off

Execute the complete end-to-end verification engine:

```bash
npx tsx scripts/launch-checklist.ts
```

**Expected Sign-Off Output:**
```
========================================================================
🚀 Loyalties Space: PRODUCTION LAUNCH & LIVE CUTOVER VERIFICATION
Target: https://loyalties.space | App ID: 861417216100392
========================================================================
[✔] Database & Token Vault ........................ PASS (3ms)
[✔] Cloud Firestore Telemetry ..................... PASS (14ms)
[✔] Ingress Fortress & Webhook Challenge .......... PASS (4ms)
[✔] Proxy Role Firewall & Compliance Whitelist .... PASS (5ms)
[✔] Meta Graph v21.0 Token Readiness .............. PASS (38ms)
[✔] Background Worker Cluster ..................... ACTIVE
------------------------------------------------------------------------
Live HTTP Route Matrix Verification:
  ✔ /                                -> HTTP 200 (Expected: 200)
  ✔ /settings/connections            -> HTTP 200 (Expected: 200)
  ✔ /api/connections                 -> HTTP 200 (Expected: 200)
  ✔ /live                            -> HTTP 200 (Expected: 200)
  ✔ /data-deletion/status            -> HTTP 200 (Expected: 200)
  ✔ /privacy                         -> HTTP 200 (Expected: 200)
  ✔ /terms                           -> HTTP 200 (Expected: 200)
  ✔ /api/cron/publish-scheduled      -> HTTP 401 (Expected: 401)
------------------------------------------------------------------------
FINAL VERDICT: 100% OPERATIONAL — CLEARED FOR PRODUCTION LAUNCH
========================================================================
```
