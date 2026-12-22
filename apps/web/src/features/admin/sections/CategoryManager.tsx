'use client';

import { useState, type FormEvent } from 'react';
import type { CmsBlogPost, CmsCategory } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface CategoryManagerProps {
  categories: CmsCategory[];
  blogs: CmsBlogPost[];
  onCreate: (payload: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function slugify(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function CategoryManager({
  categories,
  blogs,
  onCreate,
  onUpdate,
  onDelete,
}: CategoryManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setDescription('');
    setSlugTouched(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || slugify(name),
        description: description.trim(),
      };
      if (editingId) {
        await onUpdate(editingId, payload);
      } else {
        await onCreate(payload);
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (cat: CmsCategory) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description);
    setSlugTouched(true);
  };

  return (
    <div className={styles.stackCol}>
      <form onSubmit={handleSubmit} className={styles.panelCard}>
        <div className={styles.toolbarRow}>
          <h3 className={styles.modalTitle}>
            {editingId ? 'Edit Category' : 'Create Category'}
          </h3>
          {editingId ? (
            <button type="button" onClick={resetForm} className={styles.subtleBtn}>
              Cancel Edit
            </button>
          ) : null}
        </div>

        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className={styles.label}>Category Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                const nextName = e.target.value;
                setName(nextName);
                if (!slugTouched) setSlug(slugify(nextName));
              }}
              placeholder="e.g. Revenue Operations"
              className={styles.input}
              data-testid="category-form-name"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. revenue-operations"
              className={styles.input}
              data-testid="category-form-slug"
            />
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the topics covered in this blog category..."
              className={styles.textarea}
              data-testid="category-form-description"
            />
          </div>
        </div>

        <div className={styles.inlineActions}>
          <button
            type="submit"
            disabled={saving}
            className={styles.primaryBtn}
            data-testid="category-form-submit"
          >
            {saving ? 'Saving...' : editingId ? 'Update Category' : '+ Create Category'}
          </button>
        </div>
      </form>

      <div className={styles.panelCard}>
        <h3 className={styles.modalTitle}>All Categories ({categories.length})</h3>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Description</th>
                <th>Posts</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => {
                const count = blogs.filter(
                  (b) => b.categoryId === cat.id || b.categoryName === cat.name,
                ).length;
                return (
                  <tr key={cat.id}>
                    <td>
                      <strong>{cat.name}</strong>
                    </td>
                    <td>/{cat.slug}</td>
                    <td>{cat.description || '—'}</td>
                    <td>{count}</td>
                    <td>
                      <div className={styles.inlineActions}>
                        <button
                          type="button"
                          onClick={() => startEdit(cat)}
                          className={styles.subtleBtn}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(cat.id)}
                          className={styles.dangerBtn}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
