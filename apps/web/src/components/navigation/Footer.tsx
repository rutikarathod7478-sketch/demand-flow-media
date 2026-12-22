'use client';

import Link from 'next/link';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { usePublicCms } from '@/lib/cms/usePublicCms';
import { NAV_ITEMS } from './navItems';
import styles from './Footer.module.css';

const DEFAULT_SERVICE_LINKS = [
  { id: 'fs-1', label: 'Account-Based Marketing (ABM)', href: '/services#abm' },
  { id: 'fs-2', label: 'Email Marketing', href: '/services#email-marketing' },
  { id: 'fs-3', label: 'Content Syndication', href: '/services#content-syndication' },
  { id: 'fs-4', label: 'B2B Lead Generation', href: '/services#b2b-lead-generation' },
  { id: 'fs-5', label: 'Demand Generation', href: '/services#demand-generation' },
] as const;

export function Footer() {
  const cms = usePublicCms();
  const footerCfg = cms?.footer;

  const description =
    footerCfg?.description ??
    'DemandFlow Media is a B2B demand generation and lead generation partner connecting technology and enterprise organizations with qualified buyers.';
  const socials = footerCfg?.socials ?? [
    {
      id: 'soc-linkedin',
      platform: 'linkedin' as const,
      label: 'DemandFlow Media on LinkedIn',
      href: 'https://www.linkedin.com/company/demandflow-media/',
    },
    {
      id: 'soc-instagram',
      platform: 'instagram' as const,
      label: 'DemandFlow Media on Instagram',
      href: 'https://www.instagram.com/demandflowmedia/',
    },
  ];
  const quickLinks =
    footerCfg?.quickLinks ??
    NAV_ITEMS.map((item, idx) => ({
      id: `fq-${idx + 1}`,
      label: item.label,
      href: item.href,
    }));
  const serviceLinks = footerCfg?.serviceLinks ?? DEFAULT_SERVICE_LINKS;
  const contactEmail = footerCfg?.contactEmail ?? 'info@demandflowmedia.com';
  const contactEmailLabel = footerCfg?.contactEmailLabel ?? '';
  const contactPhone = footerCfg?.contactPhone ?? '+1 (000) 000-0000';
  const contactPhoneLabel = footerCfg?.contactPhoneLabel ?? 'Phone Placeholder';
  const contactAddress = footerCfg?.contactAddress ?? 'Global B2B Operations Hub';
  const contactAddressLabel = footerCfg?.contactAddressLabel ?? 'Address Placeholder';
  const copyrightText =
    footerCfg?.copyrightText ?? 'DemandFlow Media. All rights reserved.';
  const legalLinks = footerCfg?.legalLinks ?? [
    { id: 'fl-1', label: 'Privacy Policy', href: '/privacy-policy' },
    { id: 'fl-2', label: 'Terms & Conditions', href: '/terms' },
  ];

  return (
    <footer className={styles.footer} data-testid="site-footer">
      <HomeIqaSectionBackdrop variant="waveC" flipX testId="footer-iqa-backdrop" />
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brandCol}>
            <BrandLogo />
            <p className={styles.description}>{description}</p>
            <div className={styles.socials} aria-label="Social Media Links">
              {socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={soc.label}
                >
                  {soc.platform === 'linkedin' ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  ) : soc.platform === 'instagram' ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ) : soc.platform === 'x' ? (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                    </svg>
                  ) : (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className={styles.colHeading}>Quick Links</h2>
            <ul className={styles.linkList}>
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Services</h2>
            <ul className={styles.linkList}>
              {serviceLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Contact</h2>
            <div className={styles.linkList}>
              {contactEmail ? (
                <div>
                  <p className={styles.contactItem}>
                    <a
                      href={`mailto:${contactEmail}`}
                      className={styles.footerLink}
                    >
                      {contactEmail}
                    </a>
                  </p>
                  {contactEmailLabel ? (
                    <span className={styles.contactPlaceholderBadge}>
                      {contactEmailLabel}
                    </span>
                  ) : null}
                </div>
              ) : null}
              {contactPhone ? (
                <div>
                  <p className={styles.contactItem}>{contactPhone}</p>
                  {contactPhoneLabel ? (
                    <span className={styles.contactPlaceholderBadge}>
                      {contactPhoneLabel}
                    </span>
                  ) : null}
                </div>
              ) : null}
              {contactAddress ? (
                <div>
                  <p className={styles.contactItem}>{contactAddress}</p>
                  {contactAddressLabel ? (
                    <span className={styles.contactPlaceholderBadge}>
                      {contactAddressLabel}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {copyrightText}
          </p>
          <div className={styles.legalLinks}>
            {legalLinks.map((item) => (
              <Link key={item.id} href={item.href} className={styles.footerLink}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
