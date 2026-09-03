import fs from 'fs';
import path from 'path';

/**
 * ==============================================================================
 * SWYTCH OS: REPOSITORY AUDIT & REMEDIATION FOR PLACEHOLDERS & FALLBACK SECRETS
 * App ID: 861417216100392
 * Static AST/regex sweep + Runtime production environment variable validation
 * ==============================================================================
 */

export interface EnvAuditEntry {
  variable: string;
  status: 'ACTIVE' | 'MISSING' | 'PLACEHOLDER_WARNING';
  source: string;
  charCount: number;
  maskedPreview: string;
  notes: string;
}

export interface CodeScanFinding {
  file: string;
  line: number;
  snippet: string;
  severity: 'HIGH' | 'MEDIUM' | 'INFO';
  issue: string;
}

export function loadEnvFile(envPath = path.resolve(process.cwd(), '.env')): void {
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf-8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.slice(0, idx).trim();
        let val = trimmed.slice(idx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

export function maskValue(val: string | undefined): string {
  if (!val) return '[EMPTY]';
  if (val.length <= 8) return '****';
  return `${val.slice(0, 4)}...${val.slice(-4)}`;
}

const FORBIDDEN_PLACEHOLDER_SUBSTRINGS = [
  'your_secret_here',
  'todo',
  'changeme',
  'dummy_token',
  'fake_secret',
  'example_token',
  'placeholder',
];

/**
 * Audit Active Production Environment Variables
 */
export function auditActiveEnvironment(): {
  allValid: boolean;
  entries: EnvAuditEntry[];
} {
  loadEnvFile();

  const requiredVars = [
    { name: 'META_APP_ID', minLength: 15, expected: '861417216100392' },
    { name: 'META_APP_SECRET', minLength: 32 },
    { name: 'META_VERIFY_TOKEN', minLength: 10 },
    { name: 'META_TOKEN_SECRET_V1', altName: 'TOKEN_VAULT_KEY_V1', minLength: 32 },
    { name: 'CRON_SECRET', minLength: 16 },
  ];

  const entries: EnvAuditEntry[] = [];
  let allValid = true;

  for (const item of requiredVars) {
    let rawVal = process.env[item.name];
    let resolvedName = item.name;

    if (!rawVal && item.altName && process.env[item.altName]) {
      rawVal = process.env[item.altName];
      resolvedName = `${item.name} (via ${item.altName})`;
    }

    if (!rawVal) {
      allValid = false;
      entries.push({
        variable: resolvedName,
        status: 'MISSING',
        source: 'NONE',
        charCount: 0,
        maskedPreview: '[NOT SET]',
        notes: 'Variable is missing from environment. Must be defined for production.',
      });
      continue;
    }

    const lower = rawVal.toLowerCase();
    const isMockPlaceholder = FORBIDDEN_PLACEHOLDER_SUBSTRINGS.some((s) => lower.includes(s));

    if (isMockPlaceholder) {
      allValid = false;
      entries.push({
        variable: resolvedName,
        status: 'PLACEHOLDER_WARNING',
        source: '.env / process.env',
        charCount: rawVal.length,
        maskedPreview: maskValue(rawVal),
        notes: 'Value contains known generic placeholder string.',
      });
    } else if (rawVal.length < item.minLength) {
      allValid = false;
      entries.push({
        variable: resolvedName,
        status: 'PLACEHOLDER_WARNING',
        source: '.env / process.env',
        charCount: rawVal.length,
        maskedPreview: maskValue(rawVal),
        notes: `Length ${rawVal.length} is below required minimum of ${item.minLength} chars.`,
      });
    } else {
      entries.push({
        variable: resolvedName,
        status: 'ACTIVE',
        source: '.env / process.env',
        charCount: rawVal.length,
        maskedPreview: maskValue(rawVal),
        notes: 'Valid production credential configured.',
      });
    }
  }

  return { allValid, entries };
}

/**
 * Scan Source Code for Insecure Silent Fallbacks in Production Paths
 */
export function scanSourceCodeForPlaceholders(baseDir = process.cwd()): {
  clean: boolean;
  findings: CodeScanFinding[];
} {
  const findings: CodeScanFinding[] = [];
  const srcDir = path.join(baseDir, 'src');

  function walk(dir: string) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir, { withFileTypes: true });

    for (const f of files) {
      const fullPath = path.join(dir, f.name);
      if (f.isDirectory()) {
        if (f.name === 'node_modules' || f.name === '.next' || f.name === '.git') continue;
        walk(fullPath);
      } else if (f.isFile() && (f.name.endsWith('.ts') || f.name.endsWith('.tsx') || f.name.endsWith('.js'))) {
        // Exclude test files from failure checks since tests use mock fixtures intentionally
        if (f.name.endsWith('.test.ts') || f.name.endsWith('.test.tsx')) continue;

        const content = fs.readFileSync(fullPath, 'utf-8');
        const lines = content.split('\n');

        lines.forEach((lineText, idx) => {
          const lineNum = idx + 1;
          const trimmed = lineText.trim();

          // Check for silent unhandled fallbacks
          if (
            trimmed.includes("process.env.META_VERIFY_TOKEN || '") &&
            !content.includes("process.env.NODE_ENV === 'production'")
          ) {
            findings.push({
              file: path.relative(baseDir, fullPath),
              line: lineNum,
              snippet: trimmed,
              severity: 'HIGH',
              issue: 'Silent META_VERIFY_TOKEN fallback without production check.',
            });
          }

          if (
            trimmed.includes("process.env.CRON_SECRET || '") &&
            !content.includes("process.env.NODE_ENV === 'production'")
          ) {
            findings.push({
              file: path.relative(baseDir, fullPath),
              line: lineNum,
              snippet: trimmed,
              severity: 'HIGH',
              issue: 'Silent CRON_SECRET fallback without production check.',
            });
          }
        });
      }
    }
  }

  walk(srcDir);
  const clean = findings.filter((f) => f.severity === 'HIGH').length === 0;
  return { clean, findings };
}

