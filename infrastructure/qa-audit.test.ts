import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

function readRepoFile(relPath: string): string {
  return fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
}

describe('Docker, Compose & Deployment QA Audit', () => {
  it('enforces multi-stage builds, non-root users, and HEALTHCHECK in production Dockerfiles', () => {
    const apiDocker = readRepoFile('infrastructure/docker/api.Dockerfile');
    const webDocker = readRepoFile('infrastructure/docker/web.Dockerfile');
    const nginxDocker = readRepoFile('infrastructure/docker/nginx.Dockerfile');

    expect(apiDocker).toContain('FROM base AS runner');
    expect(apiDocker).toContain('USER apiuser');
    expect(apiDocker).toContain('HEALTHCHECK');

    expect(webDocker).toContain('FROM base AS runner');
    expect(webDocker).toContain('USER nextjs');
    expect(webDocker).toContain('HEALTHCHECK');

    expect(nginxDocker).toContain('HEALTHCHECK');
  });

  it('configures persistent PostgreSQL volume, internal networking, restart policies, and graceful shutdown in production Compose', () => {
    const infra = readRepoFile('docker-compose.infra.yml');
    const app = readRepoFile('docker-compose.app.yml');

    expect(infra).toContain('pgdata_prod:/var/lib/postgresql/data');
    expect(infra).toContain('restart: unless-stopped');
    expect(infra).toContain('demandflow_internal:');
    expect(infra).not.toMatch(/5432:5432/);

    expect(app).toContain('stop_grace_period: 30s');
    expect(app).toContain('restart: unless-stopped');
    expect(app).toContain('healthcheck:');
    expect(app).not.toMatch(/ports:/);
  });

  it('never executes docker-compose down in production deployment or rollback scripts', () => {
    const scripts = [
      'infrastructure/deployment/deploy.sh',
      'infrastructure/deployment/rollback.sh',
      'infrastructure/deployment/deploy.ps1',
      'infrastructure/deployment/rollback.ps1',
    ];

    for (const scriptPath of scripts) {
      const content = readRepoFile(scriptPath);
      expect(content, `${scriptPath} must never call docker compose down`).not.toMatch(
        /docker[- ]compose[^\n]*\bdown\b/,
      );
    }

    const deploySh = readRepoFile('infrastructure/deployment/deploy.sh');
    expect(deploySh).toContain('nginx -t && nginx -s reload');
    expect(deploySh).toContain('check-migration-safety.mjs');
    expect(deploySh).toContain('cleanup_on_failure');
  });
});
