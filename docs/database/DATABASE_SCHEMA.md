# DemandFlow Media — Database Schema Reference

All tables use `TIMESTAMPTZ` for timestamps (UTC) and `UUID` primary keys (`gen_random_uuid()` via `pgcrypto`) unless noted otherwise.

## Core & Existing Tables (`0001`–`0005`)
- `app_metadata` (`key` VARCHAR(128) PK, `value` JSONB, `description` TEXT)
- `system_records` (`id` UUID PK, `slug` UNIQUE, `title`, `payload` JSONB, `status` CHECK `active|archived`)
- `system_record_events` (`id` UUID PK, `record_id` FK → `system_records.id` ON DELETE RESTRICT, `event_type`, `metadata` JSONB)
- `career_applications` (`id` UUID PK, `reference_code` UNIQUE, applicant fields, `privacy_consent` CHECK `TRUE`, `resume_data` BYTEA <= 2 MB, `status` CHECK `submitted|reviewing|archived`, `position_id` FK → `career_positions.id` ON DELETE SET NULL)
- `contact_enquiries` (`id` UUID PK, `reference_code` UNIQUE, B2B contact fields, `service_interested_in` CHECK 13 options, `status` CHECK `new|qualified|archived`)

## Auth & RBAC (`0006`)
- `users`: `id`, `email` (UNIQUE), `password_hash`, `full_name`, `status` (`active|invited|suspended|deactivated`), `email_verified_at`, `last_login_at`, `created_at`, `updated_at`
- `roles`: `id`, `name` (UNIQUE), `description`, `created_at`, `updated_at`
- `permissions`: `id`, `key` (UNIQUE), `description`, `created_at`
- `user_roles`: `(user_id, role_id)` PK, FKs with `ON DELETE CASCADE`
- `role_permissions`: `(role_id, permission_id)` PK, FKs with `ON DELETE CASCADE`
- `user_sessions`: `id`, `user_id` FK, `token_hash` (UNIQUE, >= 32 chars), `ip_address`, `user_agent`, `expires_at`, `revoked_at`
- `password_reset_tokens`: `id`, `user_id` FK, `token_hash` (UNIQUE), `expires_at`, `used_at`

## Website CMS & Media (`0007`)
- `cms_categories`: `id`, `slug` (UNIQUE), `name`, `description`
- `cms_authors`: `id`, `user_id` (UNIQUE FK → `users`), `name`, `email`, `photo_url`, `short_bio`, `designation`
- `cms_media_items`: `id`, `name`, `url`, `kind` (`image|video|doc`), `mime_type`, `size_bytes`, `alt_text`, `uploaded_by_id` FK
- `cms_blog_posts`: `id`, `slug` (UNIQUE), `title`, `excerpt`, `category_id` FK, `author_id` FK, `cover_media_id` FK, `cover_image`, `cover_alt`, `status` (`published|draft|scheduled|archived`), `published_at`, `scheduled_for`, `reading_time_minutes`, `featured`, SEO columns
- `cms_blog_sections`: `id`, `post_id` FK (`ON DELETE CASCADE`), `heading`, `paragraphs` JSONB, `sort_order`
- `cms_blog_tags`: `id`, `slug` (UNIQUE), `name`
- `cms_blog_post_tags`: `(post_id, tag_id)` PK
- `cms_navbar_config`: singleton `id = 'default'`, logo metadata
- `cms_nav_items`: `id`, `label`, `href`, `visible`, `sort_order`
- `cms_footer_config`: singleton `id = 'default'`, description, contact fields, copyright
- `cms_footer_links`: `id`, `group_type` (`quick|service|legal`), `label`, `href`, `sort_order`
- `cms_footer_socials`: `id`, `platform` (`linkedin|instagram|x|youtube|custom`), `label`, `href`, `sort_order`

## Careers Positions (`0008`)
- `career_positions`: `id`, `title`, `department`, `employment_type`, `location`, `experience`, `short_description`, `responsibilities` JSONB, `qualifications` JSONB, `status` (`open|paused|closed`), `is_sample_vacancy`

## AI Digital Presenter (`0009`)
- `presenter_profiles`: `id`, `name`, `voice_id`, `avatar_url`, `config` JSONB, `is_active`
- `presenter_scripts`: `id`, `profile_id` FK, `section_key`, `title`, `script_text`, `voiceover_url`, `animation_ref`, `sort_order`, `is_active`, UNIQUE `(profile_id, section_key)`
- `presenter_sessions`: `id`, `profile_id` FK, `visitor_id`, `channel`, `status` (`active|completed|abandoned`), `metadata` JSONB, `started_at`, `ended_at`
- `presenter_messages`: `id`, `session_id` FK (`ON DELETE CASCADE`), `role` (`user|assistant|system`), `content`, `tokens_used`

## System Audit & Settings (`0010`)
- `app_settings`: `id`, `key` (UNIQUE), `value` JSONB, `setting_group`, `description`
- `activity_logs`: `id`, `actor_user_id` FK, `action`, `entity_type`, `entity_id`, `metadata` JSONB, `ip_address`, `created_at`
- `audit_logs`: `id`, `actor_user_id` FK, `action`, `entity_type`, `entity_id`, `old_value` JSONB, `new_value` JSONB, `ip_address`, `created_at`
