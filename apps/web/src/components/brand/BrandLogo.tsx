import Image from 'next/image';
import Link from 'next/link';
import styles from './BrandLogo.module.css';

export interface BrandLogoProps {
  href?: string;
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
        className={styles.mark}
      />
    </Link>
  );
}
