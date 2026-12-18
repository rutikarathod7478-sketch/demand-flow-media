# DemandFlow Media — Zero-Downtime Blue-Green Deployment Guide

## 1. Blue-Green Architecture

- **Active color** (`blue` or `green`) serves 100% of production traffic through `demandflow-prod-nginx`.
- **Inactive color** is built, started, health-checked, and smoke-tested on `demandflow_internal` while the active color continues serving live users untouched.
- **Traffic cutover** replaces `/etc/nginx/conf.d/active-upstream.conf` with `/etc/nginx/upstreams/upstream-<target>.conf`, validates configuration with `nginx -t`, and reloads workers gracefully via `nginx -s reload`.
- **Previous color preservation**: The previous color remains running warm after cutover so rollback is a sub-second Nginx reload.

## 2. Pre-Deploy Safety Gates

Before building or switching traffic:

1. Run code quality & test gates (`npm run format:check`, `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run build`).
2. [check-migration-safety.mjs](../infrastructure/scripts/check-migration-safety.mjs) inspects SQL files in `database/migrations/` and blocks destructive DDL (`DROP TABLE`, `DROP COLUMN`, `TRUNCATE`, `RENAME COLUMN`, `ALTER COLUMN ... TYPE`, `SET NOT NULL`) that would break currently running containers.

## 3. Initial Production Bootstrap (First-Time Setup)

1. Copy `.env.example` to `.env` and populate production secrets (`POSTGRES_PASSWORD`, `DB_APP_PASSWORD`, `DB_MIGRATOR_PASSWORD`, `CORS_ORIGIN`).
2. Start PostgreSQL and create `demandflow_internal`:
   ```bash
   docker-compose -p demandflow-infra -f docker-compose.infra.yml up -d postgres
   ```
3. Run initial SQL migrations:
   ```bash
   APP_VERSION=1.0.0 docker-compose -p demandflow-migrate -f docker-compose.migrate.yml run --rm migrator
   ```
4. Start initial `blue` stack:
   ```bash
   APP_VERSION=1.0.0 DEPLOY_COLOR=blue docker-compose -p demandflow-blue -f docker-compose.app.yml up -d --build
   ```
5. Start Nginx ingress (after `api-blue` and `web-blue` are healthy):
   ```bash
   docker-compose -p demandflow-infra -f docker-compose.infra.yml up -d --build nginx
   ```

## 4. Exact Deployment & Rollback Commands

### Deploy a New Version (Linux / Bash)

```bash
./infrastructure/deployment/deploy.sh 1.0.1
```

### Deploy a New Version (Windows / PowerShell)

```powershell
.\infrastructure\deployment\deploy.ps1 -AppVersion 1.0.1
```

### Immediate Rollback to Previous Warm Color

```bash
# Linux / Bash
./infrastructure/deployment/rollback.sh
```

```powershell
# Windows / PowerShell
.\infrastructure\deployment\rollback.ps1
```

### Retire Old Color After Rollback Window

Only after verifying stability on the newly active color (e.g., 15–30 minutes), stop the inactive old stack without touching `infra` or the live color:

```bash
DEPLOY_COLOR=blue docker-compose -p demandflow-blue -f docker-compose.app.yml stop
```

## 5. Deployment Logs & Status Reporting

- Every deployment and rollback writes timestamped logs under `logs/deployments/`.
- Verify active color and version at any time:
  ```bash
  curl -s http://127.0.0.1/api/v1/health/ready
  curl -s http://127.0.0.1/api/health
  ```

## 6. Application-Level Zero Downtime vs. Infrastructure-Level High Availability

> [!IMPORTANT]
> Do not confuse **application-level zero-downtime deployment** with **infrastructure-level high availability (HA)**.

- **Application-Level Zero Downtime (provided by this setup)**:
  - Eliminates deployment outages caused by container restarts, image builds, and cold starts on a single host.
  - Uses graceful HTTP draining (`stop_grace_period: 30s`, `server.close()`, `pool.end()`), `nginx -s reload`, and expand-and-contract SQL migrations.
- **Infrastructure-Level High Availability (NOT provided by a single Docker host)**:
  - A single server running Docker Compose still has single points of failure: host hardware/OS reboots, single Nginx process, single PostgreSQL instance, and single host network interface.
  - True infrastructure HA requires multi-node orchestration (Kubernetes or multi-host Swarm), redundant external load balancers across availability zones, managed multi-AZ PostgreSQL with automatic failover/replicas, off-host backups, and external synthetic monitoring.
- **Verification Scope**: Production Docker container cutover must be verified end-to-end on a running Docker daemon before declaring live production readiness.
