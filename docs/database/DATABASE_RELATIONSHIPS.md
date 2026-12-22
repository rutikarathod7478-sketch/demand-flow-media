# DemandFlow Media — Database Relationships

```mermaid
erDiagram
  users ||--o{ user_roles : has
  roles ||--o{ user_roles : assigned_to
  roles ||--o{ role_permissions : grants
  permissions ||--o{ role_permissions : included_in
  users ||--o{ user_sessions : owns
  users ||--o{ password_reset_tokens : requests
  users ||--o| cms_authors : profile
  users ||--o{ cms_media_items : uploads
  users ||--o{ activity_logs : triggers
  users ||--o{ audit_logs : performs

  cms_categories ||--o{ cms_blog_posts : classifies
  cms_authors ||--o{ cms_blog_posts : writes
  cms_media_items ||--o{ cms_blog_posts : covers
  cms_blog_posts ||--o{ cms_blog_sections : contains
  cms_blog_posts ||--o{ cms_blog_post_tags : tagged_with
  cms_blog_tags ||--o{ cms_blog_post_tags : applied_to

  career_positions ||--o{ career_applications : receives

  presenter_profiles ||--o{ presenter_scripts : defines
  presenter_profiles ||--o{ presenter_sessions : runs
  presenter_sessions ||--o{ presenter_messages : logs

  system_records ||--o{ system_record_events : emits
```

## Referential Integrity Rules
- `ON DELETE CASCADE`: Ownership-bound child records (`user_roles`, `role_permissions`, `user_sessions`, `password_reset_tokens`, `cms_blog_sections`, `cms_blog_post_tags`, `presenter_scripts`, `presenter_messages`).
- `ON DELETE SET NULL`: Historical/attribution references (`cms_authors.user_id`, `cms_media_items.uploaded_by_id`, `cms_blog_posts.*_id`, `career_applications.position_id`, `presenter_sessions.profile_id`, `activity_logs.actor_user_id`, `audit_logs.actor_user_id`).
- `ON DELETE RESTRICT`: Immutable event trails (`system_record_events.record_id`).
