import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../../..');

function collectTsFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTsFiles(fullPath));
    } else if (
      (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) &&
      !entry.name.includes('.test.')
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('Database Credential Isolation', () => {
  it('ensures frontend and shared packages never import pg or reference DB credentials', () => {
    const targets = [
      path.join(REPO_ROOT, 'apps', 'web', 'src'),
      path.join(REPO_ROOT, 'packages', 'shared', 'src'),
    ];

    const forbiddenPatterns = [
      /from\s+['"]pg['"]/,
      /DATABASE_URL/,
      /MIGRATION_DATABASE_URL/,
      /DB_APP_PASSWORD/,
      /DB_MIGRATOR_PASSWORD/,
      /POSTGRES_PASSWORD/,
    ];

    for (const rootDir of targets) {
      for (const filePath of collectTsFiles(rootDir)) {
        const content = fs.readFileSync(filePath, 'utf8');
        for (const pattern of forbiddenPatterns) {
          expect(
            content,
            `${filePath} must not contain ${pattern.toString()}`,
          ).not.toMatch(pattern);
        }
      }
    }
  });
});
