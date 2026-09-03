import { describe, it, expect } from 'vitest';
import { runLaunchChecklist, LaunchVerificationReport } from '../../scripts/launch-checklist';

describe('Production Launch & Cutover Verification Suite', () => {
  it('executes all 6 pre-launch connectivity and service layers with 100% success', async () => {
    const report: LaunchVerificationReport = await runLaunchChecklist();

    expect(report.allPassed).toBe(true);
    expect(report.appId).toBe('861417216100392');
    expect(report.targetUrl).toContain('loyalties.space');
    expect(report.results.length).toBe(6);

    const step1 = report.results.find((r) => r.id === 1);
    expect(step1?.status).toBe('PASS');
    expect(step1?.details).toContain('Keyring v1');

    const step2 = report.results.find((r) => r.id === 2);
    expect(step2?.status).toBe('PASS');
    expect(step2?.details).toContain('logs_token_vault');

    const step3 = report.results.find((r) => r.id === 3);
    expect(step3?.status).toBe('PASS');
    expect(step3?.details).toContain('challenge');

    const step4 = report.results.find((r) => r.id === 4);
    expect(step4?.status).toBe('PASS');
    expect(step4?.details).toContain('401');

    const step5 = report.results.find((r) => r.id === 5);
    expect(step5?.status).toBe('PASS');
    expect(step5?.details).toContain('Instagram');

    const step6 = report.results.find((r) => r.id === 6);
    expect(step6?.status).toBe('ACTIVE');
  }, 15000);

  it('validates the complete 8-endpoint live HTTP route matrix', async () => {
    const report = await runLaunchChecklist();

    expect(report.routeMatrix.length).toBe(8);

    const pathsChecked = report.routeMatrix.map((r) => r.path);
    expect(pathsChecked).toContain('/');
    expect(pathsChecked).toContain('/settings/connections');
    expect(pathsChecked).toContain('/api/connections');
    expect(pathsChecked).toContain('/live');
    expect(pathsChecked).toContain('/data-deletion/status');
    expect(pathsChecked).toContain('/privacy');
    expect(pathsChecked).toContain('/terms');
    expect(pathsChecked).toContain('/api/cron/publish-scheduled');

    // Confirm that every route fulfilled its expected HTTP status code
    for (const route of report.routeMatrix) {
      expect(route.ok).toBe(true);
      expect(route.status).toBe(route.expected);
    }
  }, 15000);
});
