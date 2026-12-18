'use client';

import type { CmsMediaItem, MediaKind } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface MediaPickerModalProps {
  open: boolean;
  media: CmsMediaItem[];
  filterKind?: MediaKind | 'all';
  onSelect: (item: CmsMediaItem) => void;
  onClose: () => void;
}

export function MediaPickerModal({
  open,
  media,
  filterKind = 'image',
  onSelect,
  onClose,
}: MediaPickerModalProps) {
  if (!open) return null;

  const items = filterKind === 'all' ? media : media.filter((m) => m.kind === filterKind);

  return (
    <div
      className={styles.modalBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Choose Media Asset"
    >
      <div className={styles.modalCard}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>Select From Media Library</h3>
          <button type="button" className={styles.subtleBtn} onClick={onClose}>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <p className={styles.hint}>
            No matching media assets yet. Upload files in the Media section first.
          </p>
        ) : (
          <div className={styles.cardGrid}>
            {items.map((item) => (
              <div key={item.id} className={styles.itemCard}>
                <div className={styles.mediaPreviewBox}>
                  {item.kind === 'image' ? (
                    <img src={item.url} alt={item.name} className={styles.mediaImg} />
                  ) : item.kind === 'video' ? (
                    <video src={item.url} className={styles.mediaVideo} muted />
                  ) : (
                    <div className={styles.docBadgeBox}>
                      <strong>DOC</strong>
                      <span>{item.name}</span>
                    </div>
                  )}
                </div>
                <div>
                  <strong style={{ fontSize: '0.82rem', wordBreak: 'break-all' }}>
                    {item.name}
                  </strong>
                  <p className={styles.hint}>{item.url}</p>
                </div>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                >
                  Use Asset
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
