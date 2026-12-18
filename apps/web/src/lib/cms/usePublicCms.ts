'use client';

import { useEffect, useState } from 'react';
import type { BlogArticle } from '@/features/blog/blog.data';
import type { JobOpening } from '@/features/careers/careers.data';
import type { CmsAuthor, CmsFooterConfig, CmsNavbarConfig } from './cmsTypes';

export interface PublicCmsPayload {
  articles: BlogArticle[];
  categories: string[];
  authors: CmsAuthor[];
  navbar: CmsNavbarConfig;
  footer: CmsFooterConfig;
  careerPositions: JobOpening[];
}

let cachedData: PublicCmsPayload | null = null;
let inflightPromise: Promise<PublicCmsPayload | null> | null = null;

async function fetchPublicCms(): Promise<PublicCmsPayload | null> {
  if (typeof window === 'undefined' || process.env.NODE_ENV === 'test') {
    return null;
  }
  if (cachedData) return cachedData;
  if (!inflightPromise) {
    inflightPromise = fetch('/api/cms/public', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        const json = (await res.json()) as {
          success?: boolean;
          data?: PublicCmsPayload;
        };
        if (json.success && json.data) {
          cachedData = json.data;
          return json.data;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        inflightPromise = null;
      });
  }
  return inflightPromise;
}

export function invalidatePublicCmsCache(): void {
  cachedData = null;
  inflightPromise = null;
}

export function usePublicCms(): PublicCmsPayload | null {
  const [data, setData] = useState<PublicCmsPayload | null>(() => cachedData);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') return;
    let active = true;
    fetchPublicCms().then((result) => {
      if (active && result) {
        setData(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
}
