-- Migration: 0007_cms_content_and_media
-- Purpose: Normalized Website CMS tables backing /admin, /blog, Navbar, and Footer.
--          Stores metadata/URLs only for media (large binaries belong in object storage).
-- Compatibility: Backward-compatible (additive only).

CREATE TABLE IF NOT EXISTS cms_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_cms_categories_slug UNIQUE (slug),
  CONSTRAINT chk_cms_categories_slug_nonempty CHECK (length(trim(slug)) >= 1),
  CONSTRAINT chk_cms_categories_name_nonempty CHECK (length(trim(name)) >= 1)
);

CREATE TABLE IF NOT EXISTS cms_authors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(180) NULL,
  photo_url VARCHAR(1000) NULL,
  short_bio TEXT NOT NULL DEFAULT '',
  designation VARCHAR(160) NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_cms_authors_user_id UNIQUE (user_id),
  CONSTRAINT chk_cms_authors_name_nonempty CHECK (length(trim(name)) >= 1)
);

CREATE TABLE IF NOT EXISTS cms_media_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  url VARCHAR(1000) NOT NULL,
  kind VARCHAR(16) NOT NULL,
  mime_type VARCHAR(128) NOT NULL,
  size_bytes INTEGER NOT NULL,
  alt_text VARCHAR(300) NULL,
  uploaded_by_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_cms_media_items_kind CHECK (kind IN ('image', 'video', 'doc')),
  CONSTRAINT chk_cms_media_items_size CHECK (size_bytes >= 0)
);

CREATE INDEX IF NOT EXISTS idx_cms_media_items_kind_uploaded
  ON cms_media_items (kind, uploaded_at DESC);

CREATE INDEX IF NOT EXISTS idx_cms_media_items_uploaded_by
  ON cms_media_items (uploaded_by_id);

CREATE TABLE IF NOT EXISTS cms_blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(200) NOT NULL,
  title VARCHAR(300) NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  category_id UUID NULL REFERENCES cms_categories(id) ON DELETE SET NULL,
  author_id UUID NULL REFERENCES cms_authors(id) ON DELETE SET NULL,
  cover_media_id UUID NULL REFERENCES cms_media_items(id) ON DELETE SET NULL,
  cover_image VARCHAR(1000) NOT NULL DEFAULT '',
  cover_alt VARCHAR(300) NOT NULL DEFAULT '',
  status VARCHAR(24) NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ NULL,
  scheduled_for TIMESTAMPTZ NULL,
  reading_time_minutes INTEGER NOT NULL DEFAULT 5,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_sample_content BOOLEAN NOT NULL DEFAULT FALSE,
  seo_title VARCHAR(200) NULL,
  seo_description VARCHAR(320) NULL,
  canonical_url VARCHAR(1000) NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_cms_blog_posts_slug UNIQUE (slug),
  CONSTRAINT chk_cms_blog_posts_status CHECK (status IN ('published', 'draft', 'scheduled', 'archived')),
  CONSTRAINT chk_cms_blog_posts_reading_time CHECK (reading_time_minutes > 0 AND reading_time_minutes <= 180)
);

CREATE INDEX IF NOT EXISTS idx_cms_blog_posts_status_published
  ON cms_blog_posts (status, published_at DESC);

CREATE INDEX IF NOT EXISTS idx_cms_blog_posts_category_id
  ON cms_blog_posts (category_id);

CREATE INDEX IF NOT EXISTS idx_cms_blog_posts_author_id
  ON cms_blog_posts (author_id);

CREATE TABLE IF NOT EXISTS cms_blog_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES cms_blog_posts(id) ON DELETE CASCADE,
  heading VARCHAR(300) NOT NULL,
  paragraphs JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_cms_blog_sections_sort CHECK (sort_order >= 0)
);

CREATE INDEX IF NOT EXISTS idx_cms_blog_sections_post_sort
  ON cms_blog_sections (post_id, sort_order ASC);

