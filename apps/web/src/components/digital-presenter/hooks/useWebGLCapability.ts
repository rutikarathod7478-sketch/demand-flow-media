'use client';

import { useEffect, useState } from 'react';
import type { WebGLCapability } from '../types/presenter.types';

export function detectWebGLCapability(): WebGLCapability {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isMobile: false, maxDpr: 1, reason: 'SSR environment' };
  }

  const isMobile =
    window.innerWidth < 768 ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });

    if (!gl) {
      return {
        supported: false,
        isMobile,
        maxDpr: 1,
        reason: 'WebGL context could not be initialized on this device.',
      };
    }

    return {
      supported: true,
      isMobile,
      maxDpr: isMobile ? 1.5 : 2,
    };
  } catch (error) {
    return {
      supported: false,
      isMobile,
      maxDpr: 1,
      reason: error instanceof Error ? error.message : 'WebGL probe threw an error.',
    };
  }
}

export function useWebGLCapability(): WebGLCapability | null {
  const [capability, setCapability] = useState<WebGLCapability | null>(null);

  useEffect(() => {
    setCapability(detectWebGLCapability());
  }, []);

  return capability;
}
