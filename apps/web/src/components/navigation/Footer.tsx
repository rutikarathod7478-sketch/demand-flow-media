import Link from 'next/link';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { HomeIqaSectionBackdrop } from '@/features/home/HomeIqaSectionBackdrop';
import { NAV_ITEMS } from './navItems';
import styles from './Footer.module.css';

const SERVICE_LINKS = [
  { label: 'Account-Based Marketing (ABM)', href: '/services#abm' },
  { label: 'Email Marketing', href: '/services#email-marketing' },
  { label: 'Content Syndication', href: '/services#content-syndication' },
  { label: 'B2B Lead Generation', href: '/services#b2b-lead-generation' },
  { label: 'Demand Generation', href: '/services#demand-generation' },
] as const;

export function Footer() {
  return (
    <footer className={styles.footer} data-testid="site-footer">
      <HomeIqaSectionBackdrop variant="waveC" flipX testId="footer-iqa-backdrop" />
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brandCol}>
            <BrandLogo />
            <p className={styles.description}>
              DemandFlow Media is a B2B demand generation and lead generation partner
              connecting technology and enterprise organizations with qualified buyers.
            </p>
            <div className={styles.socials} aria-label="Social Media Links">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="DemandFlow Media on LinkedIn"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="DemandFlow Media on X"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h2 className={styles.colHeading}>Quick Links</h2>
            <ul className={styles.linkList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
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
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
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
              <div>
                <p className={styles.contactItem}>hello@demandflowmedia.example</p>
                <span className={styles.contactPlaceholderBadge}>Email Placeholder</span>
              </div>
              <div>
                <p className={styles.contactItem}>+1 (000) 000-0000</p>
                <span className={styles.contactPlaceholderBadge}>Phone Placeholder</span>
              </div>
              <div>
                <p className={styles.contactItem}>Global B2B Operations Hub</p>
                <span className={styles.contactPlaceholderBadge}>
                  Address Placeholder
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} DemandFlow Media. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/privacy-policy" className={styles.footerLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.footerLink}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
