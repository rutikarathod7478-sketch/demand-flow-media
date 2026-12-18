import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_MIGRATIONS_DIR = path.resolve(__dirname, '../../database/migrations');

const BREAKING_PATTERNS = [
  { name: 'DROP TABLE', regex: /\bDROP\s+TABLE\b/i },
  { name: 'DROP COLUMN', regex: /\bDROP\s+COLUMN\b/i },
  { name: 'TRUNCATE TABLE', regex: /\bTRUNCATE\b/i },
  { name: 'RENAME COLUMN', regex: /\bRENAME\s+COLUMN\b/i },
  { name: 'RENAME TABLE', regex: /\bRENAME\s+TO\b/i },
  { name: 'ALTER COLUMN TYPE', regex: /\bALTER\s+COLUMN\s+[\w"]+\s+TYPE\b/i },
  { name: 'SET NOT NULL', regex: /\bALTER\s+COLUMN\s+[\w"]+\s+SET\s+NOT\s+NULL\b/i },
];

export function stripSqlComments(sql) {
  return sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
}

export function analyzeMigrationSafety(migrationsDir = DEFAULT_MIGRATIONS_DIR) {
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  const violations = [];

  for (const file of files) {
    const rawSql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    if (rawSql.includes('-- zero-downtime-override: verified-contract')) {
      continue;
    }

    const cleanedSql = stripSqlComments(rawSql);
    for (const rule of BREAKING_PATTERNS) {
      if (rule.regex.test(cleanedSql)) {
        violations.push({
          file,
          rule: rule.name,
          reason: `Destructive or backward-incompatible DDL (${rule.name}) breaks currently running Blue/Green containers.`,
        });
      }
    }
  }

  return {
    checkedFiles: files.length,
    safe: violations.length === 0,
    violations,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const allowBreaking = process.argv.includes('--allow-breaking');
  const result = analyzeMigrationSafety();

  if (!result.safe && !allowBreaking) {
    console.error('[migration-safety] Blocked incompatible SQL migration(s):');
    for (const v of result.violations) {
      console.error(`  - ${v.file}: ${v.rule} -> ${v.reason}`);
    }
    process.exit(1);
  }

  console.info(
    `[migration-safety] Checked ${result.checkedFiles} migration(s): ${result.safe ? 'SAFE (expand-compatible)' : 'OVERRIDE ACTIVE'}`,
  );
}
