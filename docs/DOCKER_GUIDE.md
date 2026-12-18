# DemandFlow Media — Docker Infrastructure Guide

## 1. Container Topology

### Development (`docker-compose.yml`)

- `postgres` (`postgres:17-alpine`): Persistent named volume `pgdata_dev`, initializes separated roles via [database/init/01_create_roles.sh](../database/init/01_create_roles.sh), binds `127.0.0.1:5432` for local dev/integration tools.
- `migrator`: Runs [migrator.ts](../apps/api/src/database/migrator.ts) (`up`) once `postgres` is healthy.
- `api`: Multi-stage [api.Dockerfile](../infrastructure/docker/api.Dockerfile) (`target: dev`), mounts source for hot reload.
- `web`: Multi-stage [web.Dockerfile](../infrastructure/docker/web.Dockerfile) (`target: dev`), mounts source for hot reload.
- `nginx`: [nginx.Dockerfile](../infrastructure/docker/nginx.Dockerfile), exposes port `80`, mounts [upstream-dev.conf](../infrastructure/nginx/conf.d/upstream-dev.conf).

### Production (`docker-compose.infra.yml` + `docker-compose.app.yml` + `docker-compose.migrate.yml`)

Production separates **stateful/ingress infrastructure** from **ephemeral Blue/Green application stacks**:

- **Core Infra (`docker-compose.infra.yml`, project `demandflow-infra`)**:
  - `postgres` (`demandflow-prod-postgres`): Uses named volume `pgdata_prod`. Exposes **no host ports**.
  - `nginx` (`demandflow-prod-nginx`): Sole public ingress (`80:80`), mounts `nginx_active_upstream` volume over `/etc/nginx/conf.d`.
  - Network: `demandflow_internal` bridge network.
- **Color App Stacks (`docker-compose.app.yml`, projects `demandflow-blue` & `demandflow-green`)**:
  - Non-root production runner images (`apiuser` / `nextjs`), Next.js `standalone` output, `stop_grace_period: 30s`, Docker healthchecks, pinned `APP_VERSION` tags, zero host port bindings.
- **One-Off Migration Runner (`docker-compose.migrate.yml`)**:
  - Executes forward-only SQL migrations using `demandflow_migrator` inside `demandflow_internal`.

## 2. Persistent Storage & Networking Rules

- **Never store database files inside container layers**: `pgdata_dev` and `pgdata_prod` are independent named Docker volumes.
- **Never run `docker-compose down` in production**: Running `down` tears down networks, volumes if `-v` is passed, and active containers. Use project-scoped Blue/Green scripts instead.
- **Port isolation**: In production, only `nginx` binds host port `80`. `postgres`, `api-blue/green`, and `web-blue/green` communicate strictly over `demandflow_internal`.

## 3. Useful Docker Commands

```powershell
# Development stack
docker-compose up --build -d
docker-compose ps
docker-compose logs -f api web nginx

# Validate Compose manifests
docker-compose -f docker-compose.yml config -q
docker-compose -f docker-compose.infra.yml config -q
docker-compose -f docker-compose.app.yml config -q
```
