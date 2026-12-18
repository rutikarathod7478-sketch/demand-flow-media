'use client';

import { useState, type FormEvent } from 'react';
import {
  CAREER_DEPARTMENTS,
  EMPLOYMENT_TYPES,
  WORK_LOCATIONS,
} from '@/features/careers/careers.data';
import type {
  CareerPositionStatus,
  CmsCareerApplication,
  CmsCareerPosition,
} from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface CareerPositionsManagerProps {
  positions: CmsCareerPosition[];
  applications: CmsCareerApplication[];
  onCreatePosition: (payload: Record<string, unknown>) => Promise<void>;
  onUpdatePosition: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDeletePosition: (id: string) => Promise<void>;
  onUpdateApplication: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDeleteApplication: (id: string) => Promise<void>;
}

interface PositionFormState {
  id?: string;
  title: string;
  department: string;
  employmentType: 'Full-Time' | 'Contract' | 'Internship';
  location: 'Remote' | 'Hybrid' | 'On-Site';
  experience: string;
  shortDescription: string;
  responsibilities: string;
  qualifications: string;
  status: CareerPositionStatus;
}

const EMPTY_FORM: PositionFormState = {
  title: '',
  department: CAREER_DEPARTMENTS[0],
  employmentType: 'Full-Time',
  location: 'Hybrid',
  experience: '2–4 years experience',
  shortDescription: '',
  responsibilities: '',
  qualifications: '',
  status: 'open',
};

