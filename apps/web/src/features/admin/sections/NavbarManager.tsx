'use client';

import { useEffect, useState } from 'react';
import type { CmsMediaItem, CmsNavbarConfig } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';
import { MediaPickerModal } from './MediaPickerModal';

export interface NavbarManagerProps {
  navbar: CmsNavbarConfig;
  media: CmsMediaItem[];
  onSave: (nextNavbar: CmsNavbarConfig) => Promise<void>;
  onReset: () => Promise<void>;
  onUploadMedia: (files: FileList) => Promise<CmsMediaItem[]>;
}

export function NavbarManager({
  navbar,
  media,
  onSave,
  onReset,
  onUploadMedia,
}: NavbarManagerProps) {
  const [draft, setDraft] = useState<CmsNavbarConfig>(navbar);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(navbar);
  }, [navbar]);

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
          <h3 className={styles.modalTitle}>Navbar Brand Logo CMS</h3>
          <div className={styles.inlineActions}>
            <button type="button" onClick={onReset} className={styles.subtleBtn}>
              Reset to Default
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className={styles.primaryBtn}
              data-testid="navbar-save-btn"
            >
              {saving ? 'Saving...' : 'Save Navbar CMS'}
            </button>
          </div>
        </div>

        <div className={styles.formGrid}>
          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Live Logo Preview</label>
            <div className={styles.logoPreviewWrap}>
              <img
                src={draft.logo.src}
                alt={draft.logo.alt}
                style={{ maxHeight: '3.25rem', width: 'auto' }}
              />
            </div>
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label className={styles.label}>Logo Image URL / Upload</label>
            <div className={styles.inlineActions}>
              <input
                type="text"
                value={draft.logo.src}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    logo: { ...prev.logo, src: e.target.value },
                  }))
                }
                className={styles.input}
                style={{ flex: 1 }}
                data-testid="navbar-logo-src"
              />
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className={styles.secondaryBtn}
              >
                Choose from Media
              </button>
              <label className={styles.subtleBtn}>
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={async (e) => {
                    if (!e.target.files?.length) return;
                    const uploaded = await onUploadMedia(e.target.files);
                    if (uploaded[0]) {
                      setDraft((prev) => ({
                        ...prev,
                        logo: { ...prev.logo, src: uploaded[0]!.url },
                      }));
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Logo Alt Text</label>
            <input
              type="text"
              value={draft.logo.alt}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  logo: { ...prev.logo, alt: e.target.value },
                }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Logo Link Href</label>
            <input
              type="text"
              value={draft.logo.href}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  logo: { ...prev.logo, href: e.target.value },
                }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Logo Width (px)</label>
            <input
              type="number"
              min={40}
              max={600}
              value={draft.logo.width}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  logo: { ...prev.logo, width: Number(e.target.value) || 290 },
                }))
              }
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Logo Height (px)</label>
            <input
              type="number"
              min={20}
              max={300}
              value={draft.logo.height}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  logo: { ...prev.logo, height: Number(e.target.value) || 102 },
                }))
              }
              className={styles.input}
            />
          </div>
        </div>
      </div>

      <div className={styles.panelCard}>
        <div className={styles.toolbarRow}>
          <h3 className={styles.modalTitle}>Top Navigation Items</h3>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() =>
              setDraft((prev) => ({
                ...prev,
                items: [
                  ...prev.items,
                  {
                    id: `nav-${Date.now()}`,
                    label: 'New Link',
                    href: '/services',
                    visible: true,
                  },
                ],
              }))
            }
            data-testid="navbar-add-item-btn"
          >
            + Add Nav Item
          </button>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Label</th>
                <th>Destination URL</th>
                <th>Visible</th>
                <th>Order / Actions</th>
              </tr>
            </thead>
            <tbody>
              {draft.items.map((item, idx) => (
                <tr key={item.id}>
                  <td>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((n, i) =>
                            i === idx ? { ...n, label: val } : n,
                          ),
                        }));
                      }}
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={item.href}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          items: prev.items.map((n, i) =>
                            i === idx ? { ...n, href: val } : n,
                          ),
                        }));
                      }}
                      className={styles.input}
                    />
                  </td>
                  <td>
                    <label className={styles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={item.visible}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setDraft((prev) => ({
                            ...prev,
                            items: prev.items.map((n, i) =>
                              i === idx ? { ...n, visible: checked } : n,
                            ),
                          }));
                        }}
                      />
                      Show
                    </label>
                  </td>
                  <td>
                    <div className={styles.inlineActions}>
                      <button
                        type="button"
                        disabled={idx === 0}
                        className={styles.subtleBtn}
                        onClick={() => {
                          if (idx === 0) return;
                          setDraft((prev) => {
                            const next = [...prev.items];
                            const temp = next[idx - 1]!;
                            next[idx - 1] = next[idx]!;
                            next[idx] = temp;
                            return { ...prev, items: next };
                          });
                        }}
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={idx === draft.items.length - 1}
                        className={styles.subtleBtn}
                        onClick={() => {
                          if (idx === draft.items.length - 1) return;
                          setDraft((prev) => {
                            const next = [...prev.items];
                            const temp = next[idx + 1]!;
                            next[idx + 1] = next[idx]!;
                            next[idx] = temp;
                            return { ...prev, items: next };
                          });
                        }}
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        className={styles.dangerBtn}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            items: prev.items.filter((_, i) => i !== idx),
                          }))
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.panelCard}>
        <h3 className={styles.modalTitle}>Services Dropdown Menu Groups</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {draft.servicesDropdownGroups.map((group, gIdx) => (
            <div key={group.id} className={styles.sectionBox}>
              <div className={styles.toolbarRow}>
                <input
                  type="text"
                  value={group.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDraft((prev) => ({
                      ...prev,
                      servicesDropdownGroups: prev.servicesDropdownGroups.map((g, i) =>
                        i === gIdx ? { ...g, title: val } : g,
                      ),
                    }));
                  }}
                  className={styles.input}
                  style={{ maxWidth: '18rem', fontWeight: 700 }}
                />
                <button
                  type="button"
                  className={styles.secondaryBtn}
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      servicesDropdownGroups: prev.servicesDropdownGroups.map((g, i) =>
                        i === gIdx
                          ? {
                              ...g,
                              items: [
                                ...g.items,
                                {
                                  label: 'New Service Item',
                                  subtitle: 'Short description',
                                  href: '/services',
                                },
                              ],
                            }
                          : g,
                      ),
                    }))
                  }
                >
                  + Add Sub-Item
                </button>
              </div>

              {group.items.map((sub, sIdx) => (
                <div key={sIdx} className={styles.formGrid}>
                  <input
                    type="text"
                    value={sub.label}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDraft((prev) => ({
                        ...prev,
                        servicesDropdownGroups: prev.servicesDropdownGroups.map((g, i) =>
                          i === gIdx
                            ? {
                                ...g,
                                items: g.items.map((it, j) =>
                                  j === sIdx ? { ...it, label: val } : it,
                                ),
                              }
                            : g,
                        ),
                      }));
                    }}
                    placeholder="Label"
                    className={styles.input}
                  />
                  <div className={styles.inlineActions}>
                    <input
                      type="text"
                      value={sub.subtitle}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          servicesDropdownGroups: prev.servicesDropdownGroups.map(
                            (g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    items: g.items.map((it, j) =>
                                      j === sIdx ? { ...it, subtitle: val } : it,
                                    ),
                                  }
                                : g,
                          ),
                        }));
                      }}
                      placeholder="Subtitle"
                      className={styles.input}
                      style={{ flex: 1 }}
                    />
                    <input
                      type="text"
                      value={sub.href}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraft((prev) => ({
                          ...prev,
                          servicesDropdownGroups: prev.servicesDropdownGroups.map(
                            (g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    items: g.items.map((it, j) =>
                                      j === sIdx ? { ...it, href: val } : it,
                                    ),
                                  }
                                : g,
                          ),
                        }));
                      }}
                      placeholder="/services/..."
                      className={styles.input}
                      style={{ maxWidth: '13rem' }}
                    />
                    <button
                      type="button"
                      className={styles.dangerBtn}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          servicesDropdownGroups: prev.servicesDropdownGroups.map(
                            (g, i) =>
                              i === gIdx
                                ? {
                                    ...g,
                                    items: g.items.filter((_, j) => j !== sIdx),
                                  }
                                : g,
                          ),
                        }))
                      }
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        media={media}
        filterKind="image"
        onSelect={(item) =>
          setDraft((prev) => ({
            ...prev,
            logo: { ...prev.logo, src: item.url },
          }))
        }
        onClose={() => setPickerOpen(false)}
      />
    </div>
  );
}
