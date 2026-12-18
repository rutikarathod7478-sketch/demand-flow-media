'use client';

import { useMemo, useState, type FormEvent } from 'react';
import type { CmsInboundLead, InboundLeadStatus } from '@/lib/cms/cmsTypes';
import styles from '../Admin.module.css';

export interface InboundLeadsManagerProps {
  leads: CmsInboundLead[];
  onCreate: (payload: Record<string, unknown>) => Promise<void>;
  onUpdate: (id: string, payload: Record<string, unknown>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const LEAD_STATUSES: Array<{ key: 'all' | InboundLeadStatus; label: string }> = [
  { key: 'all', label: 'All Leads' },
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'qualified', label: 'Qualified' },
  { key: 'converted', label: 'Converted' },
  { key: 'archived', label: 'Archived' },
];

export function InboundLeadsManager({
  leads,
  onCreate,
  onUpdate,
  onDelete,
}: InboundLeadsManagerProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | InboundLeadStatus>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<CmsInboundLead | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [newLead, setNewLead] = useState({
    fullName: '',
    businessEmail: '',
    phone: '',
    companyName: '',
    country: '',
    serviceInterestedIn: 'Account-Based Marketing',
    monthlyBudget: '$15,000 – $35,000 / month',
    referralSource: 'Direct',
    message: '',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (!q) return true;
      return [
        lead.fullName,
        lead.businessEmail,
        lead.companyName,
        lead.serviceInterestedIn,
        lead.referenceCode,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [leads, statusFilter, search]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedLeads = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const badgeClass = (status: InboundLeadStatus) => {
    if (status === 'qualified' || status === 'converted') return styles.badgeQualified;
    if (status === 'contacted') return styles.badgeContacted;
    if (status === 'archived') return styles.badgeArchived;
    return styles.badgeNew;
  };

  const handleCreateLead = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newLead.fullName.trim() || !newLead.businessEmail.trim()) return;
    await onCreate(newLead);
    setNewLead({
      fullName: '',
      businessEmail: '',
      phone: '',
      companyName: '',
      country: '',
      serviceInterestedIn: 'Account-Based Marketing',
      monthlyBudget: '$15,000 – $35,000 / month',
      referralSource: 'Direct',
      message: '',
    });
    setAddOpen(false);
  };

  return (
    <div className={styles.panelCard}>
      <div className={styles.toolbarRow}>
        <div className={styles.tabsRow}>
          {LEAD_STATUSES.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setStatusFilter(tab.key);
                setPage(1);
              }}
              className={`${styles.tabBtn} ${
                statusFilter === tab.key ? styles.tabBtnActive : ''
              }`}
            >
              {tab.label}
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
            placeholder="Search leads, companies, emails..."
            className={`${styles.input} ${styles.searchInput}`}
          />
          <button
            type="button"
            onClick={() => setAddOpen((prev) => !prev)}
            className={styles.primaryBtn}
          >
            {addOpen ? 'Close Form' : '+ Add Inbound Lead'}
          </button>
        </div>
      </div>

      {addOpen ? (
        <form onSubmit={handleCreateLead} className={styles.sectionBox}>
          <h4 className={styles.modalTitle}>Add Inbound Lead Manually</h4>
          <div className={styles.formGrid}>
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={newLead.fullName}
              onChange={(e) =>
                setNewLead((prev) => ({ ...prev, fullName: e.target.value }))
              }
              className={styles.input}
            />
            <input
              type="email"
              required
              placeholder="Business Email *"
              value={newLead.businessEmail}
              onChange={(e) =>
                setNewLead((prev) => ({ ...prev, businessEmail: e.target.value }))
              }
              className={styles.input}
            />
            <input
              type="text"
              placeholder="Company Name"
              value={newLead.companyName}
              onChange={(e) =>
                setNewLead((prev) => ({ ...prev, companyName: e.target.value }))
              }
              className={styles.input}
            />
            <input
              type="text"
              placeholder="Phone"
              value={newLead.phone}
              onChange={(e) => setNewLead((prev) => ({ ...prev, phone: e.target.value }))}
              className={styles.input}
            />
            <input
              type="text"
              placeholder="Service Interested In"
              value={newLead.serviceInterestedIn}
              onChange={(e) =>
                setNewLead((prev) => ({
                  ...prev,
                  serviceInterestedIn: e.target.value,
                }))
              }
              className={styles.input}
            />
            <input
              type="text"
              placeholder="Monthly Budget"
              value={newLead.monthlyBudget}
              onChange={(e) =>
                setNewLead((prev) => ({ ...prev, monthlyBudget: e.target.value }))
              }
              className={styles.input}
            />
            <textarea
              placeholder="Lead notes / inquiry message"
              value={newLead.message}
              onChange={(e) =>
                setNewLead((prev) => ({ ...prev, message: e.target.value }))
              }
              className={`${styles.textarea} ${styles.fieldFull}`}
            />
          </div>
          <div className={styles.inlineActions}>
            <button type="submit" className={styles.primaryBtn}>
              Save Lead
            </button>
          </div>
        </form>
      ) : null}

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Reference / Contact</th>
              <th>Company &amp; Country</th>
              <th>Service &amp; Budget</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedLeads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <strong>{lead.fullName}</strong>
                  <p className={styles.hint}>{lead.businessEmail}</p>
                  <p className={styles.hint}>{lead.referenceCode}</p>
                </td>
                <td>
                  <strong>{lead.companyName}</strong>
                  <p className={styles.hint}>{lead.country}</p>
                </td>
                <td>
                  <strong>{lead.serviceInterestedIn}</strong>
                  <p className={styles.hint}>{lead.monthlyBudget}</p>
                </td>
                <td>
                  <select
                    value={lead.status}
                    onChange={(e) => onUpdate(lead.id, { status: e.target.value })}
                    className={`${styles.select}`}
                    style={{ minWidth: '8rem' }}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="archived">Archived</option>
                  </select>
                  <div style={{ marginTop: '0.3rem' }}>
                    <span className={`${styles.badge} ${badgeClass(lead.status)}`}>
                      {lead.status}
                    </span>
                  </div>
                </td>
                <td>{new Date(lead.submittedAt).toLocaleDateString()}</td>
                <td>
                  <div className={styles.inlineActions}>
                    <button
                      type="button"
                      className={styles.subtleBtn}
                      onClick={() => {
                        setSelectedLead(lead);
                        setNoteDraft(lead.notes || '');
                      }}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className={styles.dangerBtn}
                      onClick={() => onDelete(lead.id)}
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
                  No inbound leads match your filter.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationBar}>
        <span className={styles.hint}>
          Showing {paginatedLeads.length} of {filtered.length} lead(s)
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

      {selectedLead ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Inbound Lead Details"
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                Lead Details — {selectedLead.fullName}
              </h3>
              <button
                type="button"
                className={styles.subtleBtn}
                onClick={() => setSelectedLead(null)}
              >
                Close
              </button>
            </div>
            <div className={styles.sectionBox}>
              <p className={styles.hint}>
                <strong>Ref:</strong> {selectedLead.referenceCode} ·{' '}
                <strong>Company:</strong> {selectedLead.companyName} ·{' '}
                <strong>Phone:</strong> {selectedLead.phone}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>
                {selectedLead.message || 'No enquiry message submitted.'}
              </p>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Internal Follow-up Notes</label>
              <textarea
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className={styles.textarea}
                placeholder="Add SDR / account follow-up notes..."
              />
            </div>
            <div className={styles.inlineActions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={async () => {
                  await onUpdate(selectedLead.id, { notes: noteDraft });
                  setSelectedLead(null);
                }}
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
