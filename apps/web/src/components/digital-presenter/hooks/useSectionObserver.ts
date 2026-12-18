'use client';

import { useEffect } from 'react';

export const PRESENTER_SECTION_EVENT = 'demandflow:presenter-section';

export function dispatchPresenterSectionEvent(sectionId: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<{ sectionId: string }>(PRESENTER_SECTION_EVENT, {
      detail: { sectionId },
    }),
  );
}

export function useSectionObserver(
  enabled: boolean,
  onSectionActive: (sectionId: string) => void,
): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    const handleCustomEvent = (event: Event) => {
      const custom = event as CustomEvent<{ sectionId?: string }>;
      if (custom.detail?.sectionId) {
        onSectionActive(custom.detail.sectionId);
      }
    };

    window.addEventListener(PRESENTER_SECTION_EVENT, handleCustomEvent);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-presenter-section]'),
      );

      if (elements.length > 0) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const sectionId =
                  (entry.target as HTMLElement).dataset.presenterSection ||
                  entry.target.id;
                if (sectionId) {
                  onSectionActive(sectionId);
                  break;
                }
              }
            }
          },
          { threshold: 0.45 },
        );

        for (const el of elements) {
          observer.observe(el);
        }
      }
    }

    return () => {
      window.removeEventListener(PRESENTER_SECTION_EVENT, handleCustomEvent);
      observer?.disconnect();
    };
  }, [enabled, onSectionActive]);
}
