# DemandFlow Media — Database Migrations

Migrations live in `database/migrations/` and are tracked in `schema_migrations (version, name, checksum, applied_at)`.

## Migration List
| Version | File | Purpose |
|---|---|---|
| `0001` | `0001_initial_foundation.sql` | `app_metadata` table |
| `0002` | `0002_system_records.sql` | `system_records` & `system_record_events` |
| `0003` | `0003_career_applications.sql` | `career_applications` |
| `0004` | `0004_contact_enquiries.sql` | `contact_enquiries` |
| `0005` | `0005_contact_enquiry_updates.sql` | 13 service options & nullable phone/industry |
| `0006` | `0006_auth_and_rbac.sql` | Users, roles, permissions, sessions, reset tokens |
| `0007` | `0007_cms_content_and_media.sql` | Blog, categories, authors, media metadata, navbar, footer |
| `0008` | `0008_careers_positions.sql` | `career_positions` + `career_applications.position_id` |
| `0009` | `0009_ai_digital_presenter.sql` | Presenter profiles, scripts, sessions, messages |
| `0010` | `0010_system_audit_and_settings.sql` | `app_settings`, `activity_logs`, `audit_logs` |

## Commands
```bash
npm run db:migrate    # Apply pending migrations inside transactions with advisory lock
npm run db:status     # Show applied and pending migrations
npm run db:verify     # Verify SHA-256 checksums of all applied migrations
npm run db:seed       # Run idempotent dev/baseline seeds (non-production only)
```

Rollback scripts are in `database/rollbacks/` (`0002`, `0006`–`0010`) for manual recovery only.
