# DemandFlow Media — Database Test Report

**Date**: 2026-12-22

## Automated Checks Executed & Passed
1. **API Unit & SQL Audit Suite** (`npx vitest run apps/api/src/`):
   - **11/11 test files passed, 35/35 tests passed**
   - `sql-and-schema.test.ts` verified: zero Prisma/ORM dependencies, parameterized SQL (`$1`), SQL injection blocked by Zod validation, oversized payloads rejected, PK/UNIQUE/CHECK/FK/INDEX definitions present across `database/migrations/*.sql`.
   - `migrator.test.ts` verified: transactional migrations with advisory locks.
   - `pool.test.ts` verified: pool telemetry and error handling.
   - `careers.test.ts`, `contact.test.ts`, `presenter.test.ts`, `records.test.ts`, `health.test.ts`, `concurrency.test.ts`, `authBoundary.test.ts`, `errorHandler.test.ts` all passed.
2. **TypeScript Typecheck** (`npm run typecheck --workspace=@demandflow/api`):
   - **Passed with 0 errors**.

## Environment-Blocked Live DB Checks
- **Docker Desktop Daemon**: `docker.exe` is installed, but the Docker Desktop daemon did not respond on this machine during verification (`docker info` hung/timed out).
- **Local PostgreSQL Service**: `psql` is not installed and no PostgreSQL server is listening on `localhost:5432`.
- Therefore, **live container startup (`docker compose up -d --build`) and live SQL migration execution against PostgreSQL 17 must be run once Docker Desktop or a local PostgreSQL server is started.**
