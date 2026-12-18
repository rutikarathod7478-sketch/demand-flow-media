'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePublicCms } from '@/lib/cms/usePublicCms';
import styles from './BrandLogo.module.css';

export interface BrandLogoProps {
  href?: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export function BrandLogo({ href, src, alt, width, height }: BrandLogoProps) {
  const cms = usePublicCms();
  const cmsLogo = cms?.navbar.logo;

  const resolvedHref = href ?? cmsLogo?.href ?? '/';
  const resolvedSrc = src ?? cmsLogo?.src ?? '/images/brand/demandflow-logo.svg';
  const resolvedAlt = alt ?? cmsLogo?.alt ?? 'DemandFlow Media logo';
  const resolvedWidth = width ?? cmsLogo?.width ?? 290;
  const resolvedHeight = height ?? cmsLogo?.height ?? 102;
  const isCustomUpload =
    resolvedSrc.startsWith('/uploads/') || resolvedSrc.startsWith('http');

  return (
    <Link
      href={resolvedHref}
      className={styles.brandRoot}
      aria-label="DemandFlow Media Home"
    >
      <Image
        src={resolvedSrc}
        alt={resolvedAlt}
        width={resolvedWidth}
        height={resolvedHeight}
        priority
        unoptimized={isCustomUpload}
        className={styles.mark}
      />
    </Link>
  );
}
