'use client';

import { useMemo, useState } from 'react';
import type { CmsMediaItem, MediaKind } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface MediaManagerProps {
  media: CmsMediaItem[];
  onUpload: (files: FileList) => Promise<CmsMediaItem[]>;
  onDelete: (id: string) => Promise<void>;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaManager({ media, onUpload, onDelete }: MediaManagerProps) {
  const [filter, setFilter] = useState<'all' | MediaKind>('all');
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = { all: media.length, image: 0, video: 0, doc: 0 };
    for (const item of media) map[item.kind] += 1;
    return map;
  }, [media]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return media.filter((item) => {
      if (filter !== 'all' && item.kind !== filter) return false;
      if (!q) return true;
      return `${item.name} ${item.url} ${item.mimeType}`.toLowerCase().includes(q);
    });
  }, [media, filter, search]);

  const handleFileChange = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      await onUpload(files);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.panelCard}>
      <div className={styles.toolbarRow}>
        <div className={styles.tabsRow} role="tablist" aria-label="Media Format Filter">
          {(
            [
              ['all', 'All'],
              ['image', 'Images'],
              ['video', 'Videos'],
              ['doc', 'Docs'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`${styles.tabBtn} ${filter === key ? styles.tabBtnActive : ''}`}
            >
              {label} ({counts[key]})
            </button>
          ))}
        </div>

        <div className={styles.toolbarControls}>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search images, videos, docs..."
            className={`${styles.input} ${styles.searchInput}`}
          />
          <label className={styles.primaryBtn} data-testid="media-upload-btn">
            {uploading ? 'Uploading...' : '+ Upload Media (Images / Videos / Docs)'}
            <input
              type="file"
              multiple
              accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.md,.rtf"
              hidden
              disabled={uploading}
              onChange={(e) => {
                void handleFileChange(e.target.files);
                e.target.value = '';
              }}
              data-testid="media-upload-input"
            />
          </label>
        </div>
      </div>

      <p className={styles.hint}>
        Supports images (JPG, PNG, WebP, SVG, GIF, AVIF), videos (MP4, WebM, MOV), and
        documents (PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, CSV, MD).
      </p>

      <div className={styles.cardGrid}>
        {filtered.map((item) => (
          <article key={item.id} className={styles.itemCard}>
            <div className={styles.mediaPreviewBox}>
              {item.kind === 'image' ? (
                <img
                  src={item.url}
                  alt={item.name}
                  className={
                    item.mimeType === 'image/svg+xml' || item.url.endsWith('.svg')
                      ? styles.mediaImgContain
                      : styles.mediaImg
                  }
                />
              ) : item.kind === 'video' ? (
                <video src={item.url} controls className={styles.mediaVideo} />
              ) : (
                <div className={styles.docBadgeBox}>
                  <strong>DOCUMENT</strong>
                  <span style={{ fontSize: '0.78rem', wordBreak: 'break-all' }}>
                    {item.name}
                  </span>
                </div>
              )}
            </div>

            <div>
              <strong style={{ fontSize: '0.86rem', wordBreak: 'break-all' }}>
                {item.name}
              </strong>
              <p className={styles.hint}>
                {item.kind.toUpperCase()} · {formatBytes(item.sizeBytes)}
              </p>
              <p className={styles.hint} style={{ wordBreak: 'break-all' }}>
                {item.url}
              </p>
            </div>

            <div className={styles.inlineActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    void navigator.clipboard.writeText(item.url);
                    setCopiedId(item.id);
                    setTimeout(() => setCopiedId(null), 1600);
                  }
                }}
              >
                {copiedId === item.id ? 'Copied!' : 'Copy URL'}
              </button>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.subtleBtn}
              >
                Open
              </a>
              <button
                type="button"
                className={styles.dangerBtn}
                onClick={() => onDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </article>
        ))}
        {filtered.length === 0 ? (
          <p className={styles.hint}>No media assets match this filter.</p>
        ) : null}
      </div>
    </div>
  );
}
