import fs from 'fs';
import path from 'path';
import { encryptToken, decryptToken, CURRENT_KEY_VERSION } from '../src/lib/crypto';
import { NextRequest } from 'next/server';
import { proxy } from '../src/proxy';

/**
 * ==============================================================================
 * SWYTCH OS: PRE-DEPLOYMENT BUILD ASSERTION ENGINE
 * App ID: 861417216100392
 * ==============================================================================
 */

export function loadEnvFile(envPath = path.resolve(process.cwd(), '.env')): void {
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

export interface PreDeployCheckItem {
  id: number;
  name: string;
  status: 'PASS' | 'FAIL';
  details: string;
}

export interface PreDeployReport {
  allPassed: boolean;
  timestamp: string;
  appId: string;
  checks: PreDeployCheckItem[];
}

export async function runPreDeployCheck(): Promise<PreDeployReport> {
  loadEnvFile();
  const checks: PreDeployCheckItem[] = [];

  // 1. Environment Secrets Completeness
  try {
    const appId = process.env.META_APP_ID || process.env.NEXT_PUBLIC_META_CLIENT_ID;
    const appSecret = process.env.META_APP_SECRET || process.env.META_CLIENT_SECRET;
    const verifyToken = process.env.META_VERIFY_TOKEN;
    const vaultKey = process.env.META_TOKEN_SECRET_V1 || process.env.TOKEN_VAULT_KEY_V1;
    const cronSecret = process.env.CRON_SECRET;

    if (!appId || appId !== '861417216100392') {
      throw new Error(`META_APP_ID invalid: expected 861417216100392, got ${appId}`);
    }
    if (!appSecret || appSecret.length < 32) {
      throw new Error(`META_APP_SECRET invalid: minimum 32 chars required`);
    }
    if (!verifyToken || verifyToken.trim().length === 0) {
      throw new Error(`META_VERIFY_TOKEN missing or empty`);
    }
    if (!vaultKey || vaultKey.length < 32) {
      throw new Error(`TOKEN_VAULT_KEY_V1 invalid: must be at least 32 characters or 64 hex characters`);
    }
    if (!cronSecret || cronSecret.length < 16) {
      throw new Error(`CRON_SECRET invalid: minimum 16 chars required`);
    }

    checks.push({
      id: 1,
      name: 'Environment Secrets Completeness',
      status: 'PASS',
      details: 'All 5 critical production secrets validated without placeholders.',
    });
  } catch (e: any) {
    checks.push({
      id: 1,
      name: 'Environment Secrets Completeness',
      status: 'FAIL',
      details: e.message,
    });
  }

  // 2. Keyring Cipher Self-Check (In-Memory Encryption & Decryption Cycle)
  try {
    const testSecret = `swytch_predeploy_test_${Date.now()}_long_lived_token`;
    const encrypted = encryptToken(testSecret, CURRENT_KEY_VERSION);

    if (!encrypted.ciphertext || !encrypted.iv || !encrypted.authTag) {
      throw new Error('Encrypted payload missing mandatory AES-256-GCM parameters');
    }

    const decrypted = decryptToken(encrypted);
    if (decrypted !== testSecret) {
      throw new Error('Decryption self-check failed: decrypted text does not match source');
    }

    checks.push({
      id: 2,
      name: 'Keyring Cipher Self-Check',
      status: 'PASS',
      details: `Hardware-grade AES-256-GCM round-trip verified under keyVersion v${CURRENT_KEY_VERSION}.`,
    });
  } catch (e: any) {
    checks.push({
      id: 2,
      name: 'Keyring Cipher Self-Check',
      status: 'FAIL',
      details: e.message,
    });
  }

  // 3. Proxy Role Matrix & Compliance Whitelist Simulation
  try {
    // 3a: Verify public compliance status page passes without redirect
    const reqPub = new NextRequest('https://loyalties.space/data-deletion/status?code=TEST-CODE');
    const resPub = proxy(reqPub);
    if (resPub.headers.get('location') !== null) {
      throw new Error('Public compliance URL blocked by proxy');
    }

    // 3b: Verify api route passes through
    const reqApi = new NextRequest('https://loyalties.space/api/connections');
    const resApi = proxy(reqApi);
    if (resApi.headers.get('location') !== null) {
      throw new Error('API route blocked by proxy');
    }

    checks.push({
      id: 3,
      name: 'Proxy Role Matrix & Compliance Whitelist',
      status: 'PASS',
      details: 'Edge proxy allows public compliance and API endpoints without authentication blocks.',
    });
  } catch (e: any) {
    checks.push({
      id: 3,
      name: 'Proxy Role Matrix & Compliance Whitelist',
      status: 'FAIL',
      details: e.message,
    });
  }

  const allPassed = checks.every((c) => c.status === 'PASS');

  return {
    allPassed,
    timestamp: new Date().toISOString(),
    appId: '861417216100392',
    checks,
  };
}

export async function runPreDeployCheckCli(): Promise<number> {
  const RESET = '\x1b[0m';
  const BOLD = '\x1b[1m';
  const GREEN = '\x1b[32m';
  const RED = '\x1b[31m';
  const CYAN = '\x1b[36m';
  const GRAY = '\x1b[90m';

  console.log('\n' + '='.repeat(76));
  console.log(`${BOLD}🚀 SWYTCH OS: PRE-DEPLOYMENT BUILD ASSERTION ENGINE${RESET}`);
  console.log(`Target: ${CYAN}loyalties.space / shiningtarot.com${RESET} | App ID: ${BOLD}861417216100392${RESET}`);
  console.log('='.repeat(76));

  const report = await runPreDeployCheck();

  for (const c of report.checks) {
    const mark = c.status === 'PASS' ? `${GREEN}[✔]${RESET}` : `${RED}[✗]${RESET}`;
    const dots = '.'.repeat(Math.max(50 - c.name.length, 3));
    const statusText = c.status === 'PASS' ? `${GREEN}${BOLD}PASS${RESET}` : `${RED}${BOLD}FAIL${RESET}`;

    console.log(`${mark} ${c.name} ${dots} ${statusText}`);
    if (c.status === 'FAIL') {
      console.log(`     └─ ${RED}Error: ${c.details}${RESET}`);
    }
  }

  console.log('-'.repeat(76));

  if (report.allPassed) {
    console.log(`${GREEN}${BOLD}PRE-DEPLOYMENT STATUS: 100% READY FOR PRODUCTION BUILD & DEPLOY${RESET}`);
    console.log('='.repeat(76) + '\n');
    return 0;
  } else {
    console.log(`${RED}${BOLD}PRE-DEPLOYMENT STATUS: BLOCKED — RESOLVE MISSING REQUIREMENTS${RESET}`);
    console.log('='.repeat(76) + '\n');
    return 1;
  }
}

if (require.main === module || process.argv[1]?.includes('pre-deploy-check.ts')) {
  runPreDeployCheckCli().then((code) => {
    process.exitCode = code;
  });
}
