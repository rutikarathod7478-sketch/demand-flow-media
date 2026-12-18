'use client';

import { useState, type FormEvent } from 'react';
import type { CmsAuthor, CmsMediaItem } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';
import { MediaPickerModal } from './MediaPickerModal';

export interface AuthorManagerProps {
  authors: CmsAuthor[];
  media: CmsMediaItem[];
  onCreate: (payload: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onUploadMedia: (files: FileList) => Promise<CmsMediaItem[]>;
}

export function AuthorManager({
  authors,
  media,
  onCreate,
  onUpdate,
  onDelete,
  onUploadMedia,
}: AuthorManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('/images/brand/demandflow-logo.svg');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [shortBio, setShortBio] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setPhoto('/images/brand/demandflow-logo.svg');
    setEmail('');
    setDesignation('');
    setShortBio('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        photo: photo.trim() || '/images/brand/demandflow-logo.svg',
        email: email.trim(),
        designation: designation.trim(),
        shortBio: shortBio.trim(),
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

  const startEdit = (author: CmsAuthor) => {
    setEditingId(author.id);
    setName(author.name);
    setPhoto(author.photo);
    setEmail(author.email);
    setDesignation(author.designation);
    setShortBio(author.shortBio);
  };

  return (
    <div className={styles.stackCol}>
      <form onSubmit={handleSubmit} className={styles.panelCard}>
        <div className={styles.toolbarRow}>
          <h3 className={styles.modalTitle}>
            {editingId ? 'Edit Author' : 'Create Author'}
          </h3>
          {editingId ? (
            <button type="button" onClick={resetForm} className={styles.subtleBtn}>
              Cancel Edit
            </button>
          ) : null}
        </div>

        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className={styles.label}>Author Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ananya Rao"
              className={styles.input}
              data-testid="author-form-name"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Designation / Title *</label>
            <input
              type="text"
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="e.g. VP of Demand Architecture"
              className={styles.input}
              data-testid="author-form-designation"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="author@demandflowmedia.com"
              className={styles.input}
              data-testid="author-form-email"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Photo URL / Upload</label>
            <div className={styles.inlineActions}>
              <img src={photo} alt="Author preview" className={styles.avatarThumb} />
              <input
                type="text"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                className={styles.input}
                style={{ flex: 1 }}
                data-testid="author-form-photo"
              />
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className={styles.secondaryBtn}
              >
                Library
              </button>
              <label className={styles.subtleBtn}>
                Upload
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={async (e) => {
                    if (!e.target.files?.length) return;
                    const uploaded = await onUploadMedia(e.target.files);
                    if (uploaded[0]) setPhoto(uploaded[0].url);
                  }}
                />
              </label>
            </div>
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Short Bio</label>
            <textarea
              value={shortBio}
              onChange={(e) => setShortBio(e.target.value)}
              placeholder="Brief author background and editorial focus..."
              className={styles.textarea}
              data-testid="author-form-bio"
            />
          </div>
        </div>

        <div className={styles.inlineActions}>
          <button
            type="submit"
            disabled={saving}
            className={styles.primaryBtn}
            data-testid="author-form-submit"
          >
            {saving ? 'Saving...' : editingId ? 'Update Author' : '+ Create Author'}
          </button>
        </div>
      </form>

      <div className={styles.panelCard}>
        <h3 className={styles.modalTitle}>All Authors ({authors.length})</h3>
        <div className={styles.cardGrid}>
          {authors.map((author) => (
            <article key={author.id} className={styles.itemCard}>
              <div className={styles.thumbRow}>
                <img
                  src={author.photo}
                  alt={author.name}
                  className={styles.avatarThumb}
                />
                <div>
                  <strong>{author.name}</strong>
                  <p className={styles.hint}>{author.designation}</p>
                  <p className={styles.hint}>{author.email}</p>
                </div>
              </div>
              <p className={styles.hint} style={{ lineHeight: 1.5 }}>
                {author.shortBio || 'No short bio provided.'}
              </p>
              <div className={styles.inlineActions}>
                <button
                  type="button"
                  onClick={() => startEdit(author)}
                  className={styles.subtleBtn}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(author.id)}
                  className={styles.dangerBtn}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        media={media}
        filterKind="image"
        onSelect={(item) => setPhoto(item.url)}
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}
