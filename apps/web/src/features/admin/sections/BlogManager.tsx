'use client';

import { useMemo, useState } from 'react';
import type {
  BlogStatus,
  CmsAuthor,
  CmsBlogPost,
  CmsBlogSection,
  CmsCategory,
  CmsMediaItem,
} from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';
import { MediaPickerModal } from './MediaPickerModal';

export interface BlogManagerProps {
  blogs: CmsBlogPost[];
  categories: CmsCategory[];
  authors: CmsAuthor[];
  media: CmsMediaItem[];
  onCreate: (payload: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUploadMedia: (files: FileList) => Promise<CmsMediaItem[]>;
}

const STATUS_TABS: Array<{ key: 'all' | BlogStatus; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'published', label: 'Published' },
  { key: 'draft', label: 'Draft' },
  { key: 'scheduled', label: 'Scheduled' },
  { key: 'archived', label: 'Archived' },
];

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface BlogFormState {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  categoryId: string;
  authorId: string;
  status: BlogStatus;
  publishedAt: string;
  scheduledFor: string;
  readingTimeMinutes: number;
  featured: boolean;
  coverImage: string;
  coverAlt: string;
  tags: string;
  sections: Array<{ heading: string; body: string }>;
}

function createEmptyForm(categories: CmsCategory[], authors: CmsAuthor[]): BlogFormState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    title: '',
    slug: '',
    excerpt: '',
    categoryId: categories[0]?.id ?? '',
    authorId: authors[0]?.id ?? '',
    status: 'published',
    publishedAt: today,
    scheduledFor: `${today}T09:00`,
    readingTimeMinutes: 6,
    featured: false,
    coverImage: '/images/blog/cover-01-iqa-signals.jpg',
    coverAlt: '',
    tags: 'Demand Generation, IQAs',
    sections: [
      {
        heading: 'Executive Summary',
        body: '',
      },
    ],
  };
}

