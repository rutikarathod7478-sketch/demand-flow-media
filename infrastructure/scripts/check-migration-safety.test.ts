import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { analyzeMigrationSafety } from './check-migration-safety.mjs';

describe('Migration Compatibility Safety Guard', () => {
  it('passes on all current repository migrations', () => {
    const result = analyzeMigrationSafety();
    expect(result.checkedFiles).toBeGreaterThanOrEqual(2);
    expect(result.safe).toBe(true);
    expect(result.violations).toEqual([]);
  });

  it('blocks destructive DDL such as DROP COLUMN or DROP TABLE', async () => {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'df-mig-safe-'));
    try {
      await fs.writeFile(
        path.join(tmpDir, '0099_breaking.sql'),
        'ALTER TABLE system_records DROP COLUMN title;',
      );

      const result = analyzeMigrationSafety(tmpDir);
      expect(result.safe).toBe(false);
      expect(result.violations[0]?.rule).toBe('DROP COLUMN');
    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true });
    }
  });
});
