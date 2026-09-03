import { describe, it, expect } from 'vitest';
import path from 'path';
import { runPreDeployCheck } from '../../scripts/pre-deploy-check';
import { runLiveSmokeTest } from '../../scripts/live-smoke-test';

describe('Production Deployment Readiness & Process Supervision Suite', () => {
  // =========================================================================
  // 1. PM2 Process Supervision Configuration (ecosystem.config.js)
  // =========================================================================
  describe('ecosystem.config.js Process Matrix', () => {
    it('defines production process parameters for web and worker cluster services', () => {
      const configPath = path.resolve(process.cwd(), 'ecosystem.config.js');
      const ecosystem = require(configPath);

      expect(ecosystem).toBeDefined();
      expect(Array.isArray(ecosystem.apps)).toBe(true);
      expect(ecosystem.apps.length).toBe(2);

      // Service 1: Next.js Web App
      const webService = ecosystem.apps.find((a: any) => a.name === 'swytch-web');
      expect(webService).toBeDefined();
      expect(webService.script).toContain('next');
      expect(webService.args).toContain('start -p 3000');
      expect(webService.exec_mode).toBe('cluster');
      expect(webService.max_memory_restart).toBe('1G');
      expect(webService.env.NODE_ENV).toBe('production');

      // Service 2: Background Queue & Telemetry Worker
      const workerService = ecosystem.apps.find((a: any) => a.name === 'swytch-worker');
      expect(workerService).toBeDefined();
      expect(workerService.script).toBe('scripts/worker-cluster.ts');
      expect(workerService.exec_mode).toBe('fork');
      expect(workerService.instances).toBe(1);
      expect(workerService.autorestart).toBe(true);
      expect(workerService.max_restarts).toBe(10);
      expect(workerService.restart_delay).toBe(5000);

      // Shared Logging
      expect(webService.merge_logs).toBe(true);
      expect(workerService.merge_logs).toBe(true);
    });
  });

  // =========================================================================
  // 2. Pre-Deployment Build Assertion Engine
  // =========================================================================
  describe('scripts/pre-deploy-check.ts', () => {
    it('executes pre-flight build assertions with 100% pass status', async () => {
      const report = await runPreDeployCheck();

      expect(report.allPassed).toBe(true);
      expect(report.appId).toBe('861417216100392');
      expect(report.checks.length).toBe(3);

      const secretsCheck = report.checks.find((c) => c.id === 1);
      expect(secretsCheck?.status).toBe('PASS');

      const cipherCheck = report.checks.find((c) => c.id === 2);
      expect(cipherCheck?.status).toBe('PASS');
      expect(cipherCheck?.details).toContain('AES-256-GCM');

      const proxyCheck = report.checks.find((c) => c.id === 3);
      expect(proxyCheck?.status).toBe('PASS');
    });
  });

  // =========================================================================
  // 3. Post-Deployment Smoke Test Engine
  // =========================================================================
  describe('scripts/live-smoke-test.ts', () => {
    it('executes all 6 remote endpoint smoke tests with 100% success', async () => {
      const report = await runLiveSmokeTest('http://localhost:3000');

      expect(report.allPassed).toBe(true);
      expect(report.results.length).toBe(6);

      for (const res of report.results) {
        expect(res.status).toBe('PASS');
        expect(typeof res.latencyMs).toBe('number');
      }

      // Check 4 confirms confirmation code generation
      const deletionCheck = report.results.find((r) => r.id === 4);
      expect(deletionCheck?.details).toContain('Confirmation code generated');

      // Check 6 confirms cron route is secured (401)
      const cronCheck = report.results.find((r) => r.id === 6);
      expect(cronCheck?.details).toContain('HTTP 401');
    });
  });
});