export function CareerPositionsManager({
  positions,
  applications,
  onCreatePosition,
  onUpdatePosition,
  onDeletePosition,
  onUpdateApplication,
  onDeleteApplication,
}: CareerPositionsManagerProps) {
  const [subTab, setSubTab] = useState<'positions' | 'applications'>('positions');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<PositionFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (pos: CmsCareerPosition) => {
    setForm({
      id: pos.id,
      title: pos.title,
      department: pos.department,
      employmentType: pos.employmentType,
      location: pos.location,
      experience: pos.experience,
      shortDescription: pos.shortDescription,
      responsibilities: pos.responsibilities.join('\n'),
      qualifications: pos.qualifications.join('\n'),
      status: pos.status,
    });
    setFormOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        department: form.department,
        employmentType: form.employmentType,
        location: form.location,
        experience: form.experience.trim(),
        shortDescription: form.shortDescription.trim(),
        responsibilities: form.responsibilities
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        qualifications: form.qualifications
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        status: form.status,
      };
      if (form.id) {
        await onUpdatePosition(form.id, payload);
      } else {
        await onCreatePosition(payload);
      }
      setFormOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const statusBadge = (status: CareerPositionStatus) => {
    if (status === 'open') return styles.badgeOpen;
    if (status === 'draft') return styles.badgeDraft;
    return styles.badgeClosed;
  };

  const pageSize = 10;
  const activeCount = subTab === 'positions' ? positions.length : applications.length;
  const totalPages = Math.max(1, Math.ceil(activeCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedPositions = positions.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );
  const paginatedApplications = applications.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  return (
    <div className={styles.panelCard}>
      <div className={styles.toolbarRow}>
        <div className={styles.tabsRow}>
          <button
            type="button"
            onClick={() => {
              setSubTab('positions');
              setPage(1);
            }}
            className={`${styles.tabBtn} ${
              subTab === 'positions' ? styles.tabBtnActive : ''
            }`}
          >
            Career Positions ({positions.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab('applications');
              setPage(1);
            }}
            className={`${styles.tabBtn} ${
              subTab === 'applications' ? styles.tabBtnActive : ''
            }`}
          >
            Candidate Applications ({applications.length})
          </button>
        </div>

        {subTab === 'positions' ? (
          <button
            type="button"
            onClick={openCreate}
            className={styles.primaryBtn}
            data-testid="career-add-position-btn"
          >
            + Add Career Position
          </button>
        ) : null}
      </div>

      {subTab === 'positions' ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Role Title</th>
                <th>Department</th>
                <th>Type &amp; Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPositions.map((pos) => (
                <tr key={pos.id}>
                  <td>
                    <strong>{pos.title}</strong>
                    <p className={styles.hint}>{pos.experience}</p>
                  </td>
                  <td>{pos.department}</td>
                  <td>
                    {pos.employmentType} · {pos.location}
                  </td>
                  <td>
                    <span className={`${styles.badge} ${statusBadge(pos.status)}`}>
                      {pos.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.inlineActions}>
                      <button
                        type="button"
                        className={styles.subtleBtn}
                        onClick={() => openEdit(pos)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={() =>
                          onUpdatePosition(pos.id, {
                            status: pos.status === 'open' ? 'closed' : 'open',
                          })
                        }
                      >
                        {pos.status === 'open' ? 'Close' : 'Reopen'}
                      </button>
                      <button
                        type="button"
                        className={styles.dangerBtn}
                        onClick={() => onDeletePosition(pos.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied Role</th>
                <th>Experience &amp; Location</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedApplications.map((app) => (
                <tr key={app.id}>
                  <td>
                    <strong>{app.fullName}</strong>
                    <p className={styles.hint}>{app.email}</p>
                    <p className={styles.hint}>{app.referenceCode}</p>
                  </td>
                  <td>
                    <strong>{app.position}</strong>
                    <p className={styles.hint}>{app.department}</p>
                  </td>
                  <td>
                    {app.totalExperience} · {app.currentLocation}
                  </td>
                  <td>{app.resumeFileName}</td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) =>
                        onUpdateApplication(app.id, { status: e.target.value })
                      }
                      className={styles.select}
                    >
                      <option value="new">New</option>
                      <option value="screening">Screening</option>
                      <option value="interview">Interview</option>
                      <option value="offer">Offer</option>
                      <option value="archived">Archived</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={styles.dangerBtn}
                      onClick={() => onDeleteApplication(app.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={styles.paginationBar}>
        <span className={styles.hint}>
          Showing{' '}
          {subTab === 'positions'
            ? paginatedPositions.length
            : paginatedApplications.length}{' '}
          of {activeCount} record(s)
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

      {formOpen ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Career Position Editor"
        >
          <form onSubmit={handleSubmit} className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {form.id ? 'Edit Career Position' : 'Create Career Position'}
              </h3>
              <button
                type="button"
                className={styles.subtleBtn}
                onClick={() => setFormOpen(false)}
              >
                Close
              </button>
            </div>

            <div className={styles.formGrid}>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Position Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. Senior Demand Strategist"
                  className={styles.input}
                  data-testid="career-form-title"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Department</label>
                <select
                  value={form.department}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, department: e.target.value }))
                  }
                  className={styles.select}
                >
                  {CAREER_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Employment Type</label>
                <select
                  value={form.employmentType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      employmentType: e.target
                        .value as PositionFormState['employmentType'],
                    }))
                  }
                  className={styles.select}
                >
                  {EMPLOYMENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Work Location</label>
                <select
                  value={form.location}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      location: e.target.value as PositionFormState['location'],
                    }))
                  }
                  className={styles.select}
                >
                  {WORK_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Experience</label>
                <input
                  type="text"
                  value={form.experience}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, experience: e.target.value }))
                  }
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value as CareerPositionStatus,
                    }))
                  }
                  className={styles.select}
                >
                  <option value="open">Open (Live on /careers)</option>
                  <option value="draft">Draft</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Short Description</label>
                <textarea
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      shortDescription: e.target.value,
                    }))
                  }
                  className={styles.textarea}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Responsibilities (one per line)</label>
                <textarea
                  value={form.responsibilities}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      responsibilities: e.target.value,
                    }))
                  }
                  className={styles.textarea}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Qualifications (one per line)</label>
                <textarea
                  value={form.qualifications}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      qualifications: e.target.value,
                    }))
                  }
                  className={styles.textarea}
                />
              </div>
            </div>

            <div className={styles.inlineActions}>
              <button
                type="submit"
                disabled={saving}
                className={styles.primaryBtn}
                data-testid="career-form-submit"
              >
                {saving ? 'Saving...' : form.id ? 'Update Position' : 'Publish Position'}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