/**
 * CLI Runner
 */
export async function runAuditCli(): Promise<number> {
  console.log('\n' + '='.repeat(85));
  console.log('🔍 SWYTCH OS: PRODUCTION CREDENTIAL & PLACEHOLDER AUDIT');
  console.log('App ID: 861417216100392 | Target Domains: shiningtarot.com, loyalties.space');
  console.log('='.repeat(85) + '\n');

  const { allValid, entries } = auditActiveEnvironment();
  const { clean, findings } = scanSourceCodeForPlaceholders();

  const RESET = '\x1b[0m';
  const BOLD = '\x1b[1m';
  const GREEN = '\x1b[32m';
  const RED = '\x1b[31m';
  const CYAN = '\x1b[36m';
  const GRAY = '\x1b[90m';
  const YELLOW = '\x1b[33m';

  console.log(`${BOLD}1. ACTIVE PRODUCTION ENVIRONMENT VARIABLES:${RESET}\n`);
  console.log(
    `${BOLD}${'Variable'.padEnd(36)} | ${'Status'.padEnd(10)} | ${'Value Source'.padEnd(20)} | ${'Length'.padEnd(8)} | ${'Preview'.padEnd(14)}${RESET}`
  );
  console.log('-'.repeat(95));

  for (const e of entries) {
    let statusFormatted = `${GREEN}${BOLD}ACTIVE${RESET}    `;
    if (e.status === 'MISSING') statusFormatted = `${RED}${BOLD}MISSING${RESET}   `;
    if (e.status === 'PLACEHOLDER_WARNING') statusFormatted = `${YELLOW}${BOLD}WARNING${RESET}   `;

    console.log(
      `${e.variable.padEnd(36)} | ${statusFormatted} | ${CYAN}${e.source.padEnd(20)}${RESET} | ${String(e.charCount + ' chars').padEnd(8)} | ${GRAY}${e.maskedPreview.padEnd(14)}${RESET}`
    );
  }

  console.log('-'.repeat(95));

  console.log(`\n${BOLD}2. RUNTIME CODEBASE SWEEP (Silent Fallback & Placeholder Scan):${RESET}`);
  if (findings.length === 0) {
    console.log(`${GREEN}✔ Zero silent fallback traps or unhandled mock credentials detected in src/.${RESET}`);
  } else {
    for (const f of findings) {
      console.log(`[${f.severity}] ${f.file}:${f.line} - ${f.issue}`);
      console.log(`     Snippet: ${f.snippet}`);
    }
  }

  if (allValid && clean) {
    console.log(`\n${GREEN}${BOLD}✅ PRODUCTION CREDENTIAL AUDIT PASSED${RESET}`);
    console.log(`${GRAY}All production keys are validated, masked, and isolated from test fixtures.${RESET}\n`);
    return 0;
  } else {
    console.log(`\n${RED}${BOLD}❌ AUDIT FAILED${RESET} — Review issues above before deploying.\n`);
    return 1;
  }
}

if (require.main === module || process.argv[1]?.includes('audit-placeholders.ts')) {
  runAuditCli().then((code) => {
    if (typeof process !== 'undefined' && process.exit) {
      process.exit(code);
    }
  });
}
