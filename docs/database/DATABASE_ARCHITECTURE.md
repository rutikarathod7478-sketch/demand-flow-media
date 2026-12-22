# DemandFlow Media — Database Architecture

## Stack & Restrictions
- **Database**: PostgreSQL 17 (`postgres:17-alpine` in Docker Compose)
- **Backend**: Node.js + Express.js + TypeScript
- **Driver**: `node-postgres` (`pg`) — **no Prisma, no ORM**
- **Queries**: Parameterized native SQL (`$1, $2, ...`)
- **Migrations**: Forward-only SQL files tracked in `schema_migrations` with SHA-256 checksums and PostgreSQL advisory locking (`pg_advisory_lock(74839201)`)

## Complete Module Inventory (Evidence-Based)
| Module | Migration | Tables | Status |
|---|---|---|---|
| Foundation | `0001_initial_foundation.sql` | `app_metadata` | Implemented & wired |
| System Records | `0002_system_records.sql` | `system_records`, `system_record_events` | Implemented & wired (`/api/v1/records`) |
| Careers Applications | `0003_career_applications.sql` | `career_applications` | Implemented & wired (`/api/v1/careers`) |
| Contact Enquiries | `0004`, `0005` | `contact_enquiries` | Implemented & wired (`/api/v1/contact`) |
| Auth & RBAC | `0006_auth_and_rbac.sql` | `users`, `roles`, `permissions`, `user_roles`, `role_permissions`, `user_sessions`, `password_reset_tokens` | Schema, rollbacks & seeds ready |
| Website CMS & Media | `0007_cms_content_and_media.sql` | `cms_categories`, `cms_authors`, `cms_media_items`, `cms_blog_posts`, `cms_blog_sections`, `cms_blog_tags`, `cms_blog_post_tags`, `cms_navbar_config`, `cms_nav_items`, `cms_footer_config`, `cms_footer_links`, `cms_footer_socials` | Schema, rollbacks, repository & `/api/v1/cms` routes ready |
| Career Positions | `0008_careers_positions.sql` | `career_positions` + `career_applications.position_id` | Schema, rollbacks & `/api/v1/cms/positions` ready |
| AI Digital Presenter | `0009_ai_digital_presenter.sql` | `presenter_profiles`, `presenter_scripts`, `presenter_sessions`, `presenter_messages` | Schema, rollbacks, seeds & repository ready |
| Audit & Settings | `0010_system_audit_and_settings.sql` | `app_settings`, `activity_logs`, `audit_logs` | Schema, rollbacks & seeds ready |

## Note on DemandFlow Bridge
No DemandFlow Bridge application source code exists in this repository (`bridge` appears only in Docker networking configuration and a CSS class in `ProblemGapScene`). No speculative Bridge tables were created.