export function BlogManager({
  blogs,
  categories,
  authors,
  media,
  onCreate,
  onUpdate,
  onDelete,
  onUploadMedia,
}: BlogManagerProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | BlogStatus>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [editorOpen, setEditorOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<BlogFormState>(() =>
    createEmptyForm(categories, authors),
  );

  const counts = useMemo(() => {
    const map = { all: blogs.length, published: 0, draft: 0, scheduled: 0, archived: 0 };
    for (const post of blogs) {
      map[post.status] += 1;
    }
    return map;
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogs.filter((post) => {
      if (statusFilter !== 'all' && post.status !== statusFilter) return false;
      if (!q) return true;
      return [post.title, post.slug, post.categoryName, post.authorName]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [blogs, statusFilter, search]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedBlogs = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const openCreateModal = () => {
    setForm(createEmptyForm(categories, authors));
    setSlugTouched(false);
    setEditorOpen(true);
  };

  const openEditModal = (post: CmsBlogPost) => {
    setForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      categoryId: post.categoryId || categories[0]?.id || '',
      authorId: post.authorId || authors[0]?.id || '',
      status: post.status,
      publishedAt: post.publishedAt.slice(0, 10),
      scheduledFor: post.scheduledFor ?? `${post.publishedAt.slice(0, 10)}T09:00`,
      readingTimeMinutes: post.readingTimeMinutes,
      featured: post.featured,
      coverImage: post.coverImage,
      coverAlt: post.coverAlt,
      tags: post.tags.join(', '),
      sections:
        post.sections.length > 0
          ? post.sections.map((s) => ({
              heading: s.heading,
              body: s.paragraphs.join('\n\n'),
            }))
          : [{ heading: 'Overview', body: post.excerpt }],
    });
    setSlugTouched(true);
    setEditorOpen(true);
  };

  const handleSave = async (overrideStatus?: BlogStatus) => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const targetStatus = overrideStatus ?? form.status;
      const sections: CmsBlogSection[] = form.sections
        .map((s) => ({
          heading: s.heading.trim() || 'Key Insights',
          paragraphs: s.body
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean),
        }))
        .filter((s) => s.paragraphs.length > 0);

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || slugify(form.title),
        excerpt: form.excerpt.trim() || form.title.trim(),
        categoryId: form.categoryId,
        authorId: form.authorId,
        status: targetStatus,
        publishedAt:
          targetStatus === 'scheduled'
            ? form.scheduledFor.slice(0, 10)
            : form.publishedAt,
        scheduledFor: targetStatus === 'scheduled' ? form.scheduledFor : undefined,
        readingTimeMinutes: form.readingTimeMinutes,
        featured: form.featured,
        coverImage: form.coverImage,
        coverAlt: form.coverAlt || form.title,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        sections,
      };

      if (form.id) {
        await onUpdate(form.id, payload);
      } else {
        await onCreate(payload);
      }
      setEditorOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const statusBadgeClass = (status: BlogStatus) => {
    if (status === 'published') return styles.badgePublished;
    if (status === 'draft') return styles.badgeDraft;
    if (status === 'scheduled') return styles.badgeScheduled;
    return styles.badgeArchived;
  };

  return (
    <div className={styles.panelCard}>
      <div className={styles.toolbarRow}>
        <div className={styles.tabsRow} role="tablist" aria-label="Blog Status Filter">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.key}
              onClick={() => {
                setStatusFilter(tab.key);
                setPage(1);
              }}
              className={`${styles.tabBtn} ${
                statusFilter === tab.key ? styles.tabBtnActive : ''
              }`}
              data-testid={`blog-tab-${tab.key}`}
            >
              <span>{tab.label}</span>
              <span>({counts[tab.key]})</span>
            </button>
          ))}
        </div>

        <div className={styles.toolbarControls}>
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search posts..."
            className={`${styles.input} ${styles.searchInput}`}
          />
          <button
            type="button"
            onClick={openCreateModal}
            className={styles.primaryBtn}
            data-testid="admin-create-blog-btn"
          >
            + Create Blog
          </button>
        </div>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Article</th>
              <th>Category</th>
              <th>Author</th>
              <th>Status</th>
              <th>Publish Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBlogs.map((post) => (
              <tr key={post.id} data-testid={`admin-blog-row-${post.slug}`}>
                <td>
                  <div className={styles.thumbRow}>
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      className={styles.coverThumb}
                    />
                    <div>
                      <strong>{post.title}</strong>
                      <p className={styles.hint}>/{post.slug}</p>
                    </div>
                  </div>
                </td>
                <td>{post.categoryName}</td>
                <td>
                  <div>
                    <strong>{post.authorName}</strong>
                    <p className={styles.hint}>{post.authorRole}</p>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${statusBadgeClass(post.status)}`}>
                    {post.status}
                  </span>
                </td>
                <td>{post.publishedLabel}</td>
                <td>
                  <div className={styles.inlineActions}>
                    <button
                      type="button"
                      onClick={() => openEditModal(post)}
                      className={styles.subtleBtn}
                    >
                      Edit
                    </button>
                    {post.status !== 'published' ? (
                      <button
                        type="button"
                        onClick={() => onUpdate(post.id, { status: 'published' })}
                        className={styles.secondaryBtn}
                      >
                        Publish
                      </button>
                    ) : (
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryBtn}
                      >
                        View
                      </a>
                    )}
                    {post.status !== 'archived' ? (
                      <button
                        type="button"
                        onClick={() => onUpdate(post.id, { status: 'archived' })}
                        className={styles.subtleBtn}
                      >
                        Archive
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onDelete(post.id)}
                      className={styles.dangerBtn}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.hint}>
                  No blog posts match the current filter.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationBar}>
        <span className={styles.hint}>
          Showing {paginatedBlogs.length} of {filtered.length} article(s)
        </span>
        <div className={styles.inlineActions}>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={styles.subtleBtn}
          >
            Previous
          </button>
          <span className={styles.overviewPill}>
            Page {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={styles.subtleBtn}
          >
            Next
          </button>
        </div>
      </div>

      {editorOpen ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={form.id ? 'Edit Blog Post' : 'Create Blog Post'}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {form.id ? 'Edit Blog Post' : 'Create & Publish Blog Post'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className={styles.subtleBtn}
              >
                Close
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Blog Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title: nextTitle,
                      slug: slugTouched ? prev.slug : slugify(nextTitle),
                    }));
                  }}
                  placeholder="e.g. How Intent-Qualified Accounts Accelerate Enterprise Pipeline"
                  className={styles.input}
                  data-testid="blog-form-title"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>URL Slug</label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }));
                  }}
                  placeholder="auto-generated-from-title"
                  className={styles.input}
                  data-testid="blog-form-slug"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value as BlogStatus,
                    }))
                  }
                  className={styles.select}
                  data-testid="blog-form-status"
                >
                  <option value="published">Published (Live on /blog)</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Category</label>
                <select
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, categoryId: e.target.value }))
                  }
                  className={styles.select}
                  data-testid="blog-form-category"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Author</label>
                <select
                  value={form.authorId}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, authorId: e.target.value }))
                  }
                  className={styles.select}
                  data-testid="blog-form-author"
                >
                  {authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name} ({author.designation})
                    </option>
                  ))}
                </select>
              </div>

              {form.status === 'scheduled' ? (
                <div className={styles.field}>
                  <label className={styles.label}>Schedule Date &amp; Time</label>
                  <input
                    type="datetime-local"
                    value={form.scheduledFor}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, scheduledFor: e.target.value }))
                    }
                    className={styles.input}
                  />
                </div>
              ) : (
                <div className={styles.field}>
                  <label className={styles.label}>Publish Date</label>
                  <input
                    type="date"
                    value={form.publishedAt}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, publishedAt: e.target.value }))
                    }
                    className={styles.input}
                  />
                </div>
              )}

              <div className={styles.field}>
                <label className={styles.label}>Reading Time (minutes)</label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={form.readingTimeMinutes}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      readingTimeMinutes: Number(e.target.value) || 1,
                    }))
                  }
                  className={styles.input}
                />
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Cover Image</label>
                <div className={styles.inlineActions}>
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, coverImage: e.target.value }))
                    }
                    className={styles.input}
                    style={{ flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className={styles.secondaryBtn}
                  >
                    Choose from Media
                  </button>
                  <label className={styles.subtleBtn}>
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={async (e) => {
                        if (!e.target.files?.length) return;
                        const uploaded = await onUploadMedia(e.target.files);
                        if (uploaded[0]) {
                          setForm((prev) => ({ ...prev, coverImage: uploaded[0]!.url }));
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Excerpt / Summary *</label>
                <textarea
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Short editorial summary shown on blog cards and metadata..."
                  className={styles.textarea}
                  data-testid="blog-form-excerpt"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Tags (comma separated)</label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value }))}
                  className={styles.input}
                />
              </div>

              <div className={styles.field} style={{ justifyContent: 'flex-end' }}>
                <label className={styles.checkboxRow}>
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                  />
                  Feature on Blog Hero Deck
                </label>
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <div className={styles.toolbarRow}>
                  <label className={styles.label}>Article Sections</label>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        sections: [
                          ...prev.sections,
                          { heading: 'New Section', body: '' },
                        ],
                      }))
                    }
                  >
                    + Add Section
                  </button>
                </div>

                {form.sections.map((section, idx) => (
                  <div key={idx} className={styles.sectionBox}>
                    <div className={styles.toolbarRow}>
                      <input
                        type="text"
                        value={section.heading}
                        onChange={(e) => {
                          const val = e.target.value;
                          setForm((prev) => ({
                            ...prev,
                            sections: prev.sections.map((item, i) =>
                              i === idx ? { ...item, heading: val } : item,
                            ),
                          }));
                        }}
                        placeholder="Section heading"
                        className={styles.input}
                        style={{ flex: 1 }}
                      />
                      {form.sections.length > 1 ? (
                        <button
                          type="button"
                          className={styles.dangerBtn}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              sections: prev.sections.filter((_, i) => i !== idx),
                            }))
                          }
                        >
                          Remove
                        </button>
                      ) : null}
                    </div>
                    <textarea
                      value={section.body}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          sections: prev.sections.map((item, i) =>
                            i === idx ? { ...item, body: val } : item,
                          ),
                        }));
                      }}
                      placeholder="Write paragraphs separated by a blank line..."
                      className={styles.textarea}
                      data-testid={`blog-section-body-${idx}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.toolbarRow}>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave('draft')}
                className={styles.subtleBtn}
              >
                Save as Draft
              </button>
              <div className={styles.inlineActions}>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave()}
                  className={styles.secondaryBtn}
                  data-testid="blog-form-save"
                >
                  {saving ? 'Saving...' : 'Save Status Selection'}
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave('published')}
                  className={styles.primaryBtn}
                  data-testid="blog-form-publish"
                >
                  {saving ? 'Publishing...' : 'Publish on Blog'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <MediaPickerModal
        open={pickerOpen}
        media={media}
        filterKind="image"
        onSelect={(item) =>
          setForm((prev) => ({
            ...prev,
            coverImage: item.url,
            coverAlt: prev.coverAlt || item.name,
          }))
        }
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}