CREATE TABLE IF NOT EXISTS cms_blog_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_cms_blog_tags_slug UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS cms_blog_post_tags (
  post_id UUID NOT NULL REFERENCES cms_blog_posts(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES cms_blog_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE INDEX IF NOT EXISTS idx_cms_blog_post_tags_tag_id
  ON cms_blog_post_tags (tag_id);

CREATE TABLE IF NOT EXISTS cms_navbar_config (
  id VARCHAR(32) PRIMARY KEY DEFAULT 'default',
  logo_src VARCHAR(1000) NOT NULL,
  logo_alt VARCHAR(200) NOT NULL,
  logo_href VARCHAR(500) NOT NULL DEFAULT '/',
  logo_width INTEGER NOT NULL DEFAULT 290,
  logo_height INTEGER NOT NULL DEFAULT 102,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_cms_navbar_config_singleton CHECK (id = 'default'),
  CONSTRAINT chk_cms_navbar_logo_dims CHECK (logo_width > 0 AND logo_height > 0)
);

CREATE TABLE IF NOT EXISTS cms_nav_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label VARCHAR(120) NOT NULL,
  href VARCHAR(500) NOT NULL,
  visible BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cms_nav_items_visible_sort
  ON cms_nav_items (visible, sort_order ASC);

CREATE TABLE IF NOT EXISTS cms_footer_config (
  id VARCHAR(32) PRIMARY KEY DEFAULT 'default',
  description TEXT NOT NULL DEFAULT '',
  contact_email VARCHAR(180) NOT NULL DEFAULT '',
  contact_email_label VARCHAR(120) NOT NULL DEFAULT '',
  contact_phone VARCHAR(60) NOT NULL DEFAULT '',
  contact_phone_label VARCHAR(120) NOT NULL DEFAULT '',
  contact_address TEXT NOT NULL DEFAULT '',
  contact_address_label VARCHAR(120) NOT NULL DEFAULT '',
  copyright_text VARCHAR(240) NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_cms_footer_config_singleton CHECK (id = 'default')
);

CREATE TABLE IF NOT EXISTS cms_footer_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_type VARCHAR(24) NOT NULL,
  label VARCHAR(160) NOT NULL,
  href VARCHAR(500) NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT chk_cms_footer_links_group CHECK (group_type IN ('quick', 'service', 'legal'))
);

CREATE INDEX IF NOT EXISTS idx_cms_footer_links_group_sort
  ON cms_footer_links (group_type, sort_order ASC);

CREATE TABLE IF NOT EXISTS cms_footer_socials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform VARCHAR(32) NOT NULL,
  label VARCHAR(160) NOT NULL,
  href VARCHAR(500) NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT chk_cms_footer_socials_platform CHECK (platform IN ('linkedin', 'instagram', 'x', 'youtube', 'custom'))
);

CREATE INDEX IF NOT EXISTS idx_cms_footer_socials_sort
  ON cms_footer_socials (sort_order ASC);

DROP TRIGGER IF EXISTS trg_cms_categories_updated_at ON cms_categories;
CREATE TRIGGER trg_cms_categories_updated_at
  BEFORE UPDATE ON cms_categories
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_authors_updated_at ON cms_authors;
CREATE TRIGGER trg_cms_authors_updated_at
  BEFORE UPDATE ON cms_authors
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_blog_posts_updated_at ON cms_blog_posts;
CREATE TRIGGER trg_cms_blog_posts_updated_at
  BEFORE UPDATE ON cms_blog_posts
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_nav_items_updated_at ON cms_nav_items;
CREATE TRIGGER trg_cms_nav_items_updated_at
  BEFORE UPDATE ON cms_nav_items
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_navbar_config_updated_at ON cms_navbar_config;
CREATE TRIGGER trg_cms_navbar_config_updated_at
  BEFORE UPDATE ON cms_navbar_config
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();

DROP TRIGGER IF EXISTS trg_cms_footer_config_updated_at ON cms_footer_config;
CREATE TRIGGER trg_cms_footer_config_updated_at
  BEFORE UPDATE ON cms_footer_config
  FOR EACH ROW EXECUTE FUNCTION df_set_updated_at();
