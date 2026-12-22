-- Seed: 0002_cms_and_rbac_seed
-- Purpose: Idempotent initial RBAC roles, permissions, default Navbar/Footer CMS config,
--          AI Presenter profile, and baseline app settings.
-- Security: Contains NO plaintext passwords or secrets.

-- 1. Roles
INSERT INTO roles (name, description) VALUES
  ('admin', 'Full administrative access across DemandFlow Media CMS, leads, careers, and settings.'),
  ('editor', 'Create and edit blog posts, categories, authors, and media assets.'),
  ('viewer', 'Read-only access to dashboards, leads, and reports.')
ON CONFLICT (name) DO NOTHING;

-- 2. Permissions
INSERT INTO permissions (key, description) VALUES
  ('blog:manage', 'Create, update, schedule, archive, and delete blog posts'),
  ('categories:manage', 'Create, update, and delete blog categories'),
  ('authors:manage', 'Create, update, and delete blog authors'),
  ('media:manage', 'Upload and manage media metadata references'),
  ('navigation:manage', 'Update Navbar and Footer CMS configuration'),
  ('leads:read', 'View and update inbound contact enquiries'),
  ('careers:manage', 'Manage open career positions and review applications'),
  ('presenter:manage', 'Manage AI Digital Presenter profiles and scripts'),
  ('settings:manage', 'Update application settings'),
  ('audit:read', 'View security audit logs and activity logs')
ON CONFLICT (key) DO NOTHING;

-- 3. Role -> Permission mappings
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'admin'
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
JOIN permissions p ON p.key IN ('blog:manage', 'categories:manage', 'authors:manage', 'media:manage')
WHERE r.name = 'editor'
ON CONFLICT (role_id, permission_id) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
JOIN permissions p ON p.key IN ('leads:read', 'audit:read')
WHERE r.name = 'viewer'
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- 4. Default Navbar & Footer CMS Singletons
INSERT INTO cms_navbar_config (id, logo_src, logo_alt, logo_href, logo_width, logo_height)
VALUES ('default', '/images/brand/demandflow-logo.svg', 'DemandFlow Media logo', '/', 290, 102)
ON CONFLICT (id) DO NOTHING;

INSERT INTO cms_footer_config (
  id,
  description,
  contact_email,
  contact_email_label,
  contact_phone,
  contact_phone_label,
  contact_address,
  contact_address_label,
  copyright_text
)
VALUES (
  'default',
  'DemandFlow Media is a B2B demand generation and lead generation partner connecting technology and enterprise organizations with qualified buyers.',
  'info@demandflowmedia.com',
  '',
  '+1 (000) 000-0000',
  'Phone Placeholder',
  'Global B2B Operations Hub',
  'Address Placeholder',
  'DemandFlow Media. All rights reserved.'
)
ON CONFLICT (id) DO NOTHING;

-- 5. Default Footer Socials (idempotent when empty)
INSERT INTO cms_footer_socials (platform, label, href, sort_order)
SELECT v.platform, v.label, v.href, v.sort_order
FROM (VALUES
  ('linkedin', 'DemandFlow Media on LinkedIn', 'https://www.linkedin.com/company/demandflow-media/', 1),
  ('instagram', 'DemandFlow Media on Instagram', 'https://www.instagram.com/demandflowmedia/', 2)
) AS v(platform, label, href, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM cms_footer_socials);

-- 6. Default AI Digital Presenter Profile (idempotent when empty)
INSERT INTO presenter_profiles (name, voice_id, avatar_url, config, is_active)
SELECT
  'DemandFlow Signal Guide',
  'default-en-us',
  '/images/brand/demandflow-logo.svg',
  '{"modes":["manual","ai"],"language":"en-US"}'::jsonb,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM presenter_profiles);

-- 7. Baseline App Settings
INSERT INTO app_settings (key, value, setting_group, description) VALUES
  ('site.canonical_url', '"https://demandflowmedia.com"'::jsonb, 'seo', 'Primary canonical domain for SEO metadata and sitemaps'),
  ('blog.default_robots', '"index, follow"'::jsonb, 'seo', 'Default robots directive for published blog articles'),
  ('security.session_ttl_hours', '12'::jsonb, 'security', 'Admin session lifetime in hours')
ON CONFLICT (key) DO NOTHING;
