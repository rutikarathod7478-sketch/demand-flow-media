# DemandFlow Media — PostgreSQL Database

Native PostgreSQL SQL schema, forward-only migrations, rollbacks, seeds, and safe bootstrap scripts. **No Prisma or ORM is used.**

## Directory Layout

- `init/` — First-boot PostgreSQL Docker cluster role initialization (`01_create_roles.sh`).
- `migrations/` — Ordered, checksum-tracked SQL migrations (`0001` through `0010`).
- `rollbacks/` — Manual down-migration SQL files for emergencies (`0002`, `0006`–`0010`).
- `seeds/` — Idempotent development/baseline SQL seeds (`0001`, `0002`).
- `scripts/` — Safe database bootstrap script (`bootstrap-db.ts`) for existing PostgreSQL servers.

## Commands

```bash
# Start PostgreSQL, initialize DB, run pending migrations, and start the stack
docker compose up -d --build

# Against an existing PostgreSQL server (creates DB only if missing)
npx tsx database/scripts/bootstrap-db.ts

# Run pending SQL migrations
npm run db:migrate:sql --workspace=@demandflow/api

# Verify migration checksums
npm run db:verify:sql --workspace=@demandflow/api

# Check migration status
npx tsx apps/api/src/database/migrator.ts status

# Run idempotent seeds (non-production only)
npx tsx apps/api/src/database/migrator.ts seed
```
