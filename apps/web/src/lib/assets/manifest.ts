import type { AssetDescriptor } from '@/types/common';

export const FOUNDATION_ASSETS = {
  placeholder16x9: {
    id: 'foundation-placeholder-16x9',
    src: '/images/foundation-placeholder.svg',
    alt: 'Neutral 16:9 technical placeholder asset',
    width: 640,
    height: 360,
    mimeType: 'image/svg+xml',
  },
} as const satisfies Record<string, AssetDescriptor>;

export type FoundationAssetKey = keyof typeof FOUNDATION_ASSETS;

export function getAssetDescriptor(key: FoundationAssetKey): AssetDescriptor {
  return FOUNDATION_ASSETS[key];
}
