# DemandFlow Media — PostgreSQL, Prisma & Migration Guide

## 1. Architecture Overview

- **Database**: PostgreSQL 17.
- **ORM / Migrations**: Prisma ORM 6 (`prisma` CLI + `@prisma/client`), configured in [apps/api/prisma/schema.prisma](../apps/api/prisma/schema.prisma).
- **Runtime data access**: New modules should use the shared `PrismaClient` singleton in [apps/api/src/database/prisma.ts](../apps/api/src/database/prisma.ts). The legacy `pg` pool in [apps/api/src/database/pool.ts](../apps/api/src/database/pool.ts) remains for existing raw-SQL modules (`records`, `careers`, `contact`, `presenter`, `health`) until they are migrated to Prisma.
- **Credential Isolation**: Database URLs exist only in backend environment variables (`apps/api/.env`, root `.env`) and are never imported by `apps/web` or `packages/shared`.

### Environment variables

| Variable             | Used by                              | Notes                                                        |
| -------------------- | ------------------------------------ | ------------------------------------------------------------ |
| `DATABASE_URL`       | Prisma Client at runtime             | `demandflow_app` role — DML only, least privilege            |
| `DIRECT_URL`         | `prisma migrate` / `prisma db execute`| `demandflow_migrator` role — owns schema, runs DDL           |
| `MIGRATION_DATABASE_URL` | Legacy SQL migrator (`db:*:sql`) | Kept for the old migration runner                            |
| `DB_APP_*` / `DB_MIGRATOR_*` | Legacy `pg` pool config      | Used to build URLs when `DATABASE_URL`/`MIGRATION_DATABASE_URL` are absent |

`apps/api/.env` holds the API/Prisma variables; the repo-root `.env` is used by Docker Compose and other tooling. Never commit real credentials — `.env` is gitignored.

## 2. Role Separation

Initialized by [database/init/01_create_roles.sh](../database/init/01_create_roles.sh) on first cluster boot:

| Role                  | Privileges                                                            | Usage                                            |
| --------------------- | --------------------------------------------------------------------- | ------------------------------------------------ |
| `demandflow_migrator` | Owns schema `public`; `CREATE`/`ALTER`/`DROP`/`INDEX`                 | `DIRECT_URL` — Prisma Migrate only               |
| `demandflow_app`      | DML only (`SELECT`, `INSERT`, `UPDATE`, `DELETE`; `USAGE` on sequences)| `DATABASE_URL` — runtime Prisma Client / `pg` pool |

> **Dev note**: `prisma migrate dev` needs a shadow database, which requires `CREATEDB` on the migration role. For local development either grant it (`ALTER ROLE demandflow_migrator CREATEDB;`) or use `prisma migrate deploy` against a fresh database instead.

## 3. Prisma Workflow

Schema: `apps/api/prisma/schema.prisma` — single source of truth for all tables (users/RBAC, CMS, blog, services, contact, careers, AI presenter, system tables).

### CLI Commands

```powershell
# Generate Prisma Client after schema changes
npm run db:generate

# Create & apply a new migration in development (needs live Postgres)
npm run db:migrate            # wraps: prisma migrate dev --schema apps/api/prisma/schema.prisma

# Apply pending migrations in production / CI (no shadow DB needed)
npm run db:deploy             # wraps: prisma migrate deploy

# Show migration status
npm run db:status             # wraps: prisma migrate status

# Seed reference data (roles, permissions, dev admin)
npm run db:seed               # wraps: tsx apps/api/prisma/seed.ts

# Browse data
npm run db:studio
```

All commands delegate to the `@demandflow/api` workspace; run them from the repo root.

### Module map

| Module            | Prisma models                                                        |
| ----------------- | -------------------------------------------------------------------- |
| Users / Auth      | `User`, `Role`, `Permission`, `UserRole`, `RolePermission`, `UserSession`, `PasswordResetToken` |
| CMS               | `Page`, `PageSection`, `NavigationItem`, `MediaAsset`                |
| Blog              | `BlogPost`, `BlogCategory`, `BlogTag`, `BlogPostTag`, `Author`       |
| Services          | `Service`, `ServiceCategory`, `ServiceFeature`                       |
| Contact           | `ContactEnquiry`                                                     |
| Careers           | `CareerApplication`                                                  |
| AI Presenter      | `PresenterProfile`, `PresenterScript`, `PresenterSession`, `PresenterMessage` |
| System            | `AppMetadata`, `SystemRecord`, `SystemRecordEvent`, `AppSetting`, `ActivityLog`, `AuditLog` |

## 4. Migration Rules (expand-and-contract)

Blue and Green containers share one database during deploys:

1. **Never edit an applied migration.** Create a new migration instead.
2. **Expand first**: additive changes (new tables, nullable columns, indexes) before deploying code that depends on them.
3. **Avoid breaking DDL**: no `DROP`/`RENAME`/`NOT NULL` tightening while the old color is still serving or within its rollback window.
4. **Contract later**: destructive cleanup only in a subsequent release.
5. `prisma/migrations/migration_lock.toml` is committed; migration folders are version-controlled.

## 5. Local PostgreSQL Setup

The dev database runs in Docker (`docker-compose.yml`, service `postgres`, bound to `127.0.0.1:5432`):

```powershell
docker compose up -d postgres
npm run db:migrate
npm run db:seed
```

For a non-Docker install, create the `demandflow` database plus the `demandflow_app` / `demandflow_migrator` roles (see `database/init/01_create_roles.sh`) and point `DATABASE_URL`/`DIRECT_URL` at it.

## 6. Legacy SQL Migrations

`database/migrations/0001`–`0004` were applied by the retired custom runner (`src/database/migrator.ts`, still available as `db:migrate:sql` / `db:verify:sql`). Their tables (`app_metadata`, `system_records`, `system_record_events`, `career_applications`, `contact_enquiries`) are modeled in `schema.prisma`. On a fresh database, Prisma creates everything; on a database that already has the legacy tables, baseline with `prisma migrate resolve` or reconcile column types before `migrate deploy`.
