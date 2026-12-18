import type { SectionExplanationConfig } from '../types/presenter.types';

/**
 * Centralized company-approved Manual mode section explanations.
 * Scripts and gestures are decoupled from page components; sections trigger
 * explanations purely via sectionId or navigation events.
 */
export const SECTION_EXPLANATIONS: readonly SectionExplanationConfig[] = [
  {
    sectionId: 'section-overview',
    title: 'Welcome to DemandFlow Media',
    script:
      'Welcome to DemandFlow Media. I am your digital guide. Choose Manual mode for guided explanations as you explore each section, or switch to AI mode to ask questions anytime.',
    animationState: 'welcome_wave',
    estimatedDurationMs: 6500,
  },
  {
    sectionId: 'section-modes',
    title: 'Guided Modes & Visitor Control',
    script:
      'In Manual mode, I introduce each section automatically as you navigate. You can pause audio, switch to AI mode, or minimize me at any moment without interrupting your browsing.',
    animationState: 'explaining_left',
    estimatedDurationMs: 6800,
  },
  {
    sectionId: 'section-navigation',
    title: 'Seamless Navigation & Accessibility',
    script:
      'Every section on DemandFlow Media remains fully accessible. If WebGL is unavailable or reduced motion is preferred, this guide adapts cleanly with an accessible text experience.',
    animationState: 'pointing',
    estimatedDurationMs: 7000,
  },
  {
    sectionId: 'section-foundation',
    title: 'Architecture & Reliability',
    script:
      'DemandFlow Media is engineered on Next.js, Express, and PostgreSQL with isolated component styling, strict animation controls, and zero-downtime deployment support.',
    animationState: 'explaining_right',
    estimatedDurationMs: 6500,
  },
];

export const SECTION_EXPLANATION_MAP: ReadonlyMap<string, SectionExplanationConfig> =
  new Map(SECTION_EXPLANATIONS.map((item) => [item.sectionId, item]));

export function getSectionExplanation(
  sectionId: string | null,
): SectionExplanationConfig | null {
  if (!sectionId) return null;
  return SECTION_EXPLANATION_MAP.get(sectionId) ?? null;
}
