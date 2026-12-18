<<<<<<< HEAD
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePublicCms } from '@/lib/cms/usePublicCms';
=======
import Image from 'next/image';
import Link from 'next/link';
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
import styles from './BrandLogo.module.css';

export interface BrandLogoProps {
  href?: string;
<<<<<<< HEAD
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
=======
}

export function BrandLogo({ href = '/' }: BrandLogoProps) {
  return (
    <Link href={href} className={styles.brandRoot} aria-label="DemandFlow Media Home">
      <Image
        src="/images/brand/demandflow-logo.svg"
        alt="DemandFlow Media logo"
        width={290}
        height={102}
        priority
>>>>>>> f851270afc9fc2e7b62c29eb2a642dcba09a0c78
        className={styles.mark}
      />
    </Link>
  );
}
