'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { AssetDescriptor } from '@/types/common';
import styles from './OptimizedImage.module.css';

export interface OptimizedImageProps {
  asset: AssetDescriptor;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function OptimizedImage({
  asset,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={[styles.frame, className].filter(Boolean).join(' ')}
      style={{ aspectRatio: `${asset.width} / ${asset.height}` }}
    >
      {hasError ? (
        <div className={styles.fallback} role="img" aria-label={asset.alt}>
          Asset unavailable: {asset.id}
        </div>
      ) : (
        <Image
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          sizes={sizes}
          priority={priority}
          unoptimized={asset.src.startsWith('/uploads/') || asset.src.startsWith('http')}
          className={styles.image}
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
