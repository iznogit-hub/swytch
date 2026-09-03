import { describe, it, expect } from 'vitest';
import {
  auditActiveEnvironment,
  scanSourceCodeForPlaceholders,
  maskValue,
} from '../../scripts/audit-placeholders';

describe('Repository Placeholder & Credential Audit Suite', () => {
  it('validates that active production environment variables are present and meet minimum length', () => {
    const result = auditActiveEnvironment();

    expect(result.allValid).toBe(true);
    expect(result.entries.length).toBe(5);

    for (const entry of result.entries) {
      expect(entry.status).toBe('ACTIVE');
      expect(entry.charCount).toBeGreaterThanOrEqual(10);
      expect(entry.maskedPreview).not.toBe('[NOT SET]');
      expect(entry.maskedPreview).not.toBe('[EMPTY]');
    }
  });

  it('masks sensitive production credentials so secret bytes are never exposed', () => {
    expect(maskValue('861417216100392')).toBe('8614...0392');
    expect(maskValue('0a2ecc05f90d7a16802d9e6a202dde90')).toBe('0a2e...de90');
    expect(maskValue('short')).toBe('****');
    expect(maskValue(undefined)).toBe('[EMPTY]');
  });

  it('verifies that no silent fallback traps or unhandled mock secrets exist in production runtime paths', () => {
    const scan = scanSourceCodeForPlaceholders();
    expect(scan.clean).toBe(true);
    expect(scan.findings.filter((f) => f.severity === 'HIGH').length).toBe(0);
  });
});
