import type { CSSProperties, ReactNode } from 'react';

export interface BaseComponentProps {
  className?: string;
  style?: CSSProperties;
  testId?: string;
}

export interface ChildrenProps {
  children: ReactNode;
}

export type SpacingToken = 'none' | 'sm' | 'md' | 'lg';
export type SizeVariant = 'sm' | 'md' | 'lg';

export interface AsyncViewState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

export interface AssetDescriptor {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  mimeType: 'image/svg+xml' | 'image/webp' | 'image/avif' | 'image/png' | 'image/jpeg';
}
