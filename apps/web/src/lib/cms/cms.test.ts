import { describe, expect, it } from 'vitest';
import {
  createAdminSessionToken,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from './cmsAuth';
import {
  getDefaultFooterConfig,
  getDefaultNavbarConfig,
  isBlogPostLive,
  slugifyText,
} from './cmsStore';
import type { CmsBlogPost } from './cmsTypes';

describe('CMS Auth & Store Helpers', () => {
  it('validates configured admin credentials and rejects wrong passwords', () => {
    expect(verifyAdminCredentials('DemandMedia1205@gmail.com', 'flow#1234')).toBe(true);
    expect(verifyAdminCredentials('demandmedia1205@gmail.com', 'flow#1234')).toBe(true);
    expect(verifyAdminCredentials('DemandMedia1205@gmail.com', 'wrong-pass')).toBe(false);
  });

  it('signs and verifies admin session tokens and rejects tampered tokens', () => {
    const token = createAdminSessionToken('DemandMedia1205@gmail.com');
    const verified = verifyAdminSessionToken(token);
    expect(verified?.email).toBe('DemandMedia1205@gmail.com');
    expect(verifyAdminSessionToken(`${token}tampered`)).toBeNull();
  });

  it('handles blog publication visibility for published, draft, scheduled, and archived', () => {
    const base: CmsBlogPost = {
      id: 'b-1',
      slug: 'test-post',
      title: 'Test Post',
      excerpt: 'Summary',
      categoryId: 'cat-1',
      categoryName: 'Demand Generation',
      authorId: 'author-1',
      authorName: 'Team',
      authorRole: 'Editor',
      status: 'published',
      publishedAt: '2026-12-10',
      publishedLabel: 'Dec 10, 2026',
      readingTimeMinutes: 5,
      featured: false,
      isSampleContent: false,
      coverImage: '/images/blog/cover-01-iqa-signals.jpg',
      coverAlt: 'Test',
      tags: [],
      sections: [],
      updatedAt: '2026-12-10T00:00:00.000Z',
    };

    expect(isBlogPostLive(base, Date.parse('2026-12-18T00:00:00Z'))).toBe(true);
    expect(isBlogPostLive({ ...base, status: 'draft' })).toBe(false);
    expect(isBlogPostLive({ ...base, status: 'archived' })).toBe(false);
    expect(
      isBlogPostLive(
        { ...base, status: 'scheduled', scheduledFor: '2026-12-25T10:00:00Z' },
        Date.parse('2026-12-18T00:00:00Z'),
      ),
    ).toBe(false);
    expect(
      isBlogPostLive(
        { ...base, status: 'scheduled', scheduledFor: '2026-12-15T10:00:00Z' },
        Date.parse('2026-12-18T00:00:00Z'),
      ),
    ).toBe(true);
  });

  it('provides valid default navbar/footer CMS structures and slugifies text cleanly', () => {
    expect(slugifyText('Revenue Operations & ABM!')).toBe('revenue-operations-abm');
    const nav = getDefaultNavbarConfig();
    expect(nav.items).toHaveLength(6);
    expect(nav.logo.src).toBe('/images/brand/demandflow-logo.svg');
    const footer = getDefaultFooterConfig();
    expect(footer.quickLinks.length).toBeGreaterThanOrEqual(6);
  });
});
