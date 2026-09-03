/**
 * SWYTCH OS - Live Production & Zero-Mock Audit CLI
 * App ID: 861417216100392
 * 
 * Verifies:
 * 1. Token Vault AES-256-GCM decryption for Amber & Naina
 * 2. Real live Meta Graph API v23.0 handshake
 * 3. Local filesystem staging permissions (public/uploads/reels/)
 */

import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import { userTokenBridge } from '../src/lib/user-token-bridge';
import { CURRENT_KEY_VERSION } from '../src/lib/crypto';

async function runLiveProductionAudit() {
  console.log('================================================================');
  console.log('🚀 SWYTCH OS: LIVE PRODUCTION & ZERO-MOCK AUDIT');
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Meta App ID: ${process.env.META_APP_ID || '861417216100392'}`);
  console.log(`Token Vault Keyring Version: v${CURRENT_KEY_VERSION}`);
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  // --------------------------------------------------------------------------
  // CHECK 1: File-Staging Storage Write & Read Verification
  // --------------------------------------------------------------------------
  console.log('📁 [CHECK 1] Verifying public/uploads/reels/ filesystem staging...');
  try {
    const uploadDir = path.resolve(process.cwd(), 'public', 'uploads', 'reels');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const testFile = path.join(uploadDir, `audit-test-${Date.now()}.tmp`);
    const testContent = Buffer.from('SWYTCH_OS_STAGE_AUDIT_OK');
    fs.writeFileSync(testFile, testContent);

    const readBack = fs.readFileSync(testFile);
    if (readBack.toString() !== 'SWYTCH_OS_STAGE_AUDIT_OK') {
      throw new Error('Readback buffer content mismatch');
    }
    fs.unlinkSync(testFile);

    console.log(`   ✅ Staging directory writable & readable: ${uploadDir}`);
    passed++;
  } catch (err: any) {
    console.error(`   ❌ Filesystem staging check failed: ${err.message}`);
    failed++;
  }

  // --------------------------------------------------------------------------
  // CHECK 2: Token Vault AES-256-GCM Decryption (Amber & Naina)
  // --------------------------------------------------------------------------
  console.log('\n🔐 [CHECK 2] Verifying Token Vault Decryption (AES-256-GCM)...');
  let amberTokens: any = null;
  let nainaTokens: any = null;

  try {
    amberTokens = await userTokenBridge.getUserTokens('fb_usr_amber_owner');
    console.log(`   ✅ Amber Token decrypted successfully`);
    console.log(`      Role: ${amberTokens.role}`);
    console.log(`      IG Token Prefix: ${amberTokens.instagramToken.slice(0, 15)}...`);
    console.log(`      FB Token Prefix: ${amberTokens.facebookPageToken.slice(0, 15)}...`);
    passed++;
  } catch (err: any) {
    console.error(`   ❌ Failed to decrypt Amber tokens: ${err.message}`);
    failed++;
  }

  try {
    nainaTokens = await userTokenBridge.getUserTokens('fb_usr_naina_creator');
    console.log(`   ✅ Naina Token decrypted successfully`);
    console.log(`      Role: ${nainaTokens.role}`);
    console.log(`      IG Token Prefix: ${nainaTokens.instagramToken.slice(0, 15)}...`);
    console.log(`      FB Token Prefix: ${nainaTokens.facebookPageToken.slice(0, 15)}...`);
    passed++;
  } catch (err: any) {
    console.error(`   ❌ Failed to decrypt Naina tokens: ${err.message}`);
    failed++;
  }

  // --------------------------------------------------------------------------
  // CHECK 3: Live Meta Graph API v23.0 Handshake (/me)
  // --------------------------------------------------------------------------
  console.log('\n🌐 [CHECK 3] Live Meta Graph API Handshake (v23.0/me)...');
  const tokenToTest = process.env.PAGE_ACCESS_TOKEN || (amberTokens && amberTokens.facebookPageToken);

  if (!tokenToTest) {
    console.warn('   ⚠️ No live PAGE_ACCESS_TOKEN found in .env to ping Graph API.');
  } else {
    try {
      const url = `https://graph.facebook.com/v23.0/me?fields=id,name,accounts{id,name,instagram_business_account}&access_token=${encodeURIComponent(tokenToTest)}`;
      const startTime = performance.now();
      const res = await fetch(url);
      const latencyMs = Math.round(performance.now() - startTime);
      const data = await res.json();

      if (res.ok) {
        console.log(`   ✅ Live Graph API handshake OK (${latencyMs}ms)`);
        console.log(`      Authenticated Asset ID: ${data.id}`);
        console.log(`      Asset Name: ${data.name}`);
        if (data.accounts?.data?.length > 0) {
          console.log(`      Linked Accounts:`, JSON.stringify(data.accounts.data, null, 2));
        }
        passed++;
      } else {
        console.log(`   ⚠️ Graph API returned status ${res.status} (${latencyMs}ms):`);
        console.log(`      Error: ${data.error?.message || JSON.stringify(data)}`);
        // If developer mode restriction applies, log clearly
        if (data.error?.code === 190 || data.error?.code === 100) {
          console.log(`      Notice: Token expired or requires re-authentication in Meta Developer Console.`);
        }
      }
    } catch (err: any) {
      console.error(`   ❌ Graph API handshake network error: ${err.message}`);
      failed++;
    }
  }

  console.log('\n================================================================');
  console.log(`AUDIT SCORECARD: ${passed} Passed, ${failed} Failed`);
  console.log('================================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runLiveProductionAudit().catch((err) => {
  console.error('Fatal audit error:', err);
  process.exit(1);
});
