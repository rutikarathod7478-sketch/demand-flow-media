'use client';

import { useEffect, useState } from 'react';
import type { CmsFooterConfig, CmsFooterLink } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface FooterManagerProps {
  footer: CmsFooterConfig;
  onSave: (nextFooter: CmsFooterConfig) => Promise<void>;
  onReset: () => Promise<void>;
}

function LinkListEditor({
  title,
  links,
  onChange,
}: {
  title: string;
  links: CmsFooterLink[];
  onChange: (next: CmsFooterLink[]) => void;
}) {
  return (
    <div className={styles.sectionBox}>
      <div className={styles.toolbarRow}>
        <strong className={styles.label}>{title}</strong>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={() =>
            onChange([...links, { id: `fl-${Date.now()}`, label: 'New Link', href: '/' }])
          }
        >
          + Add Link
        </button>
      </div>
      {links.map((item, idx) => (
        <div key={item.id} className={styles.formGrid}>
          <input
            type="text"
            value={item.label}
            onChange={(e) => {
              const val = e.target.value;
              onChange(
                links.map((link, i) => (i === idx ? { ...link, label: val } : link)),
              );
            }}
            placeholder="Label"
            className={styles.input}
          />
          <div className={styles.inlineActions}>
            <input
              type="text"
              value={item.href}
              onChange={(e) => {
                const val = e.target.value;
                onChange(
                  links.map((link, i) => (i === idx ? { ...link, href: val } : link)),
                );
              }}
              placeholder="/path"
              className={styles.input}
              style={{ flex: 1 }}
            />
            <button
              type="button"
              className={styles.dangerBtn}
              onClick={() => onChange(links.filter((_, i) => i !== idx))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FooterManager({ footer, onSave, onReset }: FooterManagerProps) {
  const [draft, setDraft] = useState<CmsFooterConfig>(footer);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(footer);
  }, [footer]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.stackCol}>
      <div className={styles.panelCard}>
        <div className={styles.toolbarRow}>
          <h3 className={styles.modalTitle}>Footer Content &amp; Brand CMS</h3>
          <div className={styles.inlineActions}>
            <button type="button" onClick={onReset} className={styles.subtleBtn}>
              Reset to Default
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className={styles.primaryBtn}
              data-testid="footer-save-btn"
            >
              {saving ? 'Saving...' : 'Save Footer CMS'}
            </button>
          </div>
        </div>

        <div className={styles.formGrid}>
          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Brand Description</label>
            <textarea
              value={draft.description}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, description: e.target.value }))
              }
              className={styles.textarea}
              data-testid="footer-description-input"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Contact Email</label>
            <input
              type="text"
              value={draft.contactEmail}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, contactEmail: e.target.value }))
              }
              className={styles.input}
              data-testid="footer-email-input"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email Badge Label</label>
            <input
              type="text"
              value={draft.contactEmailLabel}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, contactEmailLabel: e.target.value }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Contact Phone</label>
            <input
              type="text"
              value={draft.contactPhone}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, contactPhone: e.target.value }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Phone Badge Label</label>
            <input
              type="text"
              value={draft.contactPhoneLabel}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, contactPhoneLabel: e.target.value }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Office Address / Hub</label>
            <input
              type="text"
              value={draft.contactAddress}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, contactAddress: e.target.value }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Address Badge Label</label>
            <input
              type="text"
              value={draft.contactAddressLabel}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  contactAddressLabel: e.target.value,
                }))
              }
              className={styles.input}
            />
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Copyright Text</label>
            <input
              type="text"
              value={draft.copyrightText}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, copyrightText: e.target.value }))
              }
              className={styles.input}
            />
          </div>
        </div>
      </div>

      <div className={styles.panelCard}>
        <div className={styles.toolbarRow}>
          <h3 className={styles.modalTitle}>Social Links</h3>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() =>
              setDraft((prev) => ({
                ...prev,
                socials: [
                  ...prev.socials,
                  {
                    id: `soc-${Date.now()}`,
                    platform: 'custom',
                    label: 'Website',
                    href: 'https://demandflowmedia.com',
                  },
                ],
              }))
            }
          >
            + Add Social Link
          </button>
        </div>
        {draft.socials.map((soc, idx) => (
          <div key={soc.id} className={styles.formGrid}>
            <select
              value={soc.platform}
              onChange={(e) => {
                const val = e.target.value as typeof soc.platform;
                setDraft((prev) => ({
                  ...prev,
                  socials: prev.socials.map((s, i) =>
                    i === idx ? { ...s, platform: val } : s,
                  ),
                }));
              }}
              className={styles.select}
            >
              <option value="linkedin">LinkedIn</option>
              <option value="x">X (Twitter)</option>
              <option value="youtube">YouTube</option>
              <option value="custom">Custom Icon</option>
            </select>
            <div className={styles.inlineActions}>
              <input
                type="text"
                value={soc.label}
                onChange={(e) => {
                  const val = e.target.value;
                  setDraft((prev) => ({
                    ...prev,
                    socials: prev.socials.map((s, i) =>
                      i === idx ? { ...s, label: val } : s,
                    ),
                  }));
                }}
                placeholder="Aria Label"
                className={styles.input}
              />
              <input
                type="text"
                value={soc.href}
                onChange={(e) => {
                  const val = e.target.value;
                  setDraft((prev) => ({
                    ...prev,
                    socials: prev.socials.map((s, i) =>
                      i === idx ? { ...s, href: val } : s,
                    ),
                  }));
                }}
                placeholder="https://..."
                className={styles.input}
              />
              <button
                type="button"
                className={styles.dangerBtn}
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    socials: prev.socials.filter((_, i) => i !== idx),
                  }))
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.panelCard}>
        <h3 className={styles.modalTitle}>Footer Navigation Columns</h3>
        <LinkListEditor
          title="Quick Links"
          links={draft.quickLinks}
          onChange={(next) => setDraft((prev) => ({ ...prev, quickLinks: next }))}
        />
        <LinkListEditor
          title="Services Links"
          links={draft.serviceLinks}
          onChange={(next) => setDraft((prev) => ({ ...prev, serviceLinks: next }))}
        />
        <LinkListEditor
          title="Legal Links"
          links={draft.legalLinks}
          onChange={(next) => setDraft((prev) => ({ ...prev, legalLinks: next }))}
        />
      </div>
    </div>
  );
}
