'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type {
  CmsFooterConfig,
  CmsMediaItem,
  CmsNavbarConfig,
  CmsStoreState,
} from '@/lib/cms/cmsTypes';
import { invalidatePublicCmsCache } from '@/lib/cms/usePublicCms';
import styles from './Admin.module.css';
import { AdminLogin } from './AdminLogin';
import { AuthorManager } from './sections/AuthorManager';
import { BlogManager } from './sections/BlogManager';
import { CareerPositionsManager } from './sections/CareerPositionsManager';
import { CategoryManager } from './sections/CategoryManager';
import { FooterManager } from './sections/FooterManager';
import { InboundLeadsManager } from './sections/InboundLeadsManager';
import { MediaManager } from './sections/MediaManager';
import { NavbarManager } from './sections/NavbarManager';

type AdminTab =
  | 'blog'
  | 'category'
  | 'author'
  | 'media'
  | 'navbar'
  | 'footer'
  | 'inbound-leads'
  | 'careers-position';

const SIDEBAR_ITEMS: Array<{
  key: AdminTab;
  label: string;
  subtitle: string;
  group: 'Content' | 'Site CMS' | 'Growth & Talent';
}> = [
  {
    key: 'blog',
    label: 'Blog',
    subtitle: 'Create, schedule, archive, and publish articles',
    group: 'Content',
  },
  {
    key: 'category',
    label: 'Category',
    subtitle: 'Organize blog topics, URL slugs, and descriptions',
    group: 'Content',
  },
  {
    key: 'author',
    label: 'Author',
    subtitle: 'Manage editorial contributors, bios, and portraits',
    group: 'Content',
  },
  {
    key: 'media',
    label: 'Media',
    subtitle: 'Upload and manage images, videos, and documents',
    group: 'Content',
  },
  {
    key: 'navbar',
    label: 'Navbar',
    subtitle: 'Configure brand logo, top links, and Services dropdown',
    group: 'Site CMS',
  },
  {
    key: 'footer',
    label: 'Footer',
    subtitle: 'Edit footer copy, contacts, social icons, and links',
    group: 'Site CMS',
  },
  {
    key: 'inbound-leads',
    label: 'Inbound Leads',
    subtitle: 'Track incoming contact enquiries and follow-up notes',
    group: 'Growth & Talent',
  },
  {
    key: 'careers-position',
    label: 'Career Positions',
    subtitle: 'Publish open roles and review candidate applications',
    group: 'Growth & Talent',
  },
];

