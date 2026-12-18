# DemandFlow Media — PostgreSQL, Migration & Rollback Guide

## 1. Architecture Overview

- **Driver**: Native `pg` (`node-postgres`) with parameterized SQL (`$1, $2, ...`) only — no ORM or Prisma.
- **Configuration**: Centralized in [apps/api/src/config/database.ts](../apps/api/src/config/database.ts) and validated at startup via [apps/api/src/config/env.ts](../apps/api/src/config/env.ts).
- **Connection Pooling & Monitoring**: Managed by [apps/api/src/database/pool.ts](../apps/api/src/database/pool.ts) (`getPool`, `query`, `withTransaction`, `getPoolMetrics`, `startPoolMonitor`, `closePool`). Sanitized pool telemetry is exposed in `GET /api/v1/health/ready`.
- **Credential Isolation**: Database URLs and passwords exist only in backend environment variables and are never imported by `apps/web` or `packages/shared`.

## 2. Role Separation

Initialized by [database/init/01_create_roles.sh](../database/init/01_create_roles.sh):

| Role                  | Env Variable                               | Privileges                                                                                  | Usage                                                                   |
| --------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `demandflow_migrator` | `MIGRATION_DATABASE_URL` / `DB_MIGRATOR_*` | Schema `public` owner (`CREATE`, `ALTER`, `DROP`, `INDEX`)                                  | Exclusively used by [migrator.ts](../apps/api/src/database/migrator.ts) |
| `demandflow_app`      | `DATABASE_URL` / `DB_APP_*`                | DML only (`SELECT`, `INSERT`, `UPDATE`, `DELETE` on tables; `USAGE`, `SELECT` on sequences) | Runtime Express API pool (`apps/api`)                                   |

## 3. SQL Migration Runner

Migrations live in `database/migrations/` using `<digits>_<name>.sql` naming (for example `0001_initial_foundation.sql`, `0002_system_records.sql`).

How [migrator.ts](../apps/api/src/database/migrator.ts) works:

1. Acquires PostgreSQL session advisory lock `pg_advisory_lock(74839201)` so concurrent deployments never race.
2. Ensures `schema_migrations (version, name, checksum, applied_at)` exists.
3. Computes a SHA-256 checksum for every SQL file. If an already-applied migration was modified, execution aborts immediately.
4. Wraps each pending migration file + its `schema_migrations` insert in a `BEGIN ... COMMIT` transaction (`ROLLBACK` on error).

### CLI Commands

```powershell
# Apply pending migrations
npm run db:migrate

# Show applied and pending migrations
npm run db:status

# Verify SHA-256 checksums of applied migrations without modifying schema
npm run db:verify

# Run development-only seed files (refuses NODE_ENV=production)
npm run db:seed
```

## 4. Zero-Downtime Expand-and-Contract Rules

Because Blue and Green application containers share the same PostgreSQL database during deployments:

1. **Never edit an already-applied migration.** Create a new numbered migration instead.
2. **Expand first**: Add nullable columns, new tables, or `CREATE INDEX CONCURRENTLY` indexes in backward-compatible migrations before deploying code that writes to them.
3. **Avoid breaking DDL**: Do not `DROP TABLE`, `DROP COLUMN`, `RENAME COLUMN`, or tighten `NOT NULL` constraints while the older color (`blue` or `green`) is still serving traffic or within its rollback window.
4. **Contract later**: Only drop obsolete columns/tables in a subsequent release after the older containers are retired.

## 5. Rollback Procedure

Automated `DOWN` migrations are intentionally **not** run automatically during Blue-Green rollbacks, because dropping tables or columns after traffic has written new rows causes data loss and breaks active connections.

### Scenario A — Application Release Fails Before or After Traffic Switch

1. Switch Nginx upstream back to the previous healthy color (`blue` ↔ `green`) and run `nginx -t && nginx -s reload`.
2. Because all deployed migrations are backward-compatible (expand-only), the previous application version continues running cleanly without rolling back the schema.

### Scenario B — Forward Fix (Preferred Schema Correction)

1. Author a new numbered migration (`0003_<fix>.sql`) to correct indexes, defaults, or constraints safely.
2. Verify with `npm run db:verify` and apply with `npm run db:migrate`.

### Scenario C — Controlled Manual Schema Rollback

Only execute manual rollback scripts (such as [database/rollbacks/0002_system_records.rollback.sql](../database/rollbacks/0002_system_records.rollback.sql)) when **no running application container** reads or writes the target tables:

1. Drain/stop all application containers referencing the schema change.
2. Take a PostgreSQL backup (`pg_dump`) before executing destructive SQL.
3. Run the manual rollback script inside a transaction using `demandflow_migrator`:
   ```powershell
   psql "$MIGRATION_DATABASE_URL" -v ON_ERROR_STOP=1 -f database/rollbacks/0002_system_records.rollback.sql
   ```
4. Confirm status with `npm run db:status`.
