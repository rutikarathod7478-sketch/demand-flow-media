import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_SRC_DIR = path.resolve(__dirname, '..');

function collectCssModuleFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectCssModuleFiles(fullPath));
    } else if (entry.name.endsWith('.module.css')) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('CSS and Animation Isolation Rules', () => {
  it('keeps globals.css free of !important and generic component class selectors', () => {
    const globalsContent = fs.readFileSync(
      path.join(WEB_SRC_DIR, 'styles', 'globals.css'),
      'utf8',
    );

    expect(globalsContent).not.toMatch(/!important/i);
    expect(globalsContent).not.toMatch(/\.(btn|button|card|container|section|panel)\b/);
  });

  it('keeps all CSS Modules free of !important and :global() leaks', () => {
    const moduleFiles = collectCssModuleFiles(WEB_SRC_DIR);
    expect(moduleFiles.length).toBeGreaterThanOrEqual(8);

    for (const filePath of moduleFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      expect(content, `${filePath} should not use !important`).not.toMatch(/!important/i);
      expect(content, `${filePath} should not leak :global()`).not.toMatch(
        /:global\s*\(/,
      );
    }
  });

  it('uses unique scoped @keyframes names across CSS Modules', () => {
    const moduleFiles = collectCssModuleFiles(WEB_SRC_DIR);
    const seenKeyframes = new Map<string, string>();

    for (const filePath of moduleFiles) {
      const content = fs.readFileSync(filePath, 'utf8');
      const matches = content.matchAll(/@keyframes\s+([a-zA-Z0-9_-]+)/g);
      for (const match of matches) {
        const name = match[1];
        if (!name) continue;
        expect(
          seenKeyframes.has(name),
          `Duplicate @keyframes "${name}" in ${filePath} and ${seenKeyframes.get(name)}`,
        ).toBe(false);
        expect(name.startsWith('df')).toBe(true);
        seenKeyframes.set(name, filePath);
      }
    }
  });
});