function SidebarIcon({ tab }: { tab: AdminTab }) {
  const common = {
    className: styles.navIcon,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (tab) {
    case 'blog':
      return (
        <svg {...common}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      );
    case 'category':
      return (
        <svg {...common}>
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case 'author':
      return (
        <svg {...common}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case 'media':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      );
    case 'navbar':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
        </svg>
      );
    case 'footer':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <line x1="3" y1="15" x2="21" y2="15" />
        </svg>
      );
    case 'inbound-leads':
      return (
        <svg {...common}>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case 'careers-position':
      return (
        <svg {...common}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      );
  }
}

function AdminAnalyticsCharts({ store }: { store: CmsStoreState }) {
  const uid = useId().replace(/:/g, '');
  const barGradId = `df-bar-${uid}`;
  const cyanGradId = `df-cyan-${uid}`;

  const publishedCount = store.blogs.filter((b) => b.status === 'published').length;
  const draftCount = store.blogs.filter((b) => b.status === 'draft').length;
  const scheduledCount = store.blogs.filter((b) => b.status === 'scheduled').length;
  const openRolesCount = store.careerPositions.filter((p) => p.status === 'open').length;

  const bars = [
    { label: 'Published', value: publishedCount, accent: false },
    { label: 'Categories', value: store.categories.length, accent: true },
    { label: 'Authors', value: store.authors.length, accent: false },
    { label: 'Media', value: store.media.length, accent: true },
    { label: 'Leads', value: store.inboundLeads.length, accent: false },
    { label: 'Open Roles', value: openRolesCount, accent: true },
  ];
  const maxVal = Math.max(...bars.map((b) => b.value), 1);

  const leadBreakdown = [
    {
      label: 'Qualified / Converted',
      value: store.inboundLeads.filter(
        (l) => l.status === 'qualified' || l.status === 'converted',
      ).length,
      color: '#16B981',
      dotClass: styles.dotSuccess,
    },
    {
      label: 'New Enquiries',
      value: store.inboundLeads.filter((l) => l.status === 'new').length,
      color: '#00E5E5',
      dotClass: styles.dotAccent,
    },
    {
      label: 'Contacted',
      value: store.inboundLeads.filter((l) => l.status === 'contacted').length,
      color: '#F59E0B',
      dotClass: styles.dotWarning,
    },
    {
      label: 'Career Applications',
      value: store.careerApplications.length,
      color: '#080A8C',
      dotClass: styles.dotNavy,
    },
  ];

  const totalFunnel = Math.max(
    leadBreakdown.reduce((sum, item) => sum + item.value, 0),
    1,
  );
  const circumference = 2 * Math.PI * 38;
  let cumulativeOffset = 0;

  return (
    <div className={styles.analyticsGrid}>
      <section className={styles.chartCard} aria-label="CMS Module Distribution Chart">
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>CMS Content &amp; Asset Pulse</h3>
            <p className={styles.hint}>
              Live distribution across publications, contributors, media, and talent
            </p>
          </div>
          <span className={styles.overviewPill}>
            <span className={styles.dotAccent} aria-hidden="true" />
            Live CMS Sync
          </span>
        </div>

        <div className={styles.chartWell}>
          <svg
            className={styles.chartSvg}
            viewBox="0 0 480 156"
            role="img"
            aria-label="Bar chart of CMS content counts"
          >
            <defs>
              <linearGradient id={barGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#080A8C" />
                <stop offset="100%" stopColor="#1B28C8" />
              </linearGradient>
              <linearGradient id={cyanGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00E5E5" />
                <stop offset="100%" stopColor="#080A8C" />
              </linearGradient>
            </defs>

            {[28, 64, 100].map((y) => (
              <line
                key={y}
                x1="14"
                y1={y}
                x2="466"
                y2={y}
                stroke="rgba(120, 132, 154, 0.22)"
                strokeDasharray="4 4"
              />
            ))}

            {bars.map((bar, idx) => {
              const x = 24 + idx * 74;
              const barH = Math.max(12, Math.round((bar.value / maxVal) * 92));
              const y = 122 - barH;
              return (
                <g key={bar.label}>
                  <rect
                    x={x}
                    y={24}
                    width="38"
                    height="98"
                    rx="10"
                    fill="rgba(120, 132, 154, 0.12)"
                  />
                  <rect
                    x={x}
                    y={y}
                    width="38"
                    height={barH}
                    rx="10"
                    fill={bar.accent ? `url(#${cyanGradId})` : `url(#${barGradId})`}
                  />
                  <text
                    x={x + 19}
                    y={y - 6}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="currentColor"
                  >
                    {bar.value}
                  </text>
                  <text
                    x={x + 19}
                    y={144}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#78849A"
                  >
                    {bar.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      <section className={styles.chartCard} aria-label="Inbound Pipeline Breakdown">
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>Pipeline &amp; Editorial Mix</h3>
            <p className={styles.hint}>Inbound enquiries &amp; blog workflow status</p>
          </div>
        </div>

        <div className={styles.chartWell}>
          <div className={styles.donutWrap}>
            <svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">
              <circle
                cx="52"
                cy="52"
                r="38"
                fill="none"
                stroke="rgba(120, 132, 154, 0.18)"
                strokeWidth="12"
              />
              {leadBreakdown.map((seg) => {
                const segLength = (seg.value / totalFunnel) * circumference;
                const dashArray = `${segLength} ${circumference - segLength}`;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += segLength;
                if (seg.value === 0) return null;
                return (
                  <circle
                    key={seg.label}
                    cx="52"
                    cy="52"
                    r="38"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    transform="rotate(-90 52 52)"
                  />
                );
              })}
              <text
                x="52"
                y="49"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill="currentColor"
              >
                {store.inboundLeads.length + store.careerApplications.length}
              </text>
              <text
                x="52"
                y="64"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#78849A"
              >
                Inbound
              </text>
            </svg>

            <div className={styles.legendList}>
              {leadBreakdown.map((seg) => (
                <div key={seg.label} className={styles.legendRow}>
                  <span className={styles.legendLeft}>
                    <span className={seg.dotClass} aria-hidden="true" />
                    <span>{seg.label}</span>
                  </span>
                  <strong>{seg.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.overviewPills}>
          <span className={styles.overviewPill}>
            <span className={styles.dotSuccess} aria-hidden="true" />
            Published: {publishedCount}
          </span>
          <span className={styles.overviewPill}>
            <span className={styles.dotNavy} aria-hidden="true" />
            Draft: {draftCount}
          </span>
          <span className={styles.overviewPill}>
            <span className={styles.dotWarning} aria-hidden="true" />
            Scheduled: {scheduledCount}
          </span>
        </div>
      </section>
    </div>
  );
}

export interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialEmail: string | null;
}

export function AdminDashboard({
  initialAuthenticated,
  initialEmail,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail);
  const [activeTab, setActiveTab] = useState<AdminTab>('blog');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [quickJump, setQuickJump] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [store, setStore] = useState<CmsStoreState | null>(null);
  const [loading, setLoading] = useState(initialAuthenticated);
  const [feedback, setFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const topMenusRef = useRef<HTMLDivElement>(null);

  const notify = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    setTimeout(() => {
      setFeedback((curr) => (curr?.text === text ? null : curr));
    }, 3500);
  };

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (topMenusRef.current && !topMenusRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const loadStore = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/cms', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        setStore(null);
        return;
      }
      const json = (await res.json()) as {
        success?: boolean;
        data?: CmsStoreState;
      };
      if (res.ok && json.success && json.data) {
        setStore(json.data);
      }
    } catch {
      notify('err', 'Failed to load CMS data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      void loadStore();
    }
  }, [authenticated, loadStore]);

  const mutateCms = async (
    method: 'POST' | 'PUT' | 'DELETE',
    body: Record<string, unknown>,
    successMsg: string,
  ) => {
    const res = await fetch('/api/admin/cms', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as {
      success?: boolean;
      error?: { message?: string };
    };
    if (!res.ok || !json.success) {
      notify('err', json.error?.message || 'Operation failed.');
      throw new Error(json.error?.message || 'Operation failed.');
    }
    invalidatePublicCmsCache();
    await loadStore();
    notify('ok', successMsg);
  };

  const uploadMediaFiles = async (files: FileList): Promise<CmsMediaItem[]> => {
    const fd = new FormData();
    Array.from(files).forEach((file) => fd.append('files', file));
    const res = await fetch('/api/admin/media', {
      method: 'POST',
      body: fd,
    });
    const json = (await res.json()) as {
      success?: boolean;
      data?: CmsMediaItem[];
      error?: { message?: string };
    };
    if (!res.ok || !json.success || !json.data) {
      notify('err', json.error?.message || 'Media upload failed.');
      throw new Error(json.error?.message || 'Media upload failed.');
    }
    invalidatePublicCmsCache();
    await loadStore();
    notify('ok', `Uploaded ${json.data.length} media file(s).`);
    return json.data;
  };

  const deleteMedia = async (id: string) => {
    const res = await fetch('/api/admin/media', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    const json = (await res.json()) as {
      success?: boolean;
      error?: { message?: string };
    };
    if (!res.ok || !json.success) {
      notify('err', json.error?.message || 'Delete failed.');
      return;
    }
    await loadStore();
    notify('ok', 'Media item removed.');
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setAdminEmail(null);
    setStore(null);
  };

  const recentNotifications = useMemo(() => {
    if (!store) return [];
    const leadNotifs = store.inboundLeads.slice(0, 3).map((lead) => ({
      id: `notif-${lead.id}`,
      title: `Inbound Lead: ${lead.fullName}`,
      meta: `${lead.companyName} · ${lead.serviceInterestedIn}`,
      tab: 'inbound-leads' as AdminTab,
    }));
    const appNotifs = store.careerApplications.slice(0, 2).map((app) => ({
      id: `notif-${app.id}`,
      title: `Candidate: ${app.fullName}`,
      meta: `${app.position}`,
      tab: 'careers-position' as AdminTab,
    }));
    return [...leadNotifs, ...appNotifs];
  }, [store]);

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={(email) => {
          setAdminEmail(email);
          setAuthenticated(true);
        }}
      />
    );
  }

  const getBadgeCount = (key: AdminTab): number | null => {
    if (!store) return null;
    switch (key) {
      case 'blog':
        return store.blogs.length;
      case 'category':
        return store.categories.length;
      case 'author':
        return store.authors.length;
      case 'media':
        return store.media.length;
      case 'navbar':
        return store.navbar.items.length;
      case 'footer':
        return store.footer.quickLinks.length + store.footer.serviceLinks.length;
      case 'inbound-leads':
        return store.inboundLeads.length;
      case 'careers-position':
        return store.careerPositions.length;
    }
  };

  const activeItem = SIDEBAR_ITEMS.find((item) => item.key === activeTab);
  const activeLabel = activeItem?.label ?? 'Dashboard';
  const activeSubtitle = activeItem?.subtitle ?? 'Manage DemandFlow CMS workspace';

  const publishedCount = store?.blogs.filter((b) => b.status === 'published').length ?? 0;
  const totalBlogs = Math.max(store?.blogs.length ?? 0, 1);
  const openRolesCount =
    store?.careerPositions.filter((p) => p.status === 'open').length ?? 0;
  const totalRoles = Math.max(store?.careerPositions.length ?? 0, 1);

  const handleQuickJumpSubmit = (value: string) => {
    setQuickJump(value);
    const q = value.trim().toLowerCase();
    if (!q) return;
    const match = SIDEBAR_ITEMS.find(
      (item) =>
        item.label.toLowerCase().includes(q) || item.key.toLowerCase().includes(q),
    );
    if (match) {
      setActiveTab(match.key);
    }
  };

  return (
    <div className={styles.adminPanel} data-admin-theme={theme}>
      <div className={styles.adminShell} data-testid="admin-shell">
        {sidebarOpen ? (
          <div
            className={styles.sidebarBackdrop}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        ) : null}

        <aside
          className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}
          aria-label="Admin Sidebar Navigation"
        >
          <div className={styles.sidebarTop}>
            <div className={styles.sidebarBrand}>
              <img
                src="/images/brand/demandflow-logo.svg"
                alt="DemandFlow Media logo"
                className={styles.sidebarBrandLogo}
              />
              <div className={styles.sidebarBrandMeta}>
                <h1 className={styles.sidebarTitle}>Admin Studio</h1>
                <span className={styles.sidebarCyanChip}>CMS v2</span>
              </div>
            </div>

            {(['Content', 'Site CMS', 'Growth & Talent'] as const).map((group) => (
              <div key={group}>
                <p className={styles.navGroupLabel}>{group}</p>
                <nav className={styles.sidebarNav}>
                  {SIDEBAR_ITEMS.filter((item) => item.group === group).map((item) => {
                    const count = getBadgeCount(item.key);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.key);
                          setSidebarOpen(false);
                        }}
                        className={`${styles.navButton} ${
                          activeTab === item.key ? styles.navButtonActive : ''
                        }`}
                        data-testid={`admin-nav-${item.key}`}
                      >
                        <span className={styles.navLabelWrap}>
                          <SidebarIcon tab={item.key} />
                          <span>{item.label}</span>
                        </span>
                        {count !== null ? (
                          <span className={styles.navBadge}>{count}</span>
                        ) : null}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>

          <div className={styles.sidebarFooter}>
            <div className={styles.profilePill}>
              <span className={styles.profileDot} aria-hidden="true" />
              <p className={styles.userEmail} title={adminEmail ?? 'Admin'}>
                {adminEmail ?? 'Admin'}
              </p>
            </div>
            <div className={styles.inlineActions}>
              <Link href="/" target="_blank" className={styles.sidebarActionGhost}>
                Live Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className={styles.sidebarActionLogout}
                data-testid="admin-logout-btn"
              >
                Logout
              </button>
            </div>
          </div>
        </aside>

        <div className={styles.mainArea}>
          <header className={styles.topbar}>
            <div className={styles.topbarLeft}>
              <button
                type="button"
                className={styles.mobileMenuBtn}
                onClick={() => setSidebarOpen((prev) => !prev)}
                aria-label="Toggle admin sidebar"
              >
                Menu
              </button>
              <div>
                <h2 className={styles.topbarHeading}>{activeLabel}</h2>
                <p className={styles.topbarSub}>{activeSubtitle}</p>
              </div>
            </div>

            <div className={styles.topbarRight} ref={topMenusRef}>
              <div className={styles.topbarSearchWrap}>
                <svg
                  className={styles.topbarSearchIcon}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  value={quickJump}
                  onChange={(e) => handleQuickJumpSubmit(e.target.value)}
                  placeholder="Jump to module..."
                  aria-label="Jump to admin module"
                  className={styles.topbarSearchInput}
                />
              </div>

              <button
                type="button"
                className={styles.iconActionBtn}
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                aria-label={
                  theme === 'light'
                    ? 'Switch to dark navy admin theme'
                    : 'Switch to light neumorphic admin theme'
                }
                title={theme === 'light' ? 'Deep Navy Theme' : 'Light Neumorphic Theme'}
                data-testid="admin-theme-toggle"
              >
                {theme === 'light' ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                  </svg>
                )}
              </button>

              <div className={styles.profileMenuWrap}>
                <button
                  type="button"
                  className={styles.iconActionBtn}
                  onClick={() => {
                    setNotifOpen((prev) => !prev);
                    setProfileOpen(false);
                  }}
                  aria-label="Recent admin notifications"
                  aria-expanded={notifOpen}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  {recentNotifications.length > 0 ? (
                    <span className={styles.cyanIndicatorDot} aria-hidden="true" />
                  ) : null}
                </button>

                {notifOpen ? (
                  <div className={styles.dropdownMenu} role="menu">
                    <div className={styles.dropdownHeader}>
                      <strong className={styles.label}>
                        Recent Activity ({recentNotifications.length})
                      </strong>
                    </div>
                    {recentNotifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={styles.dropdownItem}
                        onClick={() => {
                          setActiveTab(item.tab);
                          setNotifOpen(false);
                        }}
                      >
                        <div>
                          <div>{item.title}</div>
                          <div className={styles.hint}>{item.meta}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className={styles.profileMenuWrap}>
                <button
                  type="button"
                  className={styles.profileTrigger}
                  onClick={() => {
                    setProfileOpen((prev) => !prev);
                    setNotifOpen(false);
                  }}
                  aria-expanded={profileOpen}
                >
                  <span className={styles.profileAvatar} aria-hidden="true">
                    DM
                  </span>
                  <span>Admin</span>
                </button>

                {profileOpen ? (
                  <div className={styles.dropdownMenu} role="menu">
                    <div className={styles.dropdownHeader}>
                      <strong className={styles.label}>DemandFlow Admin</strong>
                      <p className={styles.hint}>{adminEmail}</p>
                    </div>
                    <Link href="/blog" target="_blank" className={styles.dropdownItem}>
                      View Public Blog
                    </Link>
                    <Link href="/careers" target="_blank" className={styles.dropdownItem}>
                      View Careers Page
                    </Link>
                    <Link href="/" target="_blank" className={styles.dropdownItem}>
                      Open Live Website
                    </Link>
                    <button
                      type="button"
                      className={styles.dropdownItem}
                      onClick={handleLogout}
                    >
                      Sign Out
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          <main className={styles.contentWrap}>
            {feedback ? (
              <div
                role="status"
                className={
                  feedback.type === 'err' ? styles.alertError : styles.alertSuccess
                }
              >
                {feedback.text}
              </div>
            ) : null}

            {store ? (
              <>
                <div className={styles.statsGrid}>
                  <div className={`${styles.statCard} ${styles.statCardHighlight}`}>
                    <div className={styles.statTopRow}>
                      <p className={styles.statLabel}>Published Blogs</p>
                      <span className={styles.statIconWell} aria-hidden="true">
                        <SidebarIcon tab="blog" />
                      </span>
                    </div>
                    <p className={styles.statValue}>{publishedCount}</p>
                    <div className={styles.statBarTrack}>
                      <div
                        className={styles.statBarFill}
                        style={{
                          width: `${Math.round((publishedCount / totalBlogs) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statTopRow}>
                      <p className={styles.statLabel}>Categories / Authors</p>
                      <span className={styles.statIconWell} aria-hidden="true">
                        <SidebarIcon tab="category" />
                      </span>
                    </div>
                    <p className={styles.statValue}>
                      {store.categories.length} / {store.authors.length}
                    </p>
                    <div className={styles.statBarTrack}>
                      <div className={styles.statBarFill} style={{ width: '78%' }} />
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statTopRow}>
                      <p className={styles.statLabel}>Media Assets</p>
                      <span className={styles.statIconWell} aria-hidden="true">
                        <SidebarIcon tab="media" />
                      </span>
                    </div>
                    <p className={styles.statValue}>{store.media.length}</p>
                    <div className={styles.statBarTrack}>
                      <div
                        className={`${styles.statBarFill} ${styles.statBarSuccess}`}
                        style={{ width: '84%' }}
                      />
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statTopRow}>
                      <p className={styles.statLabel}>Inbound Leads</p>
                      <span className={styles.statIconWell} aria-hidden="true">
                        <SidebarIcon tab="inbound-leads" />
                      </span>
                    </div>
                    <p className={styles.statValue}>{store.inboundLeads.length}</p>
                    <div className={styles.statBarTrack}>
                      <div
                        className={`${styles.statBarFill} ${styles.statBarWarning}`}
                        style={{
                          width: `${Math.min(100, store.inboundLeads.length * 18)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.statCard}>
                    <div className={styles.statTopRow}>
                      <p className={styles.statLabel}>Open Roles</p>
                      <span className={styles.statIconWell} aria-hidden="true">
                        <SidebarIcon tab="careers-position" />
                      </span>
                    </div>
                    <p className={styles.statValue}>{openRolesCount}</p>
                    <div className={styles.statBarTrack}>
                      <div
                        className={`${styles.statBarFill} ${styles.statBarSuccess}`}
                        style={{
                          width: `${Math.round((openRolesCount / totalRoles) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <AdminAnalyticsCharts store={store} />
              </>
            ) : null}

            {loading && !store ? (
              <div className={styles.panelCard}>Loading CMS workspace...</div>
            ) : null}

            {store && activeTab === 'blog' ? (
              <BlogManager
                blogs={store.blogs}
                categories={store.categories}
                authors={store.authors}
                media={store.media}
                onCreate={(payload) =>
                  mutateCms('POST', { resource: 'blog', payload }, 'Blog post saved.')
                }
                onUpdate={(id, payload) =>
                  mutateCms(
                    'PUT',
                    { resource: 'blog', id, payload },
                    'Blog post updated.',
                  )
                }
                onDelete={(id) =>
                  mutateCms('DELETE', { resource: 'blog', id }, 'Blog post deleted.')
                }
                onUploadMedia={uploadMediaFiles}
              />
            ) : null}

            {store && activeTab === 'category' ? (
              <CategoryManager
                categories={store.categories}
                blogs={store.blogs}
                onCreate={(payload) =>
                  mutateCms(
                    'POST',
                    { resource: 'category', payload },
                    'Category created.',
                  )
                }
                onUpdate={(id, payload) =>
                  mutateCms(
                    'PUT',
                    { resource: 'category', id, payload },
                    'Category updated.',
                  )
                }
                onDelete={(id) =>
                  mutateCms('DELETE', { resource: 'category', id }, 'Category deleted.')
                }
              />
            ) : null}

            {store && activeTab === 'author' ? (
              <AuthorManager
                authors={store.authors}
                media={store.media}
                onCreate={(payload) =>
                  mutateCms('POST', { resource: 'author', payload }, 'Author created.')
                }
                onUpdate={(id, payload) =>
                  mutateCms('PUT', { resource: 'author', id, payload }, 'Author updated.')
                }
                onDelete={(id) =>
                  mutateCms('DELETE', { resource: 'author', id }, 'Author deleted.')
                }
                onUploadMedia={uploadMediaFiles}
              />
            ) : null}

            {store && activeTab === 'media' ? (
              <MediaManager
                media={store.media}
                onUpload={uploadMediaFiles}
                onDelete={deleteMedia}
              />
            ) : null}

            {store && activeTab === 'navbar' ? (
              <NavbarManager
                navbar={store.navbar}
                media={store.media}
                onSave={(nextNavbar: CmsNavbarConfig) =>
                  mutateCms(
                    'PUT',
                    {
                      resource: 'navbar',
                      payload: nextNavbar as unknown as Record<string, unknown>,
                    },
                    'Navbar CMS updated.',
                  )
                }
                onReset={() =>
                  mutateCms(
                    'POST',
                    { resource: 'resetNavbar' },
                    'Navbar reset to defaults.',
                  )
                }
                onUploadMedia={uploadMediaFiles}
              />
            ) : null}

            {store && activeTab === 'footer' ? (
              <FooterManager
                footer={store.footer}
                onSave={(nextFooter: CmsFooterConfig) =>
                  mutateCms(
                    'PUT',
                    {
                      resource: 'footer',
                      payload: nextFooter as unknown as Record<string, unknown>,
                    },
                    'Footer CMS updated.',
                  )
                }
                onReset={() =>
                  mutateCms(
                    'POST',
                    { resource: 'resetFooter' },
                    'Footer reset to defaults.',
                  )
                }
              />
            ) : null}

            {store && activeTab === 'inbound-leads' ? (
              <InboundLeadsManager
                leads={store.inboundLeads}
                onCreate={(payload) =>
                  mutateCms(
                    'POST',
                    { resource: 'inboundLead', payload },
                    'Inbound lead added.',
                  )
                }
                onUpdate={(id, payload) =>
                  mutateCms(
                    'PUT',
                    { resource: 'inboundLead', id, payload },
                    'Lead status updated.',
                  )
                }
                onDelete={(id) =>
                  mutateCms(
                    'DELETE',
                    { resource: 'inboundLead', id },
                    'Inbound lead deleted.',
                  )
                }
              />
            ) : null}

            {store && activeTab === 'careers-position' ? (
              <CareerPositionsManager
                positions={store.careerPositions}
                applications={store.careerApplications}
                onCreatePosition={(payload) =>
                  mutateCms(
                    'POST',
                    { resource: 'careerPosition', payload },
                    'Career position published.',
                  )
                }
                onUpdatePosition={(id, payload) =>
                  mutateCms(
                    'PUT',
                    { resource: 'careerPosition', id, payload },
                    'Career position updated.',
                  )
                }
                onDeletePosition={(id) =>
                  mutateCms(
                    'DELETE',
                    { resource: 'careerPosition', id },
                    'Career position removed.',
                  )
                }
                onUpdateApplication={(id, payload) =>
                  mutateCms(
                    'PUT',
                    { resource: 'careerApplication', id, payload },
                    'Application status updated.',
                  )
                }
                onDeleteApplication={(id) =>
                  mutateCms(
                    'DELETE',
                    { resource: 'careerApplication', id },
                    'Application removed.',
                  )
                }
              />
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
}
