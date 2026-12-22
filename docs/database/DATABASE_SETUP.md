# DemandFlow Media — Database Setup

## Option 1: Docker Compose (Automatic Initialization)
```bash
docker compose up -d --build
```
What happens automatically:
1. `postgres` (`postgres:17-alpine`) starts with persistent volume `pgdata_dev`.
2. On first boot, `database/init/01_create_roles.sh` creates `demandflow_migrator` and least-privilege `demandflow_app` roles.
3. `migrator` waits for `postgres` healthcheck, then runs `migrator.ts up && migrator.ts seed`.
4. `api` starts only after `migrator` exits with status `0` and verifies connectivity via `SELECT NOW()`.

## Option 2: Existing PostgreSQL Server
1. Set environment variables in `.env`: `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `DB_APP_USER`, `DB_APP_PASSWORD`, `DB_MIGRATOR_USER`, `DB_MIGRATOR_PASSWORD`.
2. Create the database if missing (safe, never drops existing DB):
   ```bash
   npm run db:bootstrap
   ```
3. Run migrations and baseline seeds:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
4. Optional API auto-migration on startup: set `AUTO_RUN_MIGRATIONS=true`.
