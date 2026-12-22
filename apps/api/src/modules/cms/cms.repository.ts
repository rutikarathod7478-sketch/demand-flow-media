import { query, withTransaction } from '../../database/pool.js';

export interface ListQueryOptions {
  limit?: number;
  offset?: number;
  search?: string;
  status?: string;
}

export async function listCategories(options: ListQueryOptions = {}) {
  const limit = Math.min(Math.max(options.limit ?? 50, 1), 200);
  const offset = Math.max(options.offset ?? 0, 0);
  const params: unknown[] = [];
  let where = '';

  if (options.search?.trim()) {
    params.push(`%${options.search.trim()}%`);
    where = `WHERE name ILIKE $${params.length} OR slug ILIKE $${params.length}`;
  }

  params.push(limit, offset);
  const result = await query(
    `SELECT id, slug, name, description, created_at, updated_at
     FROM cms_categories
     ${where}
     ORDER BY name ASC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );
  return result.rows;
}

export async function createCategory(input: {
  slug: string;
  name: string;
  description?: string;
}) {
  const result = await query(
    `INSERT INTO cms_categories (slug, name, description)
     VALUES ($1, $2, $3)
     RETURNING id, slug, name, description, created_at, updated_at`,
    [input.slug, input.name, input.description ?? ''],
  );
  return result.rows[0];
}

export async function listAuthors() {
  const result = await query(
    `SELECT id, user_id, name, email, photo_url, short_bio, designation, created_at, updated_at
     FROM cms_authors
     ORDER BY name ASC`,
  );
  return result.rows;
}

export async function createAuthor(input: {
  name: string;
  email?: string;
  photoUrl?: string;
  shortBio?: string;
  designation?: string;
}) {
  const result = await query(
    `INSERT INTO cms_authors (name, email, photo_url, short_bio, designation)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, user_id, name, email, photo_url, short_bio, designation, created_at, updated_at`,
    [
      input.name,
      input.email ?? null,
      input.photoUrl ?? null,
      input.shortBio ?? '',
      input.designation ?? '',
    ],
  );
  return result.rows[0];
}

export async function listBlogPosts(options: ListQueryOptions = {}) {
  const limit = Math.min(Math.max(options.limit ?? 25, 1), 100);
  const offset = Math.max(options.offset ?? 0, 0);
  const params: unknown[] = [];
  const clauses: string[] = [];

  if (options.status) {
    params.push(options.status);
    clauses.push(`p.status = $${params.length}`);
  }
  if (options.search?.trim()) {
    params.push(`%${options.search.trim()}%`);
    clauses.push(`(p.title ILIKE $${params.length} OR p.excerpt ILIKE $${params.length})`);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  params.push(limit, offset);

  const result = await query(
    `SELECT
       p.id, p.slug, p.title, p.excerpt, p.status,
       p.cover_image, p.cover_alt, p.published_at, p.scheduled_for,
       p.reading_time_minutes, p.featured, p.seo_title, p.seo_description,
       p.canonical_url, p.created_at, p.updated_at,
       c.name AS category_name, c.slug AS category_slug,
       a.name AS author_name, a.designation AS author_role
     FROM cms_blog_posts p
     LEFT JOIN cms_categories c ON c.id = p.category_id
     LEFT JOIN cms_authors a ON a.id = p.author_id
     ${where}
     ORDER BY COALESCE(p.published_at, p.created_at) DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params,
  );
  return result.rows;
}

export async function createBlogPostWithSections(input: {
  slug: string;
  title: string;
  excerpt?: string;
  categoryId?: string | null;
  authorId?: string | null;
  coverImage?: string;
  coverAlt?: string;
  status?: 'published' | 'draft' | 'scheduled' | 'archived';
  readingTimeMinutes?: number;
  sections?: Array<{ heading: string; paragraphs: string[] }>;
}) {
  return withTransaction(async (client) => {
    const postRes = await client.query(
      `INSERT INTO cms_blog_posts (
         slug, title, excerpt, category_id, author_id,
         cover_image, cover_alt, status, reading_time_minutes, published_at
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, CASE WHEN $8 = 'published' THEN NOW() ELSE NULL END)
       RETURNING id, slug, title, excerpt, status, published_at, created_at, updated_at`,
      [
        input.slug,
        input.title,
        input.excerpt ?? '',
        input.categoryId ?? null,
        input.authorId ?? null,
        input.coverImage ?? '',
        input.coverAlt ?? '',
        input.status ?? 'draft',
        input.readingTimeMinutes ?? 5,
      ],
    );
    const post = postRes.rows[0] as { id: string };

    if (input.sections && input.sections.length > 0) {
      for (let i = 0; i < input.sections.length; i += 1) {
        const sec = input.sections[i]!;
        await client.query(
          `INSERT INTO cms_blog_sections (post_id, heading, paragraphs, sort_order)
           VALUES ($1, $2, $3::jsonb, $4)`,
          [post.id, sec.heading, JSON.stringify(sec.paragraphs), i],
        );
      }
    }

    return post;
  });
}

export async function listMediaItems(kind?: string) {
  if (kind && ['image', 'video', 'doc'].includes(kind)) {
    const res = await query(
      `SELECT id, name, url, kind, mime_type, size_bytes, alt_text, uploaded_at
       FROM cms_media_items
       WHERE kind = $1
       ORDER BY uploaded_at DESC`,
      [kind],
    );
    return res.rows;
  }
  const res = await query(
    `SELECT id, name, url, kind, mime_type, size_bytes, alt_text, uploaded_at
     FROM cms_media_items
     ORDER BY uploaded_at DESC`,
  );
  return res.rows;
}

export async function listCareerPositions(status?: string) {
  if (status && ['open', 'paused', 'closed'].includes(status)) {
    const res = await query(
      `SELECT id, title, department, employment_type, location, experience,
              short_description, responsibilities, qualifications, status,
              is_sample_vacancy, created_at, updated_at
       FROM career_positions
       WHERE status = $1
       ORDER BY created_at DESC`,
      [status],
    );
    return res.rows;
  }
  const res = await query(
    `SELECT id, title, department, employment_type, location, experience,
            short_description, responsibilities, qualifications, status,
            is_sample_vacancy, created_at, updated_at
     FROM career_positions
     ORDER BY created_at DESC`,
  );
  return res.rows;
}

export async function getPublicNavigationAndFooter() {
  const [navCfg, navItems, footerCfg, footerLinks, footerSocials] = await Promise.all([
    query('SELECT logo_src, logo_alt, logo_href, logo_width, logo_height FROM cms_navbar_config WHERE id = $1', ['default']),
    query('SELECT id, label, href, visible, sort_order FROM cms_nav_items WHERE visible = TRUE ORDER BY sort_order ASC'),
    query('SELECT description, contact_email, contact_email_label, contact_phone, contact_phone_label, contact_address, contact_address_label, copyright_text FROM cms_footer_config WHERE id = $1', ['default']),
    query('SELECT id, group_type, label, href, sort_order FROM cms_footer_links ORDER BY sort_order ASC'),
    query('SELECT id, platform, label, href, sort_order FROM cms_footer_socials ORDER BY sort_order ASC'),
  ]);

  return {
    navbar: {
      logo: navCfg.rows[0] ?? null,
      items: navItems.rows,
    },
    footer: {
      config: footerCfg.rows[0] ?? null,
      links: footerLinks.rows,
      socials: footerSocials.rows,
    },
  };
}
