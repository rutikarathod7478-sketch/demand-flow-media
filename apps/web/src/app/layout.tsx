import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { getSiteUrl, SITE_NAME } from '@/lib/seo/metadata';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--df-next-font-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--df-next-font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'DemandFlow Media | Enterprise B2B Demand & Lead Generation',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'DemandFlow Media is a B2B demand generation and lead generation partner helping technology and enterprise businesses connect with high-intent buyers through ABM, content syndication, email marketing, and targeted pipeline execution.',
  keywords: [
    'B2B Demand Generation',
    'B2B Lead Generation',
    'Account-Based Marketing',
    'Content Syndication',
    'B2B Email Marketing',
    'Enterprise Pipeline Growth',
    'DemandFlow Media',
  ],
  icons: {
    icon: '/images/brand/demandflow-logo.svg',
    shortcut: '/images/brand/demandflow-logo.svg',
    apple: '/images/brand/demandflow-logo.svg',
  },
  openGraph: {
    title: 'DemandFlow Media | Enterprise B2B Demand & Lead Generation',
    description:
      'Strategic B2B demand generation, account-based marketing, content syndication, email marketing, and verified lead generation programs.',
    siteName: SITE_NAME,
    type: 'website',
    images: [
      {
        url: '/images/brand/demandflow-og.svg',
        width: 1200,
        height: 630,
        alt: 'DemandFlow Media — Enterprise B2B Demand & Lead Generation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DemandFlow Media | Enterprise B2B Demand & Lead Generation',
    description:
      'Strategic B2B demand generation, ABM, content syndication, and qualified lead acquisition.',
    images: ['/images/brand/demandflow-og.svg'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
