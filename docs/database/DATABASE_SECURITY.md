# DemandFlow Media — Database Security

- **No ORM / No Prisma**: Native parameterized `pg` SQL queries (`$1, $2, ...`) prevent SQL injection.
- **Least-Privilege Roles**: `database/init/01_create_roles.sh` separates `demandflow_migrator` (DDL owner) from `demandflow_app` (DML only: `SELECT, INSERT, UPDATE, DELETE`).
- **No Plaintext Secrets**:
  - `user_sessions.token_hash` and `password_reset_tokens.token_hash` store hashes only.
  - `users.password_hash` stores hashed passwords only (Argon2id/scrypt).
  - Seeds contain **zero** plaintext passwords or API keys.
- **Auditability**: `audit_logs` and `activity_logs` track state changes with actor, entity, old/new JSONB values, and IP address.
- **Safe Error Handling**: Database credentials are never exposed to the frontend or logged in error responses.
